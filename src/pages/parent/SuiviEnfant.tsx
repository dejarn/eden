// Suivi de mon enfant (vue partielle) ⭐ vue de démo — docs/frontend.md §7.4 b
// Règle : jamais de notes internes, de faits internes, de score ni d'autres élèves.
// Écran sensible : charte Paulo sobre, sans formes décoratives ni animation (design.md §1).
import { format, parseISO } from 'date-fns';
import { CalendarDays, CheckCircle2, Clock, MessageSquarePlus, MessagesSquare } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AConstruire, Badge, Card, EmptyState, PageHeader, Pastille, classesBouton } from '../../components/ui';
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
          <Link to={`/parent/enfant/${id}/signaler`} className={classesBouton('paulo', 'primary')}>
            <MessageSquarePlus size={20} aria-hidden /> Signaler un nouveau fait
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-4 flex items-center gap-3 font-titre text-lg font-semibold text-bleu">
            <Pastille icone={CalendarDays} ton="vert" /> Rendez-vous
          </h2>
          {rdvs.length === 0 ? (
            <p className="text-muted">Aucun rendez-vous prévu pour le moment.</p>
          ) : (
            <ul className="space-y-3">
              {rdvs.map((r) => (
                <li key={r.id} className="rounded-2xl bg-fond/60 px-4 py-3">
                  <span className="font-medium">{format(parseISO(r.date), 'dd/MM/yyyy HH:mm')}</span> · {r.participants.join(', ')}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="mb-4 flex items-center gap-3 font-titre text-lg font-semibold text-bleu">
            <Pastille icone={MessagesSquare} ton="vert" /> Faits partagés et signalements
          </h2>
          <ul className="space-y-3">
            {faits.map((f) => (
              <li key={f.id} className="rounded-2xl bg-fond/60 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium">{format(parseISO(f.date), 'dd/MM/yyyy')}</span>
                  {f.source === 'famille' && (
                    f.statut === 'valide' ? (
                      <Badge className="bg-jaune-light text-encre">
                        <CheckCircle2 size={14} aria-hidden /> Pris en compte
                      </Badge>
                    ) : (
                      <Badge className="bg-bleu-light text-bleu">
                        <Clock size={14} aria-hidden /> En attente de lecture
                      </Badge>
                    )
                  )}
                </div>
                <p className="mt-1">{f.description}</p>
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
