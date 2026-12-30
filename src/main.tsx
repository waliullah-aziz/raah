import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AuthProvider } from './lib/auth.tsx';
import { ThemeProvider } from './lib/theme.tsx';
import { LanguageProvider } from './lib/i18n.tsx';
import { installChunkRecovery } from './lib/chunkRecovery';
import './index.css';

// STALE-SHELL RECOVERY (run 15, 2026-11-30): a lazy chunk that 404s after a
// deploy must reload the page once (guarded) instead of blanking the app.
// Installed before the first render, so no lazy import can fail unheard.
installChunkRecovery();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>
);
