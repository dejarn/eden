// docs/frontend.md §7.4 a — style : docs/design.md
import { ChevronRight, ClipboardList, LifeBuoy, MessageSquarePlus, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AConstruire, CARTE_CLIQUABLE, Card, Encart3018, Pastille, classesBouton } from '../../components/ui';
import { FormeSoleil, FormeSpirale } from '../../components/ui/Formes';
import { etablissements, parentConnecteId, parents } from '../../data/etablissements';
import { libelleParent } from '../../domain/risque';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEnfantsParent } from '../../store/selectors';

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-4 focus-visible:ring-offset-fond';

export default function AccueilParent() {
  const { state } = useDemo();
  const parent = parents.find((p) => p.id === parentConnecteId)!;
  const enfants = getEnfantsParent(state, parentConnecteId);

  return (
    <div className="space-y-8">
      {/* En-tête dynamique (formes décoratives autorisées ici, design.md §4) */}
      <section className="relative isolate rounded-[2.5rem] bg-surface/50 py-8 pl-6 pr-28 md:px-10">
        <FormeSoleil className="absolute right-2 top-1/2 -z-10 w-24 -translate-y-1/2 md:right-6 md:w-32" />
        <FormeSpirale className="absolute bottom-3 right-44 -z-10 hidden w-16 md:block" />
        <h1 className="animate-apparition font-titre text-3xl font-semibold text-bleu md:text-4xl">
          Bonjour {parent.civilite} {parent.nom}
        </h1>
        <p className="mt-2 animate-apparition text-lg text-muted">Nous sommes là pour vous accompagner.</p>
      </section>

      {/* Mes enfants */}
      <section>
        <h2 className="mb-4 font-titre text-xl font-semibold text-bleu">Mes enfants</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {enfants.map((e) => {
            const d = getDossierEnfant(state, e.id);
            const etab = etablissements.find((x) => x.id === e.etablissementId);
            return (
              <Link key={e.id} to={`/parent/enfant/${e.id}`} className={`group block animate-apparition rounded-3xl ${FOCUS}`}>
                <Card className={`flex items-center gap-4 ${CARTE_CLIQUABLE.paulo}`}>
                  <Pastille icone={User} ton="vert" taille="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-titre text-xl font-semibold text-bleu">{e.prenom}</p>
                    <p className="text-muted">
                      {e.classe}
                      {etab && ` · ${etab.nom}`}
                    </p>
                    {d && <p className="mt-1 font-medium text-encre">{libelleParent(d.niveauRisque)}</p>}
                  </div>
                  <ChevronRight className="shrink-0 text-bleu transition group-hover:translate-x-1" aria-hidden />
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Raccourcis */}
      <section className="flex flex-wrap gap-3">
        <Link to={`/parent/enfant/${enfants[0]?.id}/signaler`} className={classesBouton('paulo', 'primary')}>
          <MessageSquarePlus size={20} aria-hidden /> Signaler un fait
        </Link>
        <Link to="/parent/quiz" className={classesBouton('paulo', 'secondary')}>
          <ClipboardList size={20} aria-hidden /> Faire le point avec le quiz
        </Link>
        <Link to="/parent/ressources" className={classesBouton('paulo', 'secondary')}>
          <LifeBuoy size={20} aria-hidden /> Je m’inquiète : que faire ?
        </Link>
      </section>

      <AConstruire reference="§7.4 a" items={['Prochain RDV', 'Rappels visibles par la famille']} />

      <Encart3018 />
    </div>
  );
}
