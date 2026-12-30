import { useEffect, useState } from 'react';
import { Mail, Lock, ArrowRight, AlertCircle, User, Phone, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useLang } from '@/lib/i18n';
import { navigate } from '@/lib/router';

type Translate = (key: string, params?: Record<string, string | number>) => string;

// Raw Supabase auth messages never reach the UI — they are mapped here to
// friendly, localized explanations.
function mapAuthError(raw: string | null, t: Translate): string {
  if (!raw) return t('auth.errorGeneric');
  const msg = raw.toLowerCase();
  if (msg.includes('email not confirmed')) return t('auth.errorEmailNotConfirmed');
  if (msg.includes('invalid login credentials')) return t('auth.errorInvalidCredentials');
  if (msg.includes('user already registered') || msg.includes('already been registered')) return t('auth.errorUserExists');
  if (msg.includes('rate limit') || msg.includes('too many')) return t('auth.errorRateLimit');
  if (msg.includes('otp') || msg.includes('token has expired')) return t('auth.errorCodeInvalid');
  return t('auth.errorGeneric');
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.66-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.4 3.58v2.97h3.88c2.27-2.09 3.57-5.16 3.57-8.74z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-2.97c-1.08.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.07A11.99 11.99 0 0 0 12 24z" />
      <path fill="#FBBC05" d="M5.29 14.32A7.2 7.2 0 0 1 4.91 12c0-.81.14-1.59.38-2.32V6.61H1.28a12 12 0 0 0 0 10.78l4.01-3.07z" />
      <path fill="#EA4335" d="M12 4.73c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.98 11.98 0 0 0 12 0 11.99 11.99 0 0 0 1.28 6.61l4.01 3.07C6.23 6.84 8.88 4.73 12 4.73z" />
    </svg>
  );
}

export function AuthPage({ mode }: { mode: 'signin' | 'signup' }) {
  const { user, signIn, signUp, signInWithGoogle, verifyEmailCode, resendCode, resetPassword, setNewPassword, passwordRecovery, clearPasswordRecovery } = useAuth();
  const { t } = useLang();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Email-verification state
  const [verifying, setVerifying] = useState(false);
  const [verifyEmail, setVerifyEmail] = useState('');
  const [code, setCode] = useState('');
  const [verifyLoading, setVerifyLoading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);
  const [showVerifyJump, setShowVerifyJump] = useState(false);

  // Password-reset state
  const [forgotStage, setForgotStage] = useState<'none' | 'form' | 'sent'>('none');
  const [resetLoading, setResetLoading] = useState(false);
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);

  const isSignUp = mode === 'signup';

  // Arriving from a reset email link (or having just finished one) wins over
  // every other state on this page.
  const showReset = passwordRecovery || resetComplete;

  // A signed-in user has no business on this page (e.g. right after the
  // Google redirect lands back on the app, or after a code verifies) —
  // send them home instead of trapping them on the form. The exception is a
  // password recovery: that session exists so the user can set a new
  // password here, so they must NOT be bounced home.
  useEffect(() => {
    if (user && !passwordRecovery && !resetComplete) navigate({ name: 'home' });
  }, [user, passwordRecovery, resetComplete]);

  // Reset transient state when the router flips between sign-in and sign-up.
  useEffect(() => {
    setVerifying(false);
    setError(null);
    setNotice(null);
    setShowVerifyJump(false);
    setCode('');
    setForgotStage('none');
    setResetComplete(false);
    setNewPasswordInput('');
    setConfirmPassword('');
  }, [mode]);

  // A recovery link landing mid-visit takes over the page cleanly.
  useEffect(() => {
    if (!passwordRecovery) return;
    setError(null);
    setNotice(null);
    setVerifying(false);
    setForgotStage('none');
  }, [passwordRecovery]);

  // Resend cooldown countdown.
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const id = setTimeout(() => setResendCooldown((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [resendCooldown]);

  const enterVerify = (targetEmail: string, cooldown: number) => {
    setVerifyEmail(targetEmail);
    setCode('');
    setError(null);
    setNotice(null);
    setShowVerifyJump(false);
    setResendCooldown(cooldown);
    setVerifying(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowVerifyJump(false);

    if (isSignUp && (!fullName.trim() || !phone.trim())) {
      setError(t('auth.namePhoneRequired'));
      return;
    }

    setLoading(true);

    if (isSignUp) {
      const result = await signUp(email, password, fullName.trim(), phone.trim());
      if (result.error) {
        setError(mapAuthError(result.error, t));
        setLoading(false);
        return;
      }
      if (result.needsVerification) {
        setLoading(false);
        enterVerify(email, 30);
        return;
      }
    } else {
      const result = await signIn(email, password);
      if (result.error) {
        setError(mapAuthError(result.error, t));
        // An unverified account is not a dead end — offer the code screen.
        if (result.error.toLowerCase().includes('email not confirmed')) setShowVerifyJump(true);
        setLoading(false);
        return;
      }
    }

    navigate({ name: 'home' });
  };

  const handleGoogle = async () => {
    setError(null);
    setGoogleLoading(true);
    const result = await signInWithGoogle();
    if (result.error) {
      setError(mapAuthError(result.error, t));
      setGoogleLoading(false);
    }
    // On success the browser leaves for Google and returns with a session.
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setVerifyLoading(true);
    const result = await verifyEmailCode(verifyEmail, code.trim());
    if (result.error) {
      setError(mapAuthError(result.error, t));
      setVerifyLoading(false);
      return;
    }
    navigate({ name: 'home' });
  };

  const handleResend = async () => {
    if (resendCooldown > 0) return;
    setError(null);
    setNotice(null);
    const result = await resendCode(verifyEmail);
    if (result.error) {
      setError(mapAuthError(result.error, t));
      return;
    }
    setNotice(t('auth.codeResent'));
    setResendCooldown(30);
  };

  const backToSignIn = () => {
    setVerifying(false);
    setError(null);
    setNotice(null);
    setCode('');
    if (isSignUp) navigate({ name: 'signin' });
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResetLoading(true);
    const result = await resetPassword(email);
    setResetLoading(false);
    if (result.error) {
      setError(mapAuthError(result.error, t));
      return;
    }
    // Same view whether or not the account exists — never reveal which.
    setForgotStage('sent');
  };

  const exitForgot = () => {
    setForgotStage('none');
    setError(null);
    setNotice(null);
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPasswordInput.length < 6) {
      setError(t('auth.passwordTooShort'));
      return;
    }
    if (newPasswordInput !== confirmPassword) {
      setError(t('auth.passwordMismatch'));
      return;
    }
    setUpdateLoading(true);
    const result = await setNewPassword(newPasswordInput);
    setUpdateLoading(false);
    if (result.error) {
      setError(mapAuthError(result.error, t));
      return;
    }
    clearPasswordRecovery();
    setResetComplete(true);
    setNotice(t('auth.passwordUpdated'));
    setTimeout(() => navigate({ name: 'home' }), 1500);
  };

  const headerTitle = showReset
    ? t('auth.newPasswordTitle')
    : verifying
      ? t('auth.verifyTitle')
      : forgotStage === 'form'
        ? t('auth.forgotTitle')
        : forgotStage === 'sent'
          ? t('auth.resetSentTitle')
          : isSignUp
            ? t('auth.createAccount')
            : t('auth.welcomeBack');

  const headerSubtitle = showReset
    ? t('auth.newPasswordSubtitle')
    : verifying
      ? t('auth.verifySubtitle', { email: verifyEmail })
      : forgotStage === 'form'
        ? t('auth.forgotSubtitle')
        : forgotStage === 'sent'
          ? t('auth.resetSentBody')
          : isSignUp
            ? t('auth.signUpSubtitle')
            : t('auth.signInSubtitle');

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute -top-[10%] left-[20%] h-[40vh] w-[40vh] rounded-full bg-[var(--accent)]/15 blur-[100px]" />
      <div className="absolute bottom-[5%] right-[15%] h-[35vh] w-[35vh] rounded-full bg-[#2E7CF6]/10 blur-[90px]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center animate-fade-in">
          {/* Brand lockup — road-R mark + RAAH wordmark in Sora, centered */}
          <div className="mb-4 flex items-center justify-center gap-3">
            <img src="/logo-mark.webp" alt="" className="h-12 w-auto object-contain" />
            <span className="font-brand font-display text-3xl font-extrabold tracking-[0.18em] text-[var(--text-primary)]">RAAH</span>
          </div>
          <h1 className="font-display text-[28px] font-bold leading-snug tracking-tight text-[var(--text-primary)]">
            {headerTitle}
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {headerSubtitle}
          </p>
        </div>

        <div className="card p-8 animate-scale-in">
          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[var(--error)]/20 bg-[var(--error)]/5 px-4 py-3">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--error)]" />
              <p className="text-sm text-[var(--error)]">{error}</p>
            </div>
          )}

          {notice && (
            <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-4 py-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--accent)]" />
              <p className="text-sm text-[var(--text-primary)]">{notice}</p>
            </div>
          )}

          {showReset ? (
            <>
              {resetComplete ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--accent)]" />
                </div>
              ) : (
                <form onSubmit={handleUpdatePassword} className="space-y-5">
                  <div>
                    <label htmlFor="auth-new-password" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.newPasswordLabel')}</label>
                    <div className="relative">
                      <Lock className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                      <input id="auth-new-password" type="password" autoComplete="new-password" required value={newPasswordInput} onChange={(e) => setNewPasswordInput(e.target.value)} placeholder={t('auth.passwordPlaceholder')} className="input-field ps-11" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-confirm-password" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.confirmPasswordLabel')}</label>
                    <div className="relative">
                      <Lock className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                      <input id="auth-confirm-password" type="password" autoComplete="new-password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder={t('auth.passwordPlaceholder')} className="input-field ps-11" />
                    </div>
                  </div>

                  <button type="submit" disabled={updateLoading} className="btn-primary w-full">
                    {updateLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('auth.updatePasswordButton')}
                    {!updateLoading && <ArrowRight className="h-4 w-4 rtl-flip" />}
                  </button>
                </form>
              )}
            </>
          ) : verifying ? (
            <>
              <form onSubmit={handleVerify} className="space-y-5">
                <div>
                  <label htmlFor="auth-code" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.codeLabel')}</label>
                  <input
                    id="auth-code"
                    type="text"
                    dir="ltr"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    required
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                    placeholder={t('auth.codePlaceholder')}
                    className="input-field text-center text-2xl font-bold tracking-[0.35em] [text-indent:0.35em]"
                  />
                </div>

                <button type="submit" disabled={verifyLoading || code.length < 6} className="btn-primary w-full">
                  {verifyLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : t('auth.verifyButton')}
                  {!verifyLoading && <ArrowRight className="h-4 w-4 rtl-flip" />}
                </button>
              </form>

              <div className="mt-6 text-center">
                {resendCooldown > 0 ? (
                  <p className="text-sm text-[var(--text-tertiary)]">{t('auth.resendIn', { seconds: resendCooldown })}</p>
                ) : (
                  <button onClick={handleResend} className="text-sm font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]">
                    {t('auth.resendCode')}
                  </button>
                )}
                <p className="mt-2 text-xs text-[var(--text-tertiary)]">{t('auth.checkSpam')}</p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-center">
                <button onClick={backToSignIn} className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                  {t('auth.backToSignIn')}
                </button>
              </div>
            </>
          ) : forgotStage !== 'none' ? (
            <>
              {forgotStage === 'sent' ? (
                <>
                  <div className="py-2 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--accent)]" />
                    <p className="mt-4 text-xs text-[var(--text-tertiary)]">{t('auth.checkSpam')}</p>
                  </div>
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-center">
                    <button onClick={exitForgot} className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                      {t('auth.backToSignIn')}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <form onSubmit={handleForgot} className="space-y-5">
                    <div>
                      <label htmlFor="auth-forgot-email" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.email')}</label>
                      <div className="relative">
                        <Mail className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                        <input id="auth-forgot-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-field ps-11" />
                      </div>
                    </div>

                    <button type="submit" disabled={resetLoading} className="btn-primary w-full">
                      {resetLoading ? t('auth.pleaseWait') : t('auth.sendResetLink')}
                      {!resetLoading && <ArrowRight className="h-4 w-4 rtl-flip" />}
                    </button>
                  </form>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-center">
                    <button onClick={exitForgot} className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
                      {t('auth.backToSignIn')}
                    </button>
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <button type="button" onClick={handleGoogle} disabled={googleLoading} className="flex w-full items-center justify-center gap-3 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#1f1f1f] shadow-sm transition hover:bg-white/90 disabled:opacity-60">
                {googleLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon />}
                {t('auth.continueWithGoogle')}
              </button>

              <div className="my-6 flex items-center gap-4">
                <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                <span className="text-xs font-medium text-[var(--text-tertiary)]">{t('auth.orDivider')}</span>
                <span className="h-px flex-1 bg-[var(--border-subtle)]" />
              </div>

              {showVerifyJump && (
                <button type="button" onClick={() => enterVerify(email, 0)} className="mb-5 w-full rounded-full border border-[var(--accent)]/40 px-4 py-2.5 text-sm font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)]/10">
                  {t('auth.verifyNow')}
                </button>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {isSignUp && (
                  <>
                    <div>
                      <label htmlFor="auth-full-name" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.fullName')}</label>
                      <div className="relative">
                        <User className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                        <input id="auth-full-name" type="text" autoComplete="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder={t('auth.fullNamePlaceholder')} className="input-field ps-11" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="auth-phone" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.phoneNumber')}</label>
                      <div className="relative">
                        <Phone className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                        <input id="auth-phone" type="tel" dir="ltr" autoComplete="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+93 700 000 000" className="input-field ps-11" />
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--text-tertiary)]">{t('auth.phoneHint')}</p>
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="auth-email" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.email')}</label>
                  <div className="relative">
                    <Mail className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    <input id="auth-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-field ps-11" />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-password" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('auth.password')}</label>
                  <div className="relative">
                    <Lock className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    {/* TEN-6: the token follows the mode — current-password lets
                        managers FILL the saved credential at sign-in;
                        new-password makes them offer generation + save at
                        sign-up. The distinction is the whole signal. */}
                    <input id="auth-password" type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t('auth.passwordPlaceholder')} className="input-field ps-11" />
                  </div>
                </div>

                {!isSignUp && (
                  <div className="text-right">
                    <button type="button" onClick={() => { setError(null); setForgotStage('form'); }} className="text-sm font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]">
                      {t('auth.forgotPassword')}
                    </button>
                  </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full">
                  {loading ? t('auth.pleaseWait') : isSignUp ? t('auth.createAccountButton') : t('nav.signIn')}
                  {!loading && <ArrowRight className="h-4 w-4 rtl-flip" />}
                </button>
              </form>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-6 text-center">
                <p className="text-sm text-[var(--text-secondary)]">
                  {isSignUp ? t('auth.alreadyHaveAccount') : t('auth.noAccount')}{' '}
                  <button onClick={() => navigate({ name: isSignUp ? 'signin' : 'signup' })} className="font-semibold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]">
                    {isSignUp ? t('nav.signIn') : t('auth.signUp')}
                  </button>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
