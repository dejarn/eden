// Layout du portail parents, charte Paulo — docs/design.md §7.1, docs/frontend.md §7.4
// Ordinateur : barre latérale bleue. Mobile : en-tête léger et barre de navigation en bas.
import { NavLink, Link, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw } from 'lucide-react';
import { parentConnecteId, parents } from '../../data/etablissements';
import { useDemo } from '../../store/DemoStore';
import { DemoFooter, DemoSwitcher } from './Demo';
import { navParent } from './navigation';

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

export function ParentLayout() {
  const { dispatch } = useDemo();
  const navigate = useNavigate();
  const parent = parents.find((p) => p.id === parentConnecteId)!;

  const reinitialiser = () => dispatch({ type: 'REINITIALISER' });
  const deconnexion = () => {
    dispatch({ type: 'DECONNEXION' });
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-fond text-encre md:flex">
      {/* Barre latérale (ordinateur) */}
      <aside className="no-print sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-bleu p-5 text-white md:flex">
        <Link to="/parent" className={`rounded-xl font-titre text-3xl font-bold tracking-wide ${FOCUS} focus-visible:ring-white focus-visible:ring-offset-bleu`}>
          PAULO
        </Link>
        <p className="mt-1 text-sm text-white/80">Espace parents</p>
        <p className="text-sm text-white/80">
          {parent.civilite} {parent.prenom} {parent.nom}
        </p>

        <nav className="mt-8" aria-label="Navigation principale">
          <ul className="space-y-1">
            {navParent.map(({ to, label, icon: Icone, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center gap-3 rounded-full px-4 py-2 font-medium transition duration-150 ${FOCUS} focus-visible:ring-white focus-visible:ring-offset-bleu ${
                      isActive ? 'bg-bleu-light text-bleu' : 'text-white hover:bg-white/10'
                    }`
                  }
                >
                  <Icone size={20} aria-hidden /> {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-1">
          <button
            onClick={reinitialiser}
            className={`flex min-h-11 w-full items-center gap-3 rounded-full px-4 py-2 text-sm font-medium text-white hover:bg-white/10 ${FOCUS} focus-visible:ring-white focus-visible:ring-offset-bleu`}
          >
            <RotateCcw size={18} aria-hidden /> Réinitialiser la démo
          </button>
          <button
            onClick={deconnexion}
            className={`flex min-h-11 w-full items-center gap-3 rounded-full px-4 py-2 text-sm font-medium text-white hover:bg-white/10 ${FOCUS} focus-visible:ring-white focus-visible:ring-offset-bleu`}
          >
            <LogOut size={18} aria-hidden /> Se déconnecter
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* En-tête (mobile) */}
        <header className="no-print flex items-center justify-between px-4 pt-4 md:hidden">
          <Link to="/parent" className={`rounded-xl font-titre text-2xl font-bold tracking-wide text-bleu ${FOCUS} focus-visible:ring-bleu focus-visible:ring-offset-fond`}>
            PAULO
          </Link>
          <div className="flex items-center gap-1">
            <button
              onClick={reinitialiser}
              aria-label="Réinitialiser la démo"
              className={`flex h-11 w-11 items-center justify-center rounded-full text-bleu hover:bg-bleu-light ${FOCUS} focus-visible:ring-bleu focus-visible:ring-offset-fond`}
            >
              <RotateCcw size={20} aria-hidden />
            </button>
            <button
              onClick={deconnexion}
              aria-label="Se déconnecter"
              className={`flex h-11 w-11 items-center justify-center rounded-full text-bleu hover:bg-bleu-light ${FOCUS} focus-visible:ring-bleu focus-visible:ring-offset-fond`}
            >
              <LogOut size={20} aria-hidden />
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 pb-28 md:px-10 md:py-10">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>

        <DemoFooter />
      </div>

      {/* Barre de navigation basse (mobile) */}
      <nav className="no-print fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-surface shadow-[0_-4px_16px_rgba(48,79,145,0.10)] md:hidden" aria-label="Navigation mobile">
        <ul className="flex justify-around px-1 pb-1 pt-2">
          {navParent.map(({ to, label, icon: Icone, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `group flex min-h-11 flex-col items-center gap-0.5 whitespace-nowrap rounded-2xl px-1 py-1 text-[0.7rem] font-medium ${FOCUS} focus-visible:ring-bleu ${
                    isActive ? 'text-bleu' : 'text-muted'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={`flex h-8 w-12 items-center justify-center rounded-full transition duration-150 ${isActive ? 'bg-bleu text-white' : ''}`}>
                      <Icone size={20} aria-hidden />
                    </span>
                    {label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <DemoSwitcher />
    </div>
  );
}
