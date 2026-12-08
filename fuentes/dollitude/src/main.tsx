import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/playfair-display/latin-700-italic.css';
import '@fontsource/playfair-display/latin-900-italic.css';
import '@fontsource/dancing-script/latin-600.css';
import '@fontsource/quicksand/latin-500.css';
import '@fontsource/quicksand/latin-700.css';
import './styles/global.css';
import './styles/game.css';
import App from './App';
import { GameProvider } from './state/store';

import { bootGuard, markBootOk, registerServiceWorker } from './pwa';

const BASE = import.meta.env.BASE_URL;
const SCOPE = new URL(BASE, window.location.href).href;

// recuperación automática si los últimos arranques no llegaron a funcionar (ver src/pwa.ts)
bootGuard(SCOPE, () => {
  registerServiceWorker(BASE);
  markBootOk();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <GameProvider>
        <App />
      </GameProvider>
    </StrictMode>,
  );
});
