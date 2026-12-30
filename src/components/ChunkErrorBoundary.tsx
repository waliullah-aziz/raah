import { Component, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { navigate } from '../lib/router';

/**
 * CHUNK ERROR BOUNDARY (hourly deep research, run 15, 2026-11-30).
 *
 * Before this file the app had NO error boundary anywhere: one failed lazy
 * chunk (a stale shell after a deploy — see chunkRecovery.ts) unmounted the
 * whole root and the visitor sat on a blank black page with no way back.
 * This boundary wraps only the route content inside <main> / WorldLayout, so
 * the header, footer, bottom nav and the update banner all SURVIVE a page
 * failure — only the failed page is replaced, by a recovery panel.
 *
 * Two faces, decided by the error itself (never a guess):
 * - chunk-load failure (stale shell): "A new version of RAAH is ready." +
 *   Refresh (hard reload fetches the fresh shell) — the honest diagnosis.
 * - any other render error: "Something went wrong while loading." + Try
 *   again (resets the boundary and re-renders) — a reload is not the claim.
 * Both faces offer Home (in-app navigation; Home rides in the entry bundle,
 * so it renders even when a lazy chunk is gone). No new i18n keys: every
 * string already exists in all three languages.
 * The boundary is keyed by route at its call sites, so navigating away
 * remounts it and the error can never stick to a different page.
 */

function isChunkError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? '');
  return /failed to fetch dynamically imported module|loading chunk|chunkloaderror|importing a module script failed/i.test(
    message,
  );
}

function ChunkErrorFallback({
  error,
  onRetry,
}: {
  error: Error | null;
  onRetry: () => void;
}) {
  const { t } = useLang();
  const chunk = isChunkError(error);
  return (
    <div
      role="alert"
      className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-4 px-6 py-16 text-center"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
        <RefreshCw className="h-6 w-6" aria-hidden />
      </span>
      <h2 className="text-xl font-bold text-[var(--text-primary)]">
        {chunk ? t('pwa.updateAvailable') : t('common.loadFailed')}
      </h2>
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => (chunk ? window.location.reload() : onRetry())}
          className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98]"
        >
          {chunk ? t('pwa.refresh') : t('common.tryAgain')}
        </button>
        <button
          type="button"
          onClick={() => navigate({ name: 'home' })}
          className="rounded-full px-4 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          {t('nav.home')}
        </button>
      </div>
    </div>
  );
}

type Props = { children: ReactNode };
type State = { error: Error | null };

export class ChunkErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: { componentStack: string }): void {
    // No error tracker exists in this app; the console line is the record.
    console.error('ChunkErrorBoundary caught a route failure:', error, info.componentStack);
  }

  private retry = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    if (this.state.error) {
      return <ChunkErrorFallback error={this.state.error} onRetry={this.retry} />;
    }
    return this.props.children;
  }
}
