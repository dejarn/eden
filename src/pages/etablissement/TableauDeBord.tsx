// docs/frontend.md §7.3 a
import { isSameWeek, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { RisqueBadge } from '../../components/dossier/badges';
import { AConstruire, Card, PageHeader } from '../../components/ui';
import { useDemo } from '../../store/DemoStore';
import { getAlertes, getEleve, getFaitsAValider } from '../../store/selectors';

export default function TableauDeBord() {
  const { state } = useDemo();
  const alertes = getAlertes(state);

  const kpis = [
    { label: 'Situations en cours', valeur: state.situations.filter((s) => s.statut !== 'cloturee').length },
    { label: 'Alertes élevées', valeur: alertes.filter((d) => d.niveauRisque === 'eleve').length },
    { label: 'Faits à valider', valeur: getFaitsAValider(state).length },
    { label: 'Rendez-vous de la semaine', valeur: state.rendezVous.filter((r) => isSameWeek(parseISO(r.date), new Date(), { weekStartsOn: 1 })).length },
  ];

  return (
    <>
      <PageHeader titre="Tableau de bord" sousTitre="Vue d’ensemble des situations de l’établissement" />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <p className="text-3xl font-semibold">{k.valeur}</p>
            <p className="text-sm text-muted">{k.label}</p>
          </Card>
        ))}
      </div>

      <Card className="mb-6">
        <h2 className="mb-3 text-lg font-semibold">Alertes prioritaires</h2>
        <ul className="divide-y divide-slate-100">
          {alertes.map((d) => {
            const eleve = getEleve(state, d.eleveId)!;
            return (
              <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <Link to={`/etablissement/dossiers/${d.id}/actions`} className="font-medium hover:text-primary">
                    {eleve.prenom} {eleve.nom} · {eleve.classe}
                  </Link>
                  <p className="text-sm text-muted">{d.raisonsRisque[0]}</p>
                </div>
                <RisqueBadge niveau={d.niveauRisque} />
              </li>
            );
          })}
        </ul>
      </Card>

      <AConstruire
        reference="§7.3 a"
        items={['Prochains rappels (5) avec case « Fait »', 'Activité récente (derniers faits saisis/signalés)', '(Optionnel) Graphique faits par semaine sur 8 semaines']}
      />
    </>
  );
}
