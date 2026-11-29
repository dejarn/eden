// Layout des pages publiques — docs/design.md §7 (dégradé plein écran de l'accueil)
import { Link, Outlet } from 'react-router-dom';
import { CharteProvider, FOCUS_VISIBLE, Logo } from '../ui';
import { DemoFooter } from './Demo';

export function PublicLayout() {
  return (
    <CharteProvider charte="paulo">
      <div className="fond-accueil flex min-h-screen flex-col text-encre">
        <header>
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-10">
            <Link to="/" className={`rounded-lg ${FOCUS_VISIBLE}`}>
              <Logo className="h-9 w-auto md:h-11" />
            </Link>
            <Link to="/ressources/signaux" className={`rounded-xl px-3 py-2 font-bold text-encre hover:bg-white/40 ${FOCUS_VISIBLE}`}>
              Reconnaître les signaux
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-6 md:px-10 md:py-8">
          <Outlet />
        </main>
        <DemoFooter />
      </div>
    </CharteProvider>
  );
}
