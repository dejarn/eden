// Fiche dossier : en-tête + onglets — docs/frontend.md §7.3 c
import { Link, NavLink, Outlet, useOutletContext, useParams } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../../components/dossier/badges';
import { EmptyState } from '../../../components/ui';
import type { Dossier, Eleve } from '../../../domain/types';
import { useDemo } from '../../../store/DemoStore';
import { getDossier, getDossiersSituation, getEleve } from '../../../store/selectors';

const ONGLETS = [
  { to: '', label: 'Synthèse', end: true },
  { to: 'journal', label: 'Journal' },
  { to: 'actions', label: 'Actions' },
  { to: 'rdv', label: 'Rendez-vous' },
  { to: 'rappels', label: 'Rappels' },
  { to: 'export', label: 'Export' },
];

export interface DossierContexte {
  dossier: Dossier;
  eleve: Eleve;
}

/** À utiliser dans les onglets pour récupérer le dossier courant. */
export const useDossierCourant = () => useOutletContext<DossierContexte>();

export default function DossierLayout() {
  const { id = '' } = useParams();
  const { state } = useDemo();
  const dossier = getDossier(state, id);
  const eleve = dossier && getEleve(state, dossier.eleveId);

  if (!dossier || !eleve) return <EmptyState message="Dossier introuvable." />;

  const lies = getDossiersSituation(state, dossier.situationId).filter((d) => d.id !== dossier.id);

  return (
    <>
      <div className="no-print mb-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold">
            {eleve.prenom} {eleve.nom}
          </h1>
          <span className="text-muted">{eleve.classe}</span>
          <RoleBadge role={dossier.role} />
          <RisqueBadge niveau={dossier.niveauRisque} />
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

      <nav className="no-print mb-6 flex gap-1 overflow-x-auto border-b border-slate-200" aria-label="Onglets du dossier">
        {ONGLETS.map((o) => (
          <NavLink
            key={o.label}
            to={o.to}
            end={o.end}
            className={({ isActive }) =>
              `whitespace-nowrap border-b-2 px-4 py-2 font-medium ${isActive ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-800'}`
            }
          >
            {o.label}
          </NavLink>
        ))}
      </nav>

      <Outlet context={{ dossier, eleve } satisfies DossierContexte} />
    </>
  );
}
