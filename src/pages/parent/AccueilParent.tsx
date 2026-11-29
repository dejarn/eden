// Tableau de bord parent — docs/frontend.md §7.4 a, style : docs/design.md
import { CalendarDays, CheckCircle2, History, Lightbulb, MessageSquare, MessageSquarePlus, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CarteEnfant, CarteRdv, TitreSection, dateCourte } from '../../components/parent';
import { Card, Encart3018, EmptyState, Mascotte, Surtitre, classesBouton } from '../../components/ui';
import { parentConnecteId, parents } from '../../data/etablissements';
import { useDemo } from '../../store/DemoStore';
import { getEleve, getEnfantsParent, getEvenementsRecentsParent, getProchainRdvParent, type EvenementParent } from '../../store/selectors';

const ICONE_EVENEMENT: Record<EvenementParent['type'], typeof CalendarDays> = {
  fait: MessageSquare,
  signalement: MessageSquarePlus,
  rdv: CalendarDays,
  action: CheckCircle2,
  recommandation: Lightbulb,
  confiance: Sparkles,
};

export default function AccueilParent() {
  const { state } = useDemo();
  const parent = parents.find((p) => p.id === parentConnecteId)!;
  const enfants = getEnfantsParent(state, parentConnecteId);
  const prochainRdv = getProchainRdvParent(state, parentConnecteId);
  const evenements = getEvenementsRecentsParent(state, parentConnecteId);

  return (
    <div className="space-y-8 md:space-y-10">
      {/* En-tête : mascotte à droite sur mobile seulement (design.md §6) */}
      <section className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <Surtitre className="mb-1.5">Espace parents</Surtitre>
          <h1 className="animate-apparition font-titre text-[28px] font-bold leading-[1.15] text-encre md:text-[34px]">
            Bonjour {parent.civilite} {parent.nom}
          </h1>
          <p className="mt-1 animate-apparition text-muted md:text-lg">Nous sommes là pour vous accompagner.</p>
          <Link to="/parent/signaler" className={`mt-5 animate-apparition ${classesBouton('paulo', 'primary')}`}>
            <MessageSquarePlus size={20} aria-hidden /> Signaler un fait
          </Link>
        </div>
        <Mascotte pose="bienveillance" />
      </section>

      <section>
        <TitreSection icone={Users}>Mes enfants</TitreSection>
        <div className="grid gap-4 sm:grid-cols-2">
          {enfants.map((e) => (
            <div key={e.id} className="animate-apparition">
              <CarteEnfant eleve={e} />
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <TitreSection
            icone={CalendarDays}
            action={
              <Link to="/parent/rendez-vous" className={`rounded-full px-3 py-1 font-medium text-bleu hover:bg-pale ${'focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu'}`}>
                Tous mes rendez-vous
              </Link>
            }
          >
            Prochain rendez-vous
          </TitreSection>
          {prochainRdv ? <CarteRdv rdv={prochainRdv} /> : <EmptyState message="Aucun rendez-vous prévu pour le moment." />}
        </section>

        <section>
          <TitreSection icone={History}>Éléments récents</TitreSection>
          {evenements.length === 0 ? (
            <EmptyState message="Rien de nouveau pour le moment." />
          ) : (
            <Card className="p-2">
              <ul className="divide-y divide-fond">
                {evenements.map((ev) => {
                  const Icone = ICONE_EVENEMENT[ev.type];
                  return (
                    <li key={ev.id}>
                      <Link
                        to={
                          ev.type === 'recommandation'
                            ? '/parent/rendez-vous/prendre'
                            : ev.type === 'confiance'
                              ? `/parent/confiance?enfant=${ev.eleveId}`
                              : `/parent/enfants/${ev.eleveId}`
                        }
                        className="flex items-center gap-3 rounded-2xl px-4 py-3 hover:bg-fond/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu"
                      >
                        <Icone size={20} className="shrink-0 text-bleu" aria-hidden />
                        <span className="min-w-0 flex-1">
                          <span className="block font-medium">{ev.texte}</span>
                          <span className="text-sm text-muted">
                            {getEleve(state, ev.eleveId)?.prenom} · {dateCourte(ev.date)}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </section>
      </div>

      <Encart3018 />
    </div>
  );
}
