// Parcours « Reprendre confiance » du portail parents — docs/frontend.md §7.4 j
// Le catalogue est fixe ; les progressions et les recommandations sont dans le store.
import type { ModuleConfiance, ProgressionModule, RecommandationModule } from '../domain/types';
import { ilYA } from './dates';

export const LIBELLE_PUBLIC: Record<ModuleConfiance['public'], string> = {
  ensemble: 'À faire ensemble',
  enfant: 'Pour votre enfant',
  parent: 'Pour vous',
};

export const LIBELLE_FORMAT: Record<ModuleConfiance['etapes'][number]['format'], string> = {
  lire: 'À lire ensemble',
  exercice: 'Exercice',
  defi: 'Défi de la semaine',
};

export const modulesConfiance: ModuleConfiance[] = [
  {
    id: 'emotions',
    titre: 'Mettre des mots sur ce que je ressens',
    theme: 'emotions',
    public: 'ensemble',
    resume: 'Reconnaître ses émotions et oser les dire, sans se sentir jugé.',
    etapes: [
      {
        id: 'emotions-1',
        titre: 'Toutes les émotions ont le droit d’exister',
        format: 'lire',
        dureeMin: 3,
        texte: [
          'La peur, la colère, la honte ou la tristesse ne sont pas des faiblesses : ce sont des signaux qui disent que quelque chose ne va pas.',
          'Lisez ce passage avec votre enfant, puis demandez-lui s’il reconnaît certaines de ces émotions.',
        ],
      },
      {
        id: 'emotions-2',
        titre: 'La météo du jour',
        format: 'exercice',
        dureeMin: 5,
        texte: ['Proposez à votre enfant de choisir la ou les « météos » qui ressemblent à sa journée. Il n’y a pas de bonne réponse.'],
        choix: { consigne: 'Aujourd’hui, je me sens plutôt…', options: ['Grand soleil', 'Quelques nuages', 'Brouillard', 'Orage', 'Pluie fine', 'Arc-en-ciel'] },
      },
      {
        id: 'emotions-3',
        titre: 'Un mot par soir',
        format: 'defi',
        dureeMin: 2,
        texte: ['Pendant une semaine, chaque soir, chacun dit un mot sur sa journée. Le parent commence, pour montrer l’exemple.'],
        points: ['Pas de question en rafale : un mot suffit.', 'On ne commente pas, on écoute.', 'Le week-end, on regarde ensemble les mots de la semaine.'],
      },
    ],
  },
  {
    id: 'affirmation',
    titre: 'Dire non et m’affirmer',
    theme: 'affirmation',
    public: 'ensemble',
    resume: 'Trouver les mots et la posture pour se faire respecter, calmement.',
    etapes: [
      {
        id: 'affirmation-1',
        titre: 'Ce n’est pas de ta faute',
        format: 'lire',
        dureeMin: 3,
        texte: [
          'Personne ne mérite d’être mis à l’écart ou moqué. Ce qui arrive ne dit rien de ce que vaut votre enfant.',
          'Prenez le temps de le lui dire avec vos mots, même s’il ne répond pas tout de suite.',
        ],
      },
      {
        id: 'affirmation-2',
        titre: 'Les phrases bouclier',
        format: 'exercice',
        dureeMin: 5,
        texte: ['Des phrases courtes, dites d’une voix posée, aident à garder la tête haute. Laissez votre enfant choisir celles qui lui ressemblent.'],
        choix: { consigne: 'Les phrases que je veux garder', options: ['« Stop, ça ne me fait pas rire. »', '« Je n’ai pas envie d’en parler. »', '« Tu as le droit de penser ça. »', '« Laisse-moi tranquille. »', '« Je vais en parler à un adulte. »'] },
      },
      {
        id: 'affirmation-3',
        titre: 'On s’entraîne à deux',
        format: 'exercice',
        dureeMin: 10,
        texte: ['Jouez une petite scène : le parent joue un camarade qui fait une remarque, l’enfant répond avec sa phrase bouclier. Puis on inverse les rôles.'],
        points: ['Se tenir droit et regarder la personne.', 'Parler lentement, sans crier.', 'Partir ensuite vers un adulte ou un ami.'],
      },
      {
        id: 'affirmation-4',
        titre: 'Mon adulte relais',
        format: 'defi',
        dureeMin: 3,
        texte: ['Cette semaine, votre enfant repère au collège un adulte à qui il peut parler (CPE, professeur, infirmière…) et vous dit qui il a choisi.'],
      },
    ],
  },
  {
    id: 'groupe',
    titre: 'Retrouver ma place dans le groupe',
    theme: 'liens',
    public: 'enfant',
    resume: 'Recréer des liens à son rythme, en dehors comme au sein de la classe.',
    etapes: [
      {
        id: 'groupe-1',
        titre: 'Les personnes sur qui je compte',
        format: 'exercice',
        dureeMin: 5,
        texte: ['Écris ou dessine les personnes avec qui tu te sens bien : famille, amis, voisins, club. Tu en as souvent plus que tu ne le penses.'],
      },
      {
        id: 'groupe-2',
        titre: 'Une activité qui me ressemble',
        format: 'lire',
        dureeMin: 3,
        texte: ['Un club, un sport ou un atelier permet de rencontrer d’autres jeunes qui partagent tes goûts, loin de la classe.'],
        choix: { consigne: 'Ce qui me tente', options: ['Sport', 'Musique', 'Théâtre', 'Dessin', 'Jeux de société', 'Nature'] },
      },
      {
        id: 'groupe-3',
        titre: 'Un petit pas',
        format: 'defi',
        dureeMin: 2,
        texte: ['Cette semaine, propose une activité courte à une personne de ta liste : un goûter, une balade, une partie de jeu.'],
      },
    ],
  },
  {
    id: 'en-ligne',
    titre: 'Être bien en ligne',
    theme: 'numerique',
    public: 'ensemble',
    resume: 'Garder le contrôle de ses réseaux et savoir quoi faire face à un message blessant.',
    etapes: [
      {
        id: 'en-ligne-1',
        titre: 'Bloquer, signaler, garder une trace',
        format: 'lire',
        dureeMin: 4,
        texte: ['Face à un message blessant, on ne répond pas. On fait une capture d’écran, on bloque la personne, on signale le compte et on en parle à un adulte.'],
      },
      {
        id: 'en-ligne-2',
        titre: 'On règle les paramètres ensemble',
        format: 'exercice',
        dureeMin: 10,
        texte: ['Asseyez-vous côte à côte et parcourez les réglages de confidentialité de ses applications.'],
        points: ['Compte en mode privé.', 'Qui peut m’ajouter à un groupe ?', 'Qui peut voir mes photos et ma localisation ?'],
      },
      {
        id: 'en-ligne-3',
        titre: 'Une soirée sans écran',
        format: 'defi',
        dureeMin: 2,
        texte: ['Choisissez ensemble une soirée par semaine où toute la famille pose les téléphones, pour se retrouver autrement.'],
      },
    ],
  },
  {
    id: 'reussites',
    titre: 'Mon carnet de réussites',
    theme: 'reussites',
    public: 'enfant',
    resume: 'Remarquer chaque jour ce qui va bien pour reprendre confiance en soi.',
    etapes: [
      {
        id: 'reussites-1',
        titre: 'Ce que j’aime chez moi',
        format: 'exercice',
        dureeMin: 5,
        texte: ['Choisis trois qualités qui te décrivent. Tu peux demander à un proche de t’aider.'],
        choix: { consigne: 'Mes qualités', options: ['Drôle', 'Curieux ou curieuse', 'Généreux ou généreuse', 'Courageux ou courageuse', 'Créatif ou créative', 'À l’écoute'] },
      },
      {
        id: 'reussites-2',
        titre: 'Trois petites victoires',
        format: 'defi',
        dureeMin: 3,
        texte: ['Chaque soir, note trois choses réussies dans ta journée, même toutes petites : un exercice compris, un fou rire, un trajet tranquille.'],
      },
    ],
  },
  {
    id: 'soutenir',
    titre: 'Soutenir sans surprotéger',
    theme: 'parent',
    public: 'parent',
    resume: 'Trouver le bon équilibre entre présence rassurante et autonomie de votre enfant.',
    etapes: [
      {
        id: 'soutenir-1',
        titre: 'Prendre soin de soi aussi',
        format: 'lire',
        dureeMin: 3,
        texte: ['Colère, culpabilité, inquiétude : ce que vous ressentez est normal. En parler à un proche ou au 3018 vous aide à rester disponible pour votre enfant.'],
      },
      {
        id: 'soutenir-2',
        titre: 'Laisser des choix à son enfant',
        format: 'lire',
        dureeMin: 4,
        texte: ['Associez votre enfant aux décisions qui le concernent : à qui en parler, quand, comment. Se sentir acteur l’aide à reprendre confiance.'],
        points: ['Demandez-lui son avis avant d’agir.', 'Expliquez ce que vous faites et pourquoi.', 'Valorisez chacune de ses initiatives.'],
      },
      {
        id: 'soutenir-3',
        titre: 'Un moment rien qu’à vous',
        format: 'defi',
        dureeMin: 2,
        texte: ['Cette semaine, partagez une activité avec votre enfant sans parler de l’école : cuisiner, jouer, sortir.'],
      },
    ],
  },
];

export const getModuleConfiance = (id: string) => modulesConfiance.find((m) => m.id === id);

/** Léa a commencé un parcours ; le collège lui en recommande un autre — docs/frontend.md §8. */
export const creerProgressions = (): ProgressionModule[] => [
  { id: 'prog1', eleveId: 'lea', moduleId: 'emotions', etapesFaites: ['emotions-1', 'emotions-2'], dateMaj: ilYA(2, 19) },
];

export const creerRecommandationsModules = (): RecommandationModule[] => [
  {
    id: 'recomod1',
    dossierId: 'lea',
    moduleId: 'affirmation',
    date: ilYA(1, 16),
    par: 'Mme Martin (CPE)',
    message: 'Ce parcours peut aider Léa à se sentir plus forte face aux remarques. Vous pouvez le faire ensemble, à votre rythme.',
  },
];
