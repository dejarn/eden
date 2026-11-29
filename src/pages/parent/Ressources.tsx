// Ressources et contacts du portail parents — docs/frontend.md §7.4 h et i
import { ArrowRight, ClipboardList, HeartHandshake, MessageCircleQuestion, MessagesSquare, Search, Siren } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Accordeon, FOCUS, TitreSection } from '../../components/parent';
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { CARTE_CLIQUABLE, Card, Encart, Encart3018, PageHeader, Pastille, classesBouton } from '../../components/ui';
import { faqSignaux } from '../../data/faq';

/** Accueil de la rubrique (§7.4 h). */
export function RessourcesParent() {
  const rubriques = [
    { to: '/parent/ressources/signaux', icone: Search, titre: 'Connaître les signaux', texte: 'Les signes à observer, les questions fréquentes et une auto-évaluation pour faire le point.' },
    { to: '/parent/ressources/reagir', icone: HeartHandshake, titre: 'Comment réagir', texte: 'Que faire si vous vous inquiétez, et comment en parler avec votre enfant.' },
  ];
  return (
    <>
      <PageHeader surtitre="Ressources" mascotte="lecture" titre="Ressources" sousTitre="Pour comprendre, repérer et savoir comment agir." />
      <div className="grid gap-6 md:grid-cols-2">
        {rubriques.map((r) => (
          <Link key={r.to} to={r.to} className={`group rounded-2xl md:rounded-carte ${FOCUS}`}>
            <Card className={`h-full ${CARTE_CLIQUABLE.paulo}`}>
              <Pastille icone={r.icone} ton="vert" taille="lg" />
              <h2 className="mt-4 font-titre text-xl font-bold text-bleu">{r.titre}</h2>
              <p className="mt-1 text-muted">{r.texte}</p>
              <span className="mt-4 inline-flex items-center gap-1 font-bold text-bleu">
                Lire <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}

/** Connaître les signaux : checklist, FAQ, puis « Faire le point » (§7.4 h). */
export function SignauxParent() {
  return (
    <div className="space-y-10">
      <PageHeader surtitre="Ressources" mascotte="recherche" titre="Connaître les signaux" sousTitre="Ces signes ne prouvent rien à eux seuls, mais plusieurs signes réunis doivent alerter." />
      <Checklist />

      <section>
        <TitreSection icone={MessageCircleQuestion}>Questions fréquentes</TitreSection>
        <div className="space-y-3">
          {faqSignaux.map((q) => (
            <Accordeon key={q.id} titre={q.question}>
              {q.reponse}
            </Accordeon>
          ))}
        </div>
      </section>

      <Encart icone={ClipboardList} titre="Vous reconnaissez plusieurs de ces signes ?">
        <p>Faites le point en quelques questions sur ce que vous observez chez votre enfant, pour y voir plus clair et savoir quoi faire ensuite.</p>
        <Link to="/parent/ressources/faire-le-point" className={`mt-4 ${classesBouton('paulo', 'primary')}`}>
          Faire le point
        </Link>
      </Encart>
    </div>
  );
}

/** Faire le point : quiz en variante parent (§7.4 h, §7.5). */
export function FaireLePoint() {
  return (
    <>
      <PageHeader surtitre="Ressources" mascotte="idee" titre="Faire le point" sousTitre="Une aide au repérage, pas un diagnostic." />
      <Quiz repondant="parent" />
    </>
  );
}

/** Comment réagir (§7.4 h). */
export function ReagirParent() {
  const etapes = [
    ['Écoutez sans juger', 'Remerciez votre enfant de vous en parler. Croyez-le, et dites-lui qu’il n’y est pour rien.'],
    ['Notez ce qui se passe', 'Dates, lieux, personnes, captures d’écran des messages : ces éléments aideront l’établissement.'],
    ['Contactez l’établissement', 'Le référent harcèlement ou le CPE peut agir et coordonner l’équipe. Vous pouvez aussi signaler un fait depuis Paulo.'],
    ['Ne confrontez pas l’autre famille', 'Une confrontation directe risque d’aggraver la situation pour votre enfant. Laissez l’établissement intervenir.'],
    ['Faites-vous aider', 'Le 3018 conseille les familles gratuitement. Un psychologue peut aussi accompagner votre enfant.'],
  ];
  const conseils = [
    'Choisissez un moment calme, sans écran : en voiture, en marchant, au coucher.',
    'Partez de ce que vous observez : « Je te trouve fatigué le matin, ça va à l’école ? »',
    'Posez des questions ouvertes et laissez des silences.',
    'Évitez de minimiser (« ce n’est rien ») ou de vous emporter devant lui.',
    'Décidez ensemble de la suite, et tenez-le informé de ce que vous faites.',
  ];
  return (
    <div className="space-y-10">
      <PageHeader surtitre="Ressources" mascotte="encouragement" titre="Comment réagir" sousTitre="Vous vous inquiétez pour votre enfant ? Voici par où commencer." />

      <section>
        <TitreSection icone={HeartHandshake}>Je m’inquiète : que faire ?</TitreSection>
        <ol className="space-y-3">
          {etapes.map(([titre, texte], i) => (
            <li key={titre}>
              <Card className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky font-titre text-lg font-bold text-encre">{i + 1}</span>
                <div>
                  <p className="font-titre text-lg font-bold text-bleu">{titre}</p>
                  <p className="mt-1">{texte}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <TitreSection icone={MessagesSquare}>Comment en parler avec son enfant</TitreSection>
        <Card>
          <ul className="list-inside list-disc space-y-2 marker:text-bleu">
            {conseils.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Card>
      </section>

      <Encart icone={Siren} titre="En cas de danger immédiat">
        <p>Si votre enfant est en danger ou parle de se faire du mal, appelez le 17 (police) ou le 15 (SAMU), ou le 119 (enfance en danger).</p>
      </Encart>

      <Encart3018 />
    </div>
  );
}

/** Contacts utiles : numéros et associations (§7.4 i). */
export function ContactsParent() {
  return (
    <>
      <PageHeader surtitre="Contacts" mascotte="ecoute" titre="Contacts utiles" sousTitre="Des numéros et des associations à joindre facilement." />
      <Annuaire portail="parent" types={['national', 'association', 'numerique']} />
    </>
  );
}
