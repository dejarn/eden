// Suivi de mon enfant (vue partielle) ⭐ vue de démo — docs/frontend.md §7.4 b
// Règle : jamais de notes internes, de faits internes, de score ni d'autres élèves.
import { format, parseISO } from 'date-fns';
import { Link, useParams } from 'react-router-dom';
import { AConstruire, Badge, Card, EmptyState, PageHeader } from '../../components/ui';
import { libelleParent } from '../../domain/risque';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEleve, getFaitsVisiblesParent, getRdvVisiblesParent } from '../../store/selectors';

export default function SuiviEnfant() {
  const { id = '' } = useParams();
  const { state } = useDemo();
  const eleve = getEleve(state, id);
  const dossier = getDossierEnfant(state, id);

  if (!eleve) return <EmptyState message="Enfant introuvable." />;
  if (!dossier) return <EmptyState message="Aucun suivi en cours pour votre enfant." />;

  const faits = getFaitsVisiblesParent(state, dossier.id);
  const rdvs = getRdvVisiblesParent(state, dossier.id);

  return (
    <>
      <PageHeader
        titre={`Suivi de ${eleve.prenom}`}
        sousTitre={`${libelleParent(dossier.niveauRisque)} · Référente : Mme Martin`}
        actions={
          <Link to={`/parent/enfant/${id}/signaler`} className="rounded-xl bg-secondary px-4 py-2 font-medium text-white">
            Signaler un nouveau fait
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-semibold">Rendez-vous</h2>
          {rdvs.length === 0 ? (
            <p className="text-sm text-muted">Aucun rendez-vous prévu.</p>
          ) : (
            <ul className="space-y-2">
              {rdvs.map((r) => (
                <li key={r.id} className="text-sm">
                  <span className="font-medium">{format(parseISO(r.date), 'dd/MM/yyyy HH:mm')}</span> · {r.participants.join(', ')}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="mb-3 font-semibold">Faits partagés et signalements</h2>
          <ul className="space-y-3">
            {faits.map((f) => (
              <li key={f.id} className="text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{format(parseISO(f.date), 'dd/MM/yyyy')}</span>
                  {f.source === 'famille' && (
                    <Badge className="bg-secondary-light text-secondary">
                      {f.statut === 'valide' ? 'Pris en compte' : 'En attente de lecture'}
                    </Badge>
                  )}
                </div>
                <p>{f.description}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6">
        <AConstruire reference="§7.4 b" items={['Actions mises en place (lecture seule, statut)', 'Comptes rendus de RDV partagés', 'Rappels visibles par la famille']} />
      </div>
    </>
  );
}
