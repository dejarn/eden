// docs/frontend.md §7.1 — style : docs/design.md (mascotte §6 : mobile uniquement)
import { ArrowRight, HeartHandshake, School, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CARTE_CLIQUABLE, Card, Encart, Encart3018, Mascotte, Pastille, Surtitre, classesBouton } from '../../components/ui';

const FOCUS = 'focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark focus-visible:ring-offset-2';

export default function Accueil() {
  return (
    <div className="space-y-8 md:space-y-10">
      {/* Hero */}
      <section className="flex flex-col items-center gap-4 pt-2 text-center md:items-start md:pt-8 md:text-left">
        <Mascotte pose="accueil" taille={140} className="animate-apparition" />
        <Surtitre className="animate-apparition">Repère des parents · soutien des enfants</Surtitre>
        <h1 className="max-w-2xl animate-apparition font-titre text-[34px] font-bold leading-[1.1] text-encre md:text-[46px]">
          Repérer tôt, accompagner, suivre dans la durée.
        </h1>
        <p className="max-w-xl animate-apparition text-lg text-muted">
          Une plateforme commune aux établissements et aux familles pour prévenir et traiter les situations de harcèlement.
        </p>
      </section>

      {/* Choix du portail */}
      <section className="grid gap-4 md:grid-cols-2 md:gap-5">
        <Link to="/parent/connexion" className={`group rounded-2xl md:rounded-carte ${FOCUS}`}>
          <Card className={`h-full ${CARTE_CLIQUABLE.paulo}`}>
            <Pastille icone={HeartHandshake} ton="vert" taille="lg" />
            <h2 className="mt-4 font-titre text-xl font-bold text-encre md:text-2xl">Je suis parent</h2>
            <p className="mt-1 text-muted">Reconnaître les signaux, signaler un fait, suivre l’accompagnement de mon enfant.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-lien">
              Accéder à l’espace parents <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
            </span>
          </Card>
        </Link>
        <Link to="/etablissement/connexion" className={`group rounded-2xl md:rounded-carte ${FOCUS}`}>
          <Card className={`h-full ${CARTE_CLIQUABLE.paulo}`}>
            <Pastille icone={School} ton="bleu" taille="lg" />
            <h2 className="mt-4 font-titre text-xl font-bold text-encre md:text-2xl">Je fais partie d’un établissement</h2>
            <p className="mt-1 text-muted">Suivre les situations, documenter les faits, mettre en place les actions.</p>
            <span className="mt-4 inline-flex items-center gap-1 font-bold text-lien">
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
