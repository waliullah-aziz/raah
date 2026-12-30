import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import WorldApp from './WorldApp';
import { LanguageProvider } from './lib/i18n';
import { ThemeProvider } from './lib/theme';
import { installChunkRecovery } from './lib/chunkRecovery';
import './index.css';

// STALE-SHELL RECOVERY (run 15, 2026-11-30): same guard as the integrated
// entry — a failed lazy chunk reloads once instead of blanking the library.
installChunkRecovery();

/* SEPARATION BUILD (2026-11-28): the standalone entry — «About
 * Afghanistan» as its own site. No AuthProvider: the world graph
 * has no accounts and no Supabase; a visitor is a reader, full
 * stop. Theme and language providers mirror the integrated entry
 * so the world behaves identically on its own origin. */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <WorldApp />
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
