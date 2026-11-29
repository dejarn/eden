// Fiche élève : en-tête + onglets — docs/frontend.md §7.3 d
import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../../components/dossier/badges';
import { ArrowLeft, CalendarDays, Plus } from 'lucide-react';
import { classesBouton, EmptyState, FOCUS_VISIBLE, Surtitre, useCharte } from '../../../components/ui';
import { Toast } from '../../../components/ui/Overlay';
import { NIVEAU_COURT } from '../../../domain/libelles';
import type { Dossier, Eleve } from '../../../domain/types';
import { useDemo } from '../../../store/DemoStore';
import { getDossier, getDossiersSituation, getEleve } from '../../../store/selectors';

const ONGLETS = [
  { to: '', label: 'Synthèse', end: true },
  { to: 'journal', label: 'Journal' },
  { to: 'actions', label: 'Actions' },
  { to: 'rdv', label: 'Rendez-vous' },
];

export interface DossierContexte {
  dossier: Dossier;
  eleve: Eleve;
  /** Affiche un message bref (toast) en bas de l’écran. */
  notifier: (message: string) => void;
}

/** À utiliser dans les onglets pour récupérer le dossier courant. */
export const useDossierCourant = () => useOutletContext<DossierContexte>();

export default function DossierLayout() {
  const { id = '' } = useParams();
  const { state } = useDemo();
  const charte = useCharte();
  const dossier = getDossier(state, id);
  const eleve = dossier && getEleve(state, dossier.eleveId);
  const [toast, setToast] = useState<string | null>(null);
  const notifier = useCallback((m: string) => setToast(m), []);
  const fermerToast = useCallback(() => setToast(null), []);

  // Toast quand le niveau de préoccupation change (ajout ou validation d’un fait, alerte manuelle) — §7.3 e
  const niveauPrecedent = useRef<{ id: string; niveau: string } | null>(null);
  useEffect(() => {
    if (!dossier) return;
    const avant = niveauPrecedent.current;
    if (avant && avant.id === dossier.id && avant.niveau !== dossier.niveauRisque) {
      setToast(`Le niveau de préoccupation est passé à « ${NIVEAU_COURT[dossier.niveauRisque]} »`);
    }
    niveauPrecedent.current = { id: dossier.id, niveau: dossier.niveauRisque };
  }, [dossier?.id, dossier?.niveauRisque]);

  if (!dossier || !eleve) return <EmptyState message="Dossier introuvable." />;

  const lies = getDossiersSituation(state, dossier.situationId).filter((d) => d.id !== dossier.id);

  return (
    <>
      <div className="no-print mb-5">
        <Link to="/etablissement" className={`mb-2.5 inline-flex items-center gap-1.5 rounded font-bold text-lien hover:underline ${FOCUS_VISIBLE}`}>
          <ArrowLeft size={16} aria-hidden /> Tous les dossiers
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <Surtitre className="mb-1.5">Dossier · {eleve.classe}</Surtitre>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-titre text-[28px] font-bold leading-[1.15] md:text-[34px]">
                {eleve.prenom} {eleve.nom}
              </h1>
              <RoleBadge role={dossier.role} />
              <RisqueBadge niveau={dossier.niveauRisque} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link to="journal?ajouter=1" className={classesBouton(charte, 'primary')}>
              <Plus size={18} aria-hidden /> Ajouter un fait
            </Link>
            <Link to="rdv" className={classesBouton(charte, 'secondary')}>
              <CalendarDays size={18} aria-hidden /> Préparer le rendez-vous
            </Link>
          </div>
        </div>
        {lies.length > 0 && (
          <p className="mt-1 text-sm text-muted">
            Même situation :{' '}
            {lies.map((d, i) => {
              const e = getEleve(state, d.eleveId)!;
              return (
                <span key={d.id}>
                  {i > 0 && ', '}
                  <Link to={`/etablissement/dossiers/${d.id}`} className="text-primary underline">
                    {e.prenom} {e.nom}
                  </Link>
                </span>
              );
            })}
          </p>
        )}
      </div>

      {/* Sélecteur segmenté du concept UI */}
      <nav
        className="no-print mb-6 inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border-[1.5px] border-ligne bg-white/60 p-1"
        aria-label="Onglets du dossier"
      >
        {ONGLETS.map((o) => (
          <NavLink
            key={o.label}
            to={o.to}
            end={o.end}
            className={({ isActive }) =>
              `flex min-h-9 items-center whitespace-nowrap rounded-[9px] px-3.5 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark ${
                isActive ? 'bg-bleu font-bold text-white' : 'text-encre hover:bg-pale'
              }`
            }
          >
            {o.label}
          </NavLink>
        ))}
      </nav>

      <Outlet context={{ dossier, eleve, notifier } satisfies DossierContexte} />
      <Toast message={toast} onClose={fermerToast} />
    </>
  );
}
