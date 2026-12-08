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

/* Al publicarse una versión nueva, el service worker (autoUpdate) toma el control de esta
   página. Para no mezclar versiones (la página antigua pediría imágenes con nombres que ya
   no existen), se recarga una sola vez. La partida ya está guardada en IndexedDB. */
if ('serviceWorker' in navigator) {
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    reloading = true;
    window.location.reload();
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </StrictMode>,
);
