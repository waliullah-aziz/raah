import { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { RefreshCw } from 'lucide-react';
import { useLang } from '../lib/i18n';

/**
 * New-version banner for the PWA service worker.
 *
 * The worker is registered with registerType 'prompt': a new build NEVER
 * reloads the page on its own. This banner appears only when a newer
 * version is waiting, and the reload happens only when the user taps
 * Refresh — never mid-booking, mid-checkout, or mid-form.
 */
export default function UpdateBanner({ variant = 'default' }: { variant?: 'default' | 'world' }) {
  const { t } = useLang();
  const [dismissed, setDismissed] = useState(false);
  const { needRefresh, updateServiceWorker } = useRegisterSW();

  // SECTIONS FIX Part A: workbox-window's 'waiting' event proved
  // unreliable in this app — measured on the two-build rig, a
  // waiting worker sat undetected across full page loads and
  // needRefresh never fired, which is precisely how the owner's
  // stale library survived every deploy. Both variants therefore
  // ALSO watch the registration directly: a waiting worker beside
  // a live controller means an update is ready, whatever the event
  // plumbing says.
  // BIG CHANGE WAVE RIDER (2026-11-28, per
  // updatebanner-diagnosis-2026-11-28.md): the watch and the
  // SKIP_WAITING refresh path, proven in the world variant, are
  // generalized to the DEFAULT (booking) variant too — it had the
  // same blind spot and only the weaker updateServiceWorker path.
  const [directWaiting, setDirectWaiting] = useState(false);
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    let live = true;
    const check = async () => {
      const reg = await navigator.serviceWorker.getRegistration().catch(() => undefined);
      if (live && reg?.waiting && navigator.serviceWorker.controller) setDirectWaiting(true);
    };
    check();
    const onVis = () => {
      if (document.visibilityState === 'visible') check();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      live = false;
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const refresh = async () => {
    const reg = await navigator.serviceWorker.getRegistration().catch(() => undefined);
    const waiting = reg?.waiting;
    if (!waiting) {
      updateServiceWorker(true);
      return;
    }
    const onState = () => {
      if (waiting.state === 'activated') window.location.reload();
    };
    waiting.addEventListener('statechange', onState);
    waiting.postMessage({ type: 'SKIP_WAITING' });
    window.setTimeout(() => window.location.reload(), 4000);
  };

  const show = needRefresh[0] || directWaiting;
  if (!show || dismissed) return null;

  // SECTIONS FIX (2026-11-27, Part A): inside the world the prompt
  // surfaces IN the world's chrome — a strip directly under the
  // world header, impossible to scroll past — because the library's
  // card layer rides in the precached shell and only this tap heals
  // a waiting worker. The booking shell keeps its floating card
  // below; since the Big Change Wave rider both variants share the
  // same watch and the same refresh path — only the dress differs.
  if (variant === 'world') {
    return (
      <div
        role="status"
        className="banner-rise fixed inset-x-4 top-[7.5rem] z-[90] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 shadow-xl"
      >
        <RefreshCw className="h-5 w-5 shrink-0 text-[var(--accent)]" />
        <p className="flex-1 text-sm font-medium text-[var(--text-primary)]">
          {t('pwa.updateAvailable')}
        </p>
        <button
          type="button"
          onClick={refresh}
          className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-[1.03] active:scale-[0.98]"
        >
          {t('pwa.refresh')}
        </button>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="shrink-0 rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          {t('pwa.later')}
        </button>
      </div>
    );
  }

  return (
    <div
      role="status"
      className="banner-rise fixed inset-x-4 bottom-[84px] z-[90] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 shadow-xl md:bottom-6"
    >
      <RefreshCw className="h-5 w-5 shrink-0 text-[var(--accent)]" />
      <p className="flex-1 text-sm font-medium text-[var(--text-primary)]">
        {t('pwa.updateAvailable')}
      </p>
      <button
        type="button"
        onClick={refresh}
        className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition-all hover:scale-[1.03] active:scale-[0.98]"
      >
        {t('pwa.refresh')}
      </button>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="shrink-0 rounded-full px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
      >
        {t('pwa.later')}
      </button>
    </div>
  );
}
