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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </StrictMode>,
);
