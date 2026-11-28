import { Link } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../components/dossier/badges';
import { AConstruire, Card, EmptyState, PageHeader } from '../../components/ui';
import { useDemo } from '../../store/DemoStore';
import { getAlertes, getEleve } from '../../store/selectors';

export default function Alertes() {
  const { state } = useDemo();
  const alertes = getAlertes(state);

  return (
    <>
      <PageHeader titre="Alertes de risque" sousTitre="Dossiers dont le niveau de préoccupation est modéré ou élevé" />
      {alertes.length === 0 ? (
        <EmptyState message="Aucune alerte en cours. Bonne nouvelle !" />
      ) : (
        <div className="space-y-3">
          {alertes.map((d) => {
            const e = getEleve(state, d.eleveId)!;
            return (
              <Card key={d.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link to={`/etablissement/dossiers/${d.id}/actions`} className="text-lg font-medium hover:text-primary">
                    {e.prenom} {e.nom} · {e.classe}
                  </Link>
                  <div className="flex gap-2">
                    <RoleBadge role={d.role} />
                    <RisqueBadge niveau={d.niveauRisque} />
                  </div>
                </div>
                <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
                  {d.raisonsRisque.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      )}
      <div className="mt-6">
        <AConstruire reference="§7.3 b" items={['Recherche par nom', 'Une carte par élève, classée par urgence (raisons en bref, date du dernier fait)']} />
      </div>
    </>
  );
}
