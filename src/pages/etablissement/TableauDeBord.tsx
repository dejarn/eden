// docs/frontend.md §7.3 a
import { format, isSameWeek, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { RisqueBadge } from '../../components/dossier/badges';
import { Card, CarteChiffre, PageHeader } from '../../components/ui';
import { LIBELLE_NATURE } from '../../domain/libelles';
import { useDemo } from '../../store/DemoStore';
import { getAlertes, getEleve, getFaitsAValider } from '../../store/selectors';

export default function TableauDeBord() {
  const { state } = useDemo();
  const alertes = getAlertes(state);
  const aValider = getFaitsAValider(state);

  const kpis = [
    { label: 'Situations en cours', valeur: state.situations.filter((s) => s.statut !== 'cloturee').length },
    { label: 'Alertes élevées', valeur: alertes.filter((d) => d.niveauRisque === 'eleve').length },
    { label: 'Faits à valider', valeur: aValider.length },
    { label: 'Rendez-vous de la semaine', valeur: state.rendezVous.filter((r) => isSameWeek(parseISO(r.date), new Date(), { weekStartsOn: 1 })).length },
  ];

  return (
    <>
      <PageHeader surtitre="Espace établissement" titre="Tableau de bord" sousTitre="Vue d’ensemble des situations de l’établissement" />

      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <CarteChiffre key={k.label} libelle={k.label} valeur={k.valeur} rang={i} />
        ))}
      </div>

      <Card className="mb-6">
        <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Alertes prioritaires</h2>
        <ul className="divide-y divide-ligne">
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

      <Card>
        <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Derniers faits à valider</h2>
        {aValider.length === 0 ? (
          <p className="text-sm text-muted">Aucun signalement en attente.</p>
        ) : (
          <ul className="divide-y divide-ligne">
            {aValider.map((f) => {
              const eleve = getEleve(state, f.dossierId);
              return (
                <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <div>
                    <Link to={`/etablissement/dossiers/${f.dossierId}/journal`} className="font-medium hover:text-primary">
                      {eleve?.prenom} {eleve?.nom} · {LIBELLE_NATURE[f.nature]}
                    </Link>
                    <p className="text-sm text-muted">Signalé par {f.auteurSaisie} le {format(parseISO(f.date), 'dd/MM/yyyy')}</p>
                  </div>
                  <span className="whitespace-nowrap rounded-full border-2 border-encre px-2.5 text-[12.5px] font-bold text-encre">À valider</span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </>
  );
}
