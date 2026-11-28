// Layouts des portails — voir docs/frontend.md §7.3 et §7.4
// Le portail parents a sa propre mise en page (charte Paulo, design.md §7.1).
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LogOut, RotateCcw } from 'lucide-react';
import { etablissements, utilisateurEtablissement } from '../../data/etablissements';
import type { Portail } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { Button, CharteProvider } from '../ui';
import { DemoFooter, DemoSwitcher } from './Demo';
import { navEtablissement } from './navigation';
import { ParentLayout } from './ParentLayout';

// Classes complètes (pas de concaténation dynamique, pour que Tailwind les détecte)
const theme = { barre: 'bg-primary', actif: 'bg-primary-light text-primary', titre: 'Espace établissement' };

export function PortalLayout({ portail }: { portail: Portail }) {
  return portail === 'parent' ? (
    <CharteProvider charte="paulo">
      <ParentLayout />
    </CharteProvider>
  ) : (
    <CharteProvider charte="etablissement">
      <EtablissementLayout />
    </CharteProvider>
  );
}

/** Portail établissement : thème actuel, refonte en cours (WIP). */
function EtablissementLayout() {
  const { dispatch } = useDemo();
  const navigate = useNavigate();
  const nav = navEtablissement;
  const sousTitre = `${etablissements[0].nom} · ${utilisateurEtablissement.civilite} ${utilisateurEtablissement.nom}`;

  const deconnexion = () => {
    dispatch({ type: 'DECONNEXION' });
    navigate('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-fond-etab text-slate-800">
      {/* Topbar */}
      <header className={`${theme.barre} no-print text-white`}>
        <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
          <div>
            <p className="text-lg font-semibold">Paulo · {theme.titre}</p>
            <p className="text-sm text-white/80">{sousTitre}</p>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={() => dispatch({ type: 'REINITIALISER' })}>
              <RotateCcw size={16} aria-hidden /> <span className="hidden sm:inline">Réinitialiser la démo</span>
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/10" onClick={deconnexion} aria-label="Se déconnecter">
              <LogOut size={16} aria-hidden />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar (ordinateur) */}
        <nav className="no-print hidden w-60 shrink-0 border-r border-slate-200 bg-white p-3 md:block" aria-label="Navigation principale">
          <ul className="space-y-1">
            {nav.map(({ to, label, icon: Icone, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-2 font-medium ${isActive ? theme.actif : 'text-slate-600 hover:bg-slate-50'}`
                  }
                >
                  <Icone size={18} aria-hidden /> {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-1 px-4 py-6 pb-24 md:px-8 md:pb-6">
          <Outlet />
        </main>
      </div>

      <DemoFooter />

      {/* Barre de navigation basse (mobile) */}
      <nav className="no-print fixed inset-x-0 bottom-0 border-t border-slate-200 bg-white md:hidden" aria-label="Navigation mobile">
        <ul className="flex justify-around">
          {nav.slice(0, 5).map(({ to, label, icon: Icone, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex flex-col items-center px-2 py-2 text-xs ${isActive ? theme.actif : 'text-slate-500'} rounded-lg`
                }
              >
                <Icone size={20} aria-hidden /> {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <DemoSwitcher />
    </div>
  );
}
