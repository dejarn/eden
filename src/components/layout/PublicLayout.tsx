// Layout des pages publiques, charte Paulo — docs/design.md
import { Link, Outlet } from 'react-router-dom';
import { CharteProvider } from '../ui';
import { DemoFooter } from './Demo';

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-2 focus-visible:ring-offset-fond';

export function PublicLayout() {
  return (
    <CharteProvider charte="paulo">
      <div className="flex min-h-screen flex-col bg-fond text-encre">
        <header>
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
            <Link to="/" className={`rounded-xl font-titre text-2xl font-bold tracking-wide text-bleu ${FOCUS}`}>
              PAULO
            </Link>
            <Link to="/ressources/signaux" className={`rounded-full px-3 py-2 font-medium text-bleu hover:bg-bleu-light ${FOCUS}`}>
              Reconnaître les signaux
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          <Outlet />
        </main>
        <DemoFooter />
      </div>
    </CharteProvider>
  );
}
