// docs/frontend.md §7.1 — style : docs/design.md (mascotte §6, formes §4)
import { ArrowRight, HeartHandshake, School, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import paulo from '../../assets/paulo.png';
import { FormeCercle, FormeSoleil, FormeSpirale } from '../../components/ui/Formes';
import { CARTE_CLIQUABLE, Card, Encart, Encart3018, Pastille, classesBouton } from '../../components/ui';

const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-4 focus-visible:ring-offset-fond';

export default function Accueil() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-[2.5rem] px-4 py-10 md:px-10 md:py-14">
        <FormeCercle className="absolute -left-10 -top-6 -z-10 w-40 opacity-90 md:w-56" />
        <FormeSpirale className="absolute -right-6 top-4 -z-10 w-28 md:w-40" />
        <FormeSoleil className="absolute -bottom-6 -left-6 -z-10 w-24 md:-bottom-16 md:-right-10 md:left-auto md:w-36" />

        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12">
          <img
            src={paulo}
            alt="Paulo, la mascotte capybara, fait le signe de la paix"
            className="w-32 animate-apparition drop-shadow-md md:w-44"
          />
          <div className="text-center md:text-left">
            <p className="animate-apparition font-titre text-6xl font-bold tracking-wide text-encre md:text-7xl">PAULO</p>
            <p className="mt-1 animate-apparition text-lg font-medium text-encre">repère des parents. soutien des enfants.</p>
            <h1 className="mt-6 max-w-xl animate-apparition font-titre text-2xl font-semibold text-bleu md:text-3xl">
              Repérer tôt, accompagner, suivre dans la durée.
            </h1>
            <p className="mt-2 max-w-xl animate-apparition text-lg text-muted">
              Une plateforme commune aux établissements et aux familles pour prévenir et traiter les situations de harcèlement.
            </p>
          </div>
        </div>
      </section>

      {/* Choix du portail */}
      <section className="grid gap-6 md:grid-cols-2">
        <Link to="/parent/connexion" className={`group rounded-3xl ${FOCUS}`}>
          <Card className={`h-full ${CARTE_CLIQUABLE.paulo}`}>
            <Pastille icone={HeartHandshake} ton="vert" taille="lg" />
            <h2 className="mt-4 font-titre text-xl font-semibold text-bleu">Je suis parent</h2>
            <p className="mt-1 text-muted">Reconnaître les signaux, signaler un fait, suivre l’accompagnement de mon enfant.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-semibold text-bleu">
              Accéder à l’espace parents <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
            </span>
          </Card>
        </Link>
        <Link to="/etablissement/connexion" className={`group rounded-3xl ${FOCUS}`}>
          <Card className={`h-full ${CARTE_CLIQUABLE.paulo}`}>
            <Pastille icone={School} ton="bleu" taille="lg" />
            <h2 className="mt-4 font-titre text-xl font-semibold text-bleu">Je fais partie d’un établissement</h2>
            <p className="mt-1 text-muted">Suivre les situations, documenter les faits, mettre en place les actions.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-semibold text-bleu">
              Accéder à l’espace établissement <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
            </span>
          </Card>
        </Link>
      </section>

      {/* Reconnaître les signaux */}
      <section>
        <Encart icone={Search} titre="Reconnaître les signaux">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p>Une checklist simple pour savoir quoi observer chez votre enfant.</p>
            <Link to="/ressources/signaux" className={classesBouton('paulo', 'primary')}>
              Voir la checklist
            </Link>
          </div>
        </Encart>
      </section>

      <Encart3018 />
    </div>
  );
}
