// Coquille commune des portails — docs/design.md §7
// Desktop (≥ md) : sidebar navy de 240 px (style dashboard), contenu sur fond dégradé.
// Mobile : en-tête dégradé collant, barre de 5 onglets (bouton « + » central facultatif), menu « Plus » en panneau bas.
import { useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ChevronRight, LogOut, Menu, Plus, RotateCcw, type LucideIcon } from 'lucide-react';
import { FOCUS_VISIBLE, Logo } from '../ui';
import { Tiroir } from '../ui/Overlay';
import { DemoFooter, DemoSwitcher } from './Demo';
import type { ItemNav } from './navigation';

interface Props {
  accueil: string;
  nav: ItemNav[];
  /** Entrées affichées dans la barre d'onglets mobile (les autres vont dans « Plus »). */
  ongletsMobile: string[];
  /** Bouton rond central de la barre d'onglets mobile. */
  fab?: { to: string; label: string };
  /** Compteur affiché à côté d'une entrée (ex. alertes). */
  compteurs?: Record<string, number>;
  utilisateur: { initiales: string; nom: string; detail: string };
  onReinitialiser: () => void;
  onDeconnexion: () => void;
}

export function AppShell({ accueil, nav, ongletsMobile, fab, compteurs = {}, utilisateur, onReinitialiser, onDeconnexion }: Props) {
  const [menuOuvert, setMenuOuvert] = useState(false);
  const { pathname } = useLocation();
  const onglets = nav.filter((i) => ongletsMobile.includes(i.to));
  const autres = nav.filter((i) => !ongletsMobile.includes(i.to));
  const plusActif = autres.some((i) => pathname.startsWith(i.to));
  const moitie = Math.ceil(onglets.length / 2);

  return (
    <div className="min-h-screen bg-fond text-encre md:flex">
      {/* Sidebar (desktop) */}
      <aside className="fond-sidebar no-print sticky top-0 hidden h-screen w-[240px] shrink-0 flex-col gap-7 px-5 py-7 text-fond md:flex">
        <Link to={accueil} className={`self-start rounded-lg ${FOCUS_VISIBLE}`}>
          <Logo blanc className="h-12 w-auto" />
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="flex flex-col gap-1.5">
            {nav.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center justify-between gap-2 rounded-[10px] px-3.5 ${FOCUS_VISIBLE} ${
                      isActive ? 'bg-sky font-bold text-encre' : 'text-[#C9D3EC] hover:bg-white/[0.08]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {label}
                      {!!compteurs[to] && (
                        <span className={`rounded-full px-2 text-xs font-bold text-white ${isActive ? 'bg-bleu' : 'bg-white/15'}`}>{compteurs[to]}</span>
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto space-y-2">
          <div className="flex items-center gap-2.5 rounded-[14px] bg-white/[0.08] p-3 text-sm">
            <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-sky font-bold text-encre">{utilisateur.initiales}</span>
            <span className="min-w-0">
              <b className="block truncate">{utilisateur.nom}</b>
              <small className="block truncate text-[#C9D3EC]">{utilisateur.detail}</small>
            </span>
          </div>
          <BoutonSidebar icone={RotateCcw} onClick={onReinitialiser}>
            Réinitialiser la démo
          </BoutonSidebar>
          <BoutonSidebar icone={LogOut} onClick={onDeconnexion}>
            Se déconnecter
          </BoutonSidebar>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* En-tête (mobile) */}
        <header className="fond-entete no-print sticky top-0 z-30 flex min-h-[58px] items-center gap-2 px-3 pb-1.5 pt-2.5 md:hidden">
          <Link to={accueil} className={`flex-1 self-center rounded-lg ${FOCUS_VISIBLE}`}>
            <Logo className="h-[29px] w-auto" />
          </Link>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teinte-6 text-sm font-bold" aria-label={utilisateur.nom}>
            {utilisateur.initiales}
          </span>
        </header>

        <main className="fond-hero flex-1 px-5 pb-28 pt-1.5 md:p-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>

        <DemoFooter />
      </div>

      {/* Barre d'onglets (mobile) */}
      <nav
        className="fond-onglets no-print fixed inset-x-0 bottom-0 z-40 flex items-end border-t border-ligne px-1.5 pb-[calc(8px+env(safe-area-inset-bottom))] pt-1 md:hidden"
        aria-label="Navigation mobile"
      >
        {onglets.slice(0, fab ? moitie : onglets.length).map((item) => (
          <Onglet key={item.to} item={item} />
        ))}
        {fab && (
          <Link
            to={fab.to}
            aria-label={fab.label}
            className={`mx-1.5 mb-1.5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sky text-encre shadow-fab ${FOCUS_VISIBLE}`}
          >
            <Plus size={28} strokeWidth={2.4} aria-hidden />
          </Link>
        )}
        {fab && onglets.slice(moitie).map((item) => <Onglet key={item.to} item={item} />)}
        <button
          type="button"
          onClick={() => setMenuOuvert(true)}
          className={`flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[12.5px] ${plusActif ? 'font-bold text-encre' : 'text-muted'} ${FOCUS_VISIBLE}`}
        >
          <Menu size={22} strokeWidth={plusActif ? 2.6 : 2} aria-hidden />
          Plus
        </button>
      </nav>

      <Tiroir ouvert={menuOuvert} titre="Menu" onClose={() => setMenuOuvert(false)}>
        <ul className="flex flex-col gap-2.5">
          {autres.map(({ to, label, icon }) => (
            <li key={to}>
              <ElementMenu icone={icon} as={{ to }} onClick={() => setMenuOuvert(false)}>
                {label}
              </ElementMenu>
            </li>
          ))}
          <li>
            <ElementMenu
              icone={RotateCcw}
              onClick={() => {
                onReinitialiser();
                setMenuOuvert(false);
              }}
            >
              Réinitialiser la démo
            </ElementMenu>
          </li>
          <li>
            <ElementMenu
              icone={LogOut}
              onClick={() => {
                setMenuOuvert(false);
                onDeconnexion();
              }}
            >
              Se déconnecter
            </ElementMenu>
          </li>
        </ul>
      </Tiroir>

      <DemoSwitcher />
    </div>
  );
}

function BoutonSidebar({ icone: Icone, onClick, children }: { icone: LucideIcon; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex min-h-10 w-full items-center gap-2.5 rounded-[10px] px-3.5 text-sm text-[#C9D3EC] hover:bg-white/[0.08] ${FOCUS_VISIBLE}`}
    >
      <Icone size={16} aria-hidden /> {children}
    </button>
  );
}

function Onglet({ item: { to, label, icon: Icone, end } }: { item: ItemNav }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex min-h-14 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 text-center text-[12.5px] leading-tight ${FOCUS_VISIBLE} ${
          isActive ? 'font-bold text-encre' : 'text-muted'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icone size={22} strokeWidth={isActive ? 2.6 : 2} aria-hidden />
          <span className="whitespace-nowrap text-[12px] tracking-[-0.01em]">{label}</span>
        </>
      )}
    </NavLink>
  );
}

/** Élément de liste du concept UI : icône sur pastille, libellé, chevron. */
function ElementMenu({ icone: Icone, as, onClick, children }: { icone: LucideIcon; as?: { to: string }; onClick: () => void; children: ReactNode }) {
  const classes = `flex min-h-[60px] w-full items-center gap-3 rounded-[14px] border border-ligne bg-surface px-3.5 py-3 text-left font-bold ${FOCUS_VISIBLE}`;
  const contenu = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pale">
        <Icone size={20} aria-hidden />
      </span>
      <span className="flex-1">{children}</span>
      <ChevronRight size={18} aria-hidden />
    </>
  );
  return as ? (
    <Link to={as.to} onClick={onClick} className={classes}>
      {contenu}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {contenu}
    </button>
  );
}
