// Alerte de risque + actions ⭐ vue de démo — docs/frontend.md §7.3 f
import { RisqueBadge } from '../../../components/dossier/badges';
import { AConstruire, Button, Card } from '../../../components/ui';
import { actionsCatalogue } from '../../../data/actions';
import { getRecommandations, LIBELLE_CATEGORIE } from '../../../domain/recommandations';
import { useDossierCourant } from './DossierLayout';

export default function Actions() {
  const { dossier } = useDossierCourant();
  const recommandations = getRecommandations(dossier.role, dossier.niveauRisque, actionsCatalogue);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Niveau de préoccupation</h2>
          <RisqueBadge niveau={dossier.niveauRisque} />
        </div>
        <p className="mt-1 text-sm text-muted">Score indicatif : {dossier.scoreRisque} / 100 (aide à la décision, pas une décision)</p>
        {dossier.raisonsRisque.length > 0 && (
          <ul className="mt-3 list-inside list-disc text-sm">
            {dossier.raisonsRisque.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        )}
      </Card>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Actions recommandées</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {recommandations.map((a) => (
            <Card key={a.id}>
              <p className="text-xs font-medium uppercase tracking-wide text-muted">{LIBELLE_CATEGORIE[a.categorie]}</p>
              <p className="mt-1 font-medium">{a.libelle}</p>
              <p className="mt-1 text-sm text-slate-600">{a.description}</p>
              <Button variant="outline" className="mt-3">
                Ajouter au plan
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <AConstruire
        reference="§7.3 f"
        items={[
          'Jauge de score',
          'Modale « Lever / modifier l’alerte manuellement » (motif obligatoire)',
          '« Ajouter au plan » → ActionPlan (statut, responsable, échéance, partage famille)',
          'Liste du plan d’action (ActionItem)',
          'Clôture de la situation → modale anti-rechute J+15 / J+30 / J+90',
        ]}
      />
    </div>
  );
}
