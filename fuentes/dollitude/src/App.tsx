import { createContext, useContext, useState } from 'react';
import { sfx } from './audio/sfx';
import { Sparkles, ToastProvider } from './components/ui';
import { CharacterSelect } from './screens/CharacterSelect';
import { Favorites } from './screens/Favorites';
import { Home } from './screens/Home';
import { MakeupStudio } from './screens/MakeupStudio';
import { SettingsScreen } from './screens/Settings';
import { Shop } from './screens/Shop';
import { Splash } from './screens/Splash';
import { Wardrobe } from './screens/Wardrobe';
import { useGame } from './state/store';
import type { StoreId } from './data/types';

export type Screen = 'home' | 'characters' | 'wardrobe' | 'makeup' | 'shop' | 'favorites' | 'settings';
interface Nav {
  screen: Screen;
  store?: StoreId;
  go: (s: Screen, opts?: { store?: StoreId }) => void;
}
const NavCtx = createContext<Nav>({ screen: 'home', go: () => {} });
export const useNav = () => useContext(NavCtx);

export default function App() {
  const { ready } = useGame();
  const [started, setStarted] = useState(false);
  const [nav, setNav] = useState<{ screen: Screen; store?: StoreId; key: number }>({ screen: 'home', key: 0 });
  const go: Nav['go'] = (screen, opts) => {
    sfx.play('whoosh');
    setNav((n) => ({ screen, store: opts?.store, key: n.key + 1 }));
  };

  if (!ready || !started) return <Splash ready={ready} onStart={() => setStarted(true)} />;

  const screens: Record<Screen, React.ReactNode> = {
    home: <Home />,
    characters: <CharacterSelect />,
    wardrobe: <Wardrobe />,
    makeup: <MakeupStudio />,
    shop: <Shop initialStore={nav.store} />,
    favorites: <Favorites />,
    settings: <SettingsScreen />,
  };

  return (
    <NavCtx.Provider value={{ screen: nav.screen, store: nav.store, go }}>
      <ToastProvider>
        <div className="app-bg" />
        <Sparkles />
        <main className="screen" key={nav.key} data-screen={nav.screen}>
          {screens[nav.screen]}
        </main>
      </ToastProvider>
    </NavCtx.Provider>
  );
}
