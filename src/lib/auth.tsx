import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { navigate } from './router';
import {
  detectAuthLinkArrival,
  landingRoute,
  rememberReturnTo,
  takeReturnTo,
} from './authReturn';
import type { Profile } from './types';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  profile: Profile | null;
  isAdmin: boolean;
  isCompanyStaff: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<{ error: string | null; needsVerification: boolean }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  verifyEmailCode: (email: string, token: string) => Promise<{ error: string | null }>;
  resendCode: (email: string) => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  setNewPassword: (password: string) => Promise<{ error: string | null }>;
  passwordRecovery: boolean;
  clearPasswordRecovery: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [passwordRecovery, setPasswordRecovery] = useState(false);

  // Auth-link landing (2026-11-16): did this page load arrive from a
  // Supabase email/OAuth link? Read once — the tokens sit in the URL
  // hash, and the landing below consumes them exactly once.
  const arrivalRef = useRef(detectAuthLinkArrival(window.location.hash, window.location.search));
  const landedRef = useRef(false);

  // Land an auth-link arrival on the passenger's own page (their
  // return-to, else My Bookings) — but only when the arrival actually
  // carried tokens AND a session is present, so a normal reload never
  // moves anyone, and password/OTP sign-ins (no tokens in the URL)
  // leave AuthPage's own navigation in charge. Recovery arrivals are
  // excluded here: App routes those to the set-new-password form.
  const tryLanding = (session: Session | null) => {
    if (!session || landedRef.current) return;
    const arrival = arrivalRef.current;
    if (!arrival || arrival === 'recovery') return;
    landedRef.current = true;
    const route = landingRoute(arrival, takeReturnTo(), window.location.pathname, window.location.search);
    if (route) navigate(route);
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setLoading(false);
      tryLanding(data.session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, newSession) => {
      // Arriving from a password-reset email link fires PASSWORD_RECOVERY —
      // the auth page watches this flag and shows the set-new-password form.
      if (event === 'PASSWORD_RECOVERY') setPasswordRecovery(true);
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setLoading(false);
      // The listener can fire before or after getSession resolves
      // (INITIAL_SESSION vs SIGNED_IN ordering differs by flow); the
      // once-guard in tryLanding makes the second call a no-op.
      tryLanding(newSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  // Load (or create) the profile whenever the signed-in user changes.
  // New accounts get a profile from the on_auth_user_created trigger;
  // older accounts created before profiles existed get one inserted here.
  useEffect(() => {
    if (!user) {
      setProfile(null);
      return;
    }

    let cancelled = false;

    (async () => {
      try {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (data) {
          if (!cancelled) setProfile(data as Profile);
          return;
        }

        // No profile row yet (older account): create a passenger profile.
        await supabase.from('profiles').insert({ id: user.id, full_name: '', phone: '' });
        const { data: created } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();
        if (!cancelled) setProfile((created as Profile) ?? null);
      } catch {
        // Never let profile loading break auth (e.g. migration not applied yet).
        if (!cancelled) setProfile(null);
      }
    })();

    return () => { cancelled = true; };
  }, [user]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  };

  const signUp = async (email: string, password: string, fullName: string, phone: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, phone } },
    });
    if (error) return { error: error.message, needsVerification: false };
    // A user with no session means Supabase is holding the account until the
    // emailed code is entered (email confirmation is on).
    const needsVerification = !!data.user && !data.session;
    return { error: null, needsVerification };
  };

  const signInWithGoogle = async () => {
    // Remember where the passenger was: Google takes the browser away
    // and Supabase must send it back to the bare origin, so the route
    // is remembered here and restored on arrival (see authReturn.ts).
    rememberReturnTo(window.location.pathname + window.location.search);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    });
    return { error: error?.message ?? null };
  };

  const verifyEmailCode = async (email: string, token: string) => {
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'signup' });
    return { error: error?.message ?? null };
  };

  const resendCode = async (email: string) => {
    const { error } = await supabase.auth.resend({ type: 'signup', email });
    return { error: error?.message ?? null };
  };

  const resetPassword = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });
    return { error: error?.message ?? null };
  };

  const setNewPassword = async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });
    return { error: error?.message ?? null };
  };

  const clearPasswordRecovery = () => setPasswordRecovery(false);

  const signOut = async () => {
    // Local-first sign-out: end the session on this device instantly
    // instead of waiting on the server revoke round-trip. On a slow
    // connection the default global call left the button looking
    // dead and the user trapped in the menu. State clears here, and
    // again via onAuthStateChange when the local sign-out lands.
    try {
      await supabase.auth.signOut({ scope: 'local' });
    } catch {
      // The local session is gone either way; never trap the user.
    }
    setSession(null);
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        profile,
        isAdmin: profile?.role === 'admin',
        isCompanyStaff: profile?.role === 'company_staff',
        signIn,
        signUp,
        signInWithGoogle,
        verifyEmailCode,
        resendCode,
        resetPassword,
        setNewPassword,
        passwordRecovery,
        clearPasswordRecovery,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
