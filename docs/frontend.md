# Conception frontend — Maquette de démonstration

> Objectif : une maquette **cliquable et crédible**, sans back-end. Toutes les données sont fictives et chargées depuis des fichiers locaux.
> Voir [vision.md](vision.md) pour le contexte produit et le scénario de démonstration.

---

## 1. Stack technique

| Élément | Choix | Remarque |
|---|---|---|
| Build | **Vite** | Démarrage instantané, `npm run dev` |
| UI | **React 18** + **TypeScript** | Les types servent aussi de modèle de données (section 4) |
| Style | **Tailwind CSS** | Les design tokens sont définis dans `tailwind.config.js`, d'après [design.md](design.md) |
| Routing | **React Router v6** | Un sous-arbre de routes par portail |
| Icônes | **lucide-react** | |
| Graphiques | **Recharts** (optionnel) | Évolution du score de risque, faits par semaine |
| État | React Context + `useReducer` | Un store « démo » en mémoire, persisté dans `localStorage` |
| Dates | `date-fns` (locale `fr`) | |

**Pas de back-end** : l'authentification est simulée, les données sont mockées et les actions modifient seulement le store local. Un bouton « Réinitialiser la démo » remet les données de départ.

## 2. Architecture du projet

```
src/
├── main.tsx
├── App.tsx                    # Routes racine
├── data/                      # Données fictives (seed)
│   ├── etablissements.ts
│   ├── eleves.ts
│   ├── situations.ts
│   ├── faits.ts
│   ├── rendezvous.ts
│   ├── rappels.ts
│   ├── actions.ts             # Catalogue d'actions + actions affectées
│   ├── partenaires.ts
│   ├── rendezvousPro.ts       # RDV pris par les familles + recommandations
│   ├── faq.ts                 # FAQ « Connaître les signaux »
│   ├── quiz.ts                # Questions (domaine, poids, seuil d'alerte), étapes, options de contexte
│   ├── quizReponses.ts        # Questionnaires de démo (scorés par analyserQuiz)
│   └── checklist.ts           # Signaux par domaine, repères de lecture, lien vers les questions
├── store/
│   ├── DemoStore.tsx          # Context + reducer + persistance localStorage
│   └── selectors.ts           # Filtrage par portail/visibilité
├── domain/
│   ├── types.ts               # Modèle de données (section 4)
│   ├── risque.ts              # Calcul du score de risque (section 5)
│   ├── reperage.ts            # Analyse d'un questionnaire : score, profil par domaine, alertes (5.4)
│   └── recommandations.ts     # Actions suggérées selon rôle + niveau
├── components/
│   ├── ui/                    # Button, Card, Badge, Tabs, Modal, Drawer, Stepper, EmptyState…
│   ├── layout/                # PortalLayout, Sidebar, Topbar, MobileNav
│   ├── dossier/               # FaitCard, Timeline, RisqueBadge, ActionItem, RdvCard…
│   └── shared/                # Checklist, Quiz, AnnuaireList
├── assets/                    # Logos SVG et mascotte/ (15 poses WebP)
├── pages/
│   ├── public/                # Accueil, Login établissement, Login parent
│   ├── etablissement/         # Pages du portail établissement
│   └── parent/                # Pages du portail parents
└── styles/
    └── print.css
```

**Règle** : les composants de `shared/` (quiz, checklist, annuaire) sont **réutilisés dans les deux portails**. Seuls le layout et les données filtrées changent.

## 3. Design system

La charte graphique (couleurs, typographie, formes, pictogrammes, mascotte, styles des composants) est décrite dans **[design.md](design.md), qui fait foi**. Elle s'applique à toute l'application : style « dashboard » sur desktop, style « app » sur mobile (bascule à 900 px). Les deux portails partagent la même coquille (`AppShell`).

### 3.1 Composants clés

| Composant | Description |
|---|---|
| `RisqueBadge` | Pastille du niveau de risque : couleur + libellé (« Préoccupation élevée ») + icône. La couleur n'est jamais le seul indicateur (couleurs : design.md §2.4) |
| `RoleBadge` | « Élève ciblé », « Auteur présumé », « Témoin », avec une couleur neutre pour chacun |
| `VisibiliteTag` | 🔒 « Interne » ou 👁 « Partagé avec la famille » |
| `FaitCard` | Un fait du journal : date, nature, gravité, source, extrait, visibilité, pièces jointes |
| `Timeline` | Liste chronologique verticale des faits, rendez-vous et actions, avec des filtres |
| `ActionItem` | Une action du plan : statut (à faire, en cours, faite), responsable, échéance, case à cocher |
| `AlerteBanner` | Bandeau d'alerte : niveau, raisons (liste à puces), CTA « Voir les actions recommandées » |
| `Stepper` | Progression du quiz |
| `EmptyState` | État vide illustré, avec un message bienveillant |

## 4. Modèle de données (mock)

```ts
type Role = 'cible' | 'auteur_presume' | 'temoin';
type NiveauRisque = 'faible' | 'modere' | 'eleve';
type Visibilite = 'interne' | 'partage';
type NatureFait = 'verbal' | 'physique' | 'cyber' | 'exclusion' | 'materiel' | 'autre';
type SourceFait = 'personnel' | 'famille' | 'eleve' | 'temoin';

interface Etablissement { id; nom; type: 'college' | 'lycee' | 'ecole'; ville; academie }

interface Eleve {
  id; etablissementId; prenom; nom; classe; dateNaissance;
  parentIds: string[];
}

interface Situation {            // relie plusieurs dossiers
  id; etablissementId; titre; dateOuverture;
  statut: 'ouverte' | 'en_suivi' | 'cloturee';
  dossierIds: string[];
}

interface Dossier {               // un élève dans une situation
  id; eleveId; situationId; role: Role;
  niveauRisque: NiveauRisque; scoreRisque: number;   // 0–100
  alerteManuelle?: { par: string; date: string; motif: string };
  referentId: string;
}

interface Fait {
  id; dossierId; date; lieu; nature: NatureFait;
  gravite: 1 | 2 | 3;               // 1 = mineur, 3 = grave
  description; source: SourceFait; temoins?: string[];
  piecesJointes?: { nom; type }[];
  visibilite: Visibilite;
  statut: 'valide' | 'a_valider';   // un fait signalé par la famille est « à valider »
  auteurSaisie: string;
}

interface NoteInterne { id; dossierId; date; auteur; texte }   // jamais visible côté parent

interface RendezVous {             // fixé par l'établissement
  id; dossierId; date; type: 'famille' | 'eleve' | 'equipe' | 'partenaire';
  participants: string[]; pointsAAborder: string[]; compteRendu?: string;
  partageFamille: boolean;
  annule?: boolean;
}

interface RdvProfessionnel {       // pris par la famille auprès d'un partenaire (§7.4 g)
  id; parentId; eleveId; partenaireId;
  date;                             // créneau choisi
  motif; note?;
  statut: 'confirme' | 'annule';    // « passé » se déduit de la date
}

interface Recommandation {         // l'établissement oriente la famille vers un partenaire
  id; dossierId; partenaireId; date; par: string; message?: string;
}

interface QuestionFaq { id; question; reponse; categorie }

interface Rappel {
  id; dossierId; date; titre;
  type: 'rdv' | 'controle_rechute' | 'relance_famille' | 'relance_partenaire';
  fait: boolean; visibleFamille: boolean;
}

interface ActionPlan {
  id; dossierId; catalogueId; libelle;
  statut: 'suggeree' | 'a_faire' | 'en_cours' | 'faite';
  responsable; echeance; partageFamille: boolean;
}

interface ActionCatalogue {       // référentiel d'actions
  id; libelle; description;
  roles: Role[]; niveauMin: NiveauRisque;
  categorie: 'securite' | 'entretien' | 'mpp' | 'famille' | 'classe' | 'partenaire' | 'rechute';
}

interface Partenaire {
  id; nom; type: 'psychologue' | 'avocat' | 'association' | 'mediateur' | 'numerique' | 'medical' | 'national';
  description; zone; telephone; email; site?; gratuit: boolean;
  adresse?: string;
  rdvEnLigne: boolean;              // true → réservable dans « Prendre rendez-vous »
}
// Créneaux : pas de données stockées. creneauxDisponibles(partenaireId, jour) les génère
// de façon déterministe (même partenaire + même jour → mêmes créneaux), moins ceux déjà réservés.

type DomaineSignes = 'physique' | 'scolaire' | 'emotionnel' | 'social' | 'numerique';  // commun à la checklist et au quiz

interface QuizQuestion {
  id; domaine: DomaineSignes; theme; parent; personnel;   // deux formulations
  poids: 1 | 2 | 3;                 // signe d'appel, signe net, signe fort
  seuilAlerte?: number;             // réponse ≥ seuil → signal d'alerte
}

interface QuizReponse {
  id; eleveId; repondant: 'parent' | 'personnel'; date;
  reponses: Record<string, number>;  // 0–3 par question
  contexte: { duree: 'recent' | 'semaines' | 'mois' | 'inconnu';
              changement: 'nouveau' | 'habituel' | 'inconnu';
              lieux: ('etablissement' | 'trajets' | 'en_ligne' | 'activites')[] };
  score: number; niveau: NiveauRisque;   // calculés par analyserQuiz (5.4)
}

interface SignalChecklist {
  id; categorie: DomaineSignes; cote: 'cible' | 'auteur'; libelle; exemple?;
  questionId?: string;              // question qui évalue ce signe
  urgent?: boolean;                 // « agir sans attendre »
}
```

### 4.1 Filtrage côté parent (`selectors.ts`)
Le portail parent ne reçoit **que** ce qui suit :
- les faits avec `visibilite === 'partage'`, et les faits saisis par la famille, quel que soit leur statut ;
- les rendez-vous avec `partageFamille`, les rappels avec `visibleFamille` et les actions avec `partageFamille` ;
- les `RdvProfessionnel` et les `Recommandation` qui concernent **ses propres enfants** ;
- **aucune** `NoteInterne`, **aucun** score chiffré (seulement un libellé adouci, voir 5.3), **aucune** information sur les autres dossiers de la situation.

## 5. Score de risque (logique simulée)

Le calcul est fait dans `domain/risque.ts`. Il est volontairement simple et **toujours expliqué** à l'écran.

```
score = min(100, scoreQuiz * 0.4 + scoreJournal * 0.6)

scoreQuiz =
    max(score du dernier questionnaire de la famille, score du dernier de l'équipe)   // 60 derniers jours
  + 10 si les deux existent et qu'aucun n'est « faible » (signes concordants)
    (l'un « élevé », l'autre « faible » → raison « regards différents, à croiser en entretien », sans effet sur le score)

scoreJournal =
    Σ (gravité × 10) pour les faits validés des 30 derniers jours
  + 15 si au moins 3 faits sur 15 jours
  + 10 si au moins un fait « cyber »
  + 20 si au moins un fait de gravité 3

niveau : 0–34 → faible · 35–64 → modéré · ≥ 65 → élevé
alerte manuelle → niveau forcé à « élevé » (au minimum), avec le motif affiché
signal d'alerte dans un questionnaire retenu → niveau forcé à « élevé », raison en tête
```

### 5.1 Raisons affichées (exemple)
> **Préoccupation élevée** : le questionnaire rempli par la famille le 18/11 indique une préoccupation élevée · 3 faits en 10 jours · 1 fait de cyberharcèlement · alerte levée manuellement par Mme Martin (CPE).

### 5.2 Recommandations (`domain/recommandations.ts`)
On filtre le `ActionCatalogue` par `role` du dossier et par `niveauMin ≤ niveau`. Les actions sont triées par catégorie : sécurité → entretien/MPP → famille → classe → partenaire → rechute.

### 5.3 Libellés côté parent
On ne montre pas de score chiffré à la famille. On affiche plutôt « Situation suivie par l'établissement » ou « Suivi renforcé en cours ».

### 5.4 Analyse d'un questionnaire (`domain/reperage.ts`)
```
base = Σ (réponse × poids) / Σ (3 × poids) × 100

si base ≥ 20 (des signes sont présents) :
  + 10 si au moins 3 domaines sont « marqués » (score du domaine ≥ 50)
  × 1,15 si les signes durent depuis plus d'un mois · × 0,9 si moins de 2 semaines
  + 8 si c'est un changement par rapport à d'habitude · × 0,9 si « c'était déjà le cas »
  + 10 si les signes apparaissent dans au moins 2 lieux de vie

signal d'alerte (propos sur la mort dès « Parfois », blessures dès « Souvent ») → niveau « élevé », score ≥ 65
profil par domaine : < 25 pas de signe · 25–49 léger · 50–74 marqué · ≥ 75 très marqué
```
Chaque ajustement produit une raison affichée côté établissement (« Signes marqués dans 4 domaines… », « Signes présents depuis plus d'un mois »…).

## 6. Routing

| Route | Page | Portail |
|---|---|---|
| `/` | Accueil : présentation et choix du portail | Public |
| `/ressources/signaux` | Checklist des signaux (version publique) | Public |
| `/etablissement/connexion` | Login simulé | Public |
| `/parent/connexion` | Login simulé | Public |
| `/etablissement` | Tableau de bord | Établissement |
| `/etablissement/alertes` | Liste des alertes | Établissement |
| `/etablissement/situations` | Liste des situations et dossiers | Établissement |
| `/etablissement/dossiers/:id` | Fiche élève (onglets) | Établissement |
| `/etablissement/dossiers/:id/journal` | Journal | Établissement |
| `/etablissement/dossiers/:id/actions` | Synthèse de l'alerte et plan d'action | Établissement |
| `/etablissement/dossiers/:id/rdv` | Rendez-vous de l'élève et préparation | Établissement |
| `/etablissement/agenda` | Agenda : rendez-vous, points de contrôle et relances | Établissement |
| `/etablissement/questionnaire` | Questionnaire de repérage (choix de l'élève) | Établissement |
| `/etablissement/ressources` | Checklist et grandes étapes de traitement | Établissement |
| `/etablissement/annuaire` | Annuaire des partenaires | Établissement |
| `/parent` | Accueil | Parent |
| `/parent/enfants` | Mes enfants | Parent |
| `/parent/enfants/:id` | Fiche d'un enfant (vue partielle) | Parent |
| `/parent/enfants/:id/signaler` | Signaler un fait (enfant connu) | Parent |
| `/parent/signaler` | Signaler un fait (choix de l'enfant d'abord) | Parent |
| `/parent/rendez-vous` | Mes rendez-vous | Parent |
| `/parent/rendez-vous/prendre` | Prendre rendez-vous : professionnels | Parent |
| `/parent/rendez-vous/prendre/:partenaireId` | Réservation d'un créneau | Parent |
| `/parent/confiance` | Reprendre confiance : parcours (`?enfant=` pour choisir l'enfant) | Parent |
| `/parent/confiance/:moduleId` | Un parcours, étape par étape | Parent |
| `/parent/ressources` | Ressources (accueil de la rubrique) | Parent |
| `/parent/ressources/signaux` | Connaître les signaux : checklist et FAQ | Parent |
| `/parent/ressources/faire-le-point` | Faire le point (quiz, variante parent) | Parent |
| `/parent/ressources/reagir` | Comment réagir | Parent |
| `/parent/contacts` | Contacts utiles : numéros et associations | Parent |

**Garde de route** : un `PortalGuard` vérifie dans le store le portail « connecté ». S'il ne correspond pas, il redirige vers la page de connexion du portail.

## 7. Spécification des écrans

> **Périmètre de la maquette.** La démo montre les grandes lignes de l'expérience, pas toutes ses fonctions. Le **scénario de démo** (section 9) est entièrement cliquable. Les autres écrans affichent des données fictives réalistes, avec peu d'interactions. Ce qui est marqué *(hors démo)* dans cette section décrit le produit cible et n'est pas construit dans la maquette.


### 7.1 Accueil (`/`)
- Hero avec la mascotte sur mobile (design.md §6), une phrase de mission et deux grandes cartes : **« Je fais partie d'un établissement »** et **« Je suis parent »**.
- Bloc « Reconnaître les signaux », qui renvoie vers la checklist publique.
- Bandeau permanent **« Urgence ou besoin de parler ? 3018 »**.
- En pied de page, la mention « Démonstration : données fictives ».

### 7.2 Connexions simulées
- Établissement : choix de l'établissement dans une liste (un seul établissement fictif suffit), identifiant et mot de passe préremplis, bouton « Se connecter (démo) ».
- Parent : identifiant prérempli, bouton « Se connecter (démo) ».
- Aucune vérification : le clic enregistre le portail dans le store et redirige.

### 7.3 Portail établissement

**Layout** : sidebar à gauche (**Tableau de bord · Alertes** avec compteur **· Situations · Agenda · Questionnaire · Ressources · Annuaire**), bloc utilisateur et bouton « Réinitialiser la démo » en bas de la sidebar. Sur mobile : barre d'onglets (Tableau de bord, Alertes, Situations, Agenda, Plus). Style : design.md §7.

#### a) Tableau de bord (`/etablissement`)
- **Tuiles** : situations en cours · alertes élevées · faits à valider (signalés par les familles) · rendez-vous de la semaine. Chaque tuile mène à la liste correspondante.
- **Alertes par élève**, classées par urgence (niveau puis score) : élève, classe, niveau (`RisqueBadge`), raison principale, lien vers la fiche.
- **Derniers faits à valider** : les signalements des familles en attente, avec un lien vers le journal.
- *(hors démo)* Graphique du nombre de faits par semaine sur 8 semaines.

#### b) Alertes (`/etablissement/alertes`)
- *(hors démo)* **Recherche par nom** d'élève.
- Une **carte par élève** (dossiers de niveau modéré ou élevé), classée par urgence : prénom, nom, classe, rôle, `RisqueBadge`, raisons en bref, date du dernier fait. Un clic ouvre la fiche élève.

#### c) Situations (`/etablissement/situations`)
- *(hors démo)* **Recherche par nom** d'élève ; filtres par statut et par niveau.
- Une **carte par situation** : titre, statut, date d'ouverture, et les élèves impliqués regroupés par rôle (élève ciblé, auteur présumé, témoin), chacun avec son `RisqueBadge` et un lien vers sa fiche.
- *(hors démo)* Bouton « Nouvelle situation » : modale simple (titre, élèves et rôles).

#### d) Fiche élève (`/etablissement/dossiers/:id`)
- **En-tête** : prénom, nom, classe, `RoleBadge`, `RisqueBadge`, référent, liens vers les fiches des autres élèves de la même situation.
- **Onglets** : Synthèse · Journal · Actions · Rendez-vous.
- **Synthèse** : `AlerteBanner` si une alerte est en cours, les 3 derniers faits, les actions en cours, le prochain rendez-vous et une mini-courbe du score.

#### e) Journal (`…/journal`) ⭐ vue de démo
- `Timeline` chronologique (de la plus récente à la plus ancienne) qui mélange les faits, les rendez-vous et les actions, chacun avec son icône et sa date.
- **Filtres** : nature, gravité, source, visibilité, période.
- Les faits **« À valider »** signalés par la famille sont mis en avant, avec les boutons « Valider » et « Demander des précisions ». Une fois validé, le fait apparaît comme « Pris en compte » côté famille.
- Bouton **« + Ajouter un fait »**, qui ouvre un drawer avec un formulaire : date et heure, lieu, nature, gravité (avec une aide pour chaque niveau), description factuelle (aide : « Décrivez ce qui a été vu ou entendu, sans interprétation »), source, témoins, pièce jointe simulée, visibilité.
- Section séparée **« Notes internes »** (🔒), qui n'est jamais partagée.
- L'ajout d'un fait **recalcule le score** et peut déclencher une alerte : un toast s'affiche, « Le niveau de préoccupation est passé à Élevé ».

#### f) Actions (`…/actions`) ⭐ vue de démo
- **Synthèse de l'alerte** : niveau, score sur une jauge, **liste des raisons pondérées** (section 5.1), date de déclenchement, bouton « Lever / modifier l'alerte manuellement » (modale avec un motif obligatoire).
- **Actions recommandées** selon le niveau de préoccupation et le rôle : cartes groupées par catégorie, avec un libellé, une courte description et un bouton **« Ajouter au plan d'action »**. Exemples :
  - *Élève ciblé* : mise en sécurité (adulte référent, lieux surveillés) · entretien de soutien · information de la famille sous 48 h · orientation vers un psychologue · point de contrôle J+15.
  - *Auteur présumé* : entretiens selon la méthode de la préoccupation partagée · entretien avec la famille · travail de responsabilisation · suivi du comportement · point de contrôle J+15.
  - *Classe* : séance de sensibilisation · rappel des règles numériques.
- **Plan d'action** : liste des `ActionItem` (statut, responsable, échéance, interrupteur « Partager avec la famille »). Côté famille, ces actions s'affichent dans « Actions mises en place ».
- **Anti-rechute** : quand la situation passe en « Clôturée », une modale propose de planifier les points de contrôle J+15, J+30 et J+90. Ils apparaissent dans l'agenda.

#### g) Rendez-vous (`…/rdv`)
- Rendez-vous **prévus** et **passés** de l'élève, ainsi que ses points de contrôle à venir. *(hors démo)* Bouton « Planifier un rendez-vous ».
- **Préparation** du prochain rendez-vous : niveau, nombre de faits et d'actions, **points à aborder** (liste éditable, pré-remplie).
- Rendez-vous passés avec leur compte rendu. *(hors démo)* Saisie du compte rendu.
- Les personnes invitées reçoivent le rendez-vous par e-mail (simulé : « Invitation envoyée à … »).

#### h) Agenda (`/etablissement/agenda`)
- Un seul calendrier pour **les rendez-vous de tous les élèves** et **les points de contrôle et relances** (anti-rechute J+15, J+30, J+90 ; relance d'une famille ou d'un partenaire).
- Liste groupée par « En retard », « Aujourd'hui », « Cette semaine » et « Plus tard ». Case « Fait » sur les points de contrôle et les relances.
- *(hors démo)* Vue semaine, filtre par type, bouton « Reporter » (+7 jours).

#### i) Questionnaire de repérage (`/etablissement/questionnaire`) — voir 7.5
- Étape 0 : choix de l'élève (recherche par nom ou classe). Le résultat est rattaché à son dossier, ou propose d'en créer un.

#### j) Ressources (`/etablissement/ressources`)
- **Signes chez un élève ciblé** et **signes chez un auteur présumé** (checklist 7.6, libellés professionnels).
- **Traiter une situation** : les grandes étapes de traitement d'une situation (repères simplifiés).

#### k) Annuaire (`/etablissement/annuaire`) — voir 7.7
- **Numéros d'urgence** épinglés en haut (3018, 119, 17).
- **Partenaires** : psychologues, médiateurs, associations…, avec « Appeler » et « Écrire ». *(hors démo)* Sur chaque partenaire :
  - **« Orienter la famille »** : crée une action dans le dossier choisi et une recommandation visible par la famille (« Recommandé par l'établissement ») ;
  - **« Prendre rendez-vous »** (partenaires réservables) : réservation directe d'un créneau pour un rendez-vous d'équipe ou de concertation, rattaché au dossier choisi. Même parcours que côté parents (7.4 g), dans la charte établissement. Le rendez-vous apparaît dans l'agenda.

### 7.4 Portail parents

**Layout** : pensé **pour le mobile aussi**, avec une sidebar sur ordinateur et une barre de navigation en bas sur mobile (style : design.md §7). Six entrées : **Accueil · Mes enfants · Rendez-vous · Confiance · Ressources · Contacts**. Sur mobile, la barre du bas garde Accueil, Mes enfants, le bouton « + » et Rendez-vous ; les autres entrées sont dans « Plus ». Le ton est encore plus chaleureux et pédagogique.

**Démo** : M. Durand a deux enfants au Collège Les Tilleuls. **Léa** (5ᵉ B) a un suivi en cours, **Hugo** (3ᵉ A) n'en a pas.

#### a) Accueil (`/parent`)
- « Bonjour M. Durand », puis une **carte par enfant** : prénom, classe, établissement, état du suivi en libellé adouci. Un clic ouvre la fiche de l'enfant.
- Bouton principal **« Signaler un fait »** (vers `/parent/signaler`).
- **Prochain rendez-vous**, tous enfants confondus.
- **Éléments récents** : les 5 derniers événements visibles par la famille (fait partagé, signalement et son statut, rendez-vous, action mise en place, recommandation de l’établissement), avec l'enfant concerné.
- Encart « Besoin d'aide immédiate ? 3018 ».

#### b) Mes enfants (`/parent/enfants`)
- Une carte par enfant (prénom, classe, établissement, état du suivi, prochain rendez-vous). Un clic ouvre la fiche.

#### c) Fiche d'un enfant (`/parent/enfants/:id`) ⭐ vue de démo
- **En-tête** : prénom, classe, établissement.
- **État du suivi** : libellé adouci (pas de score) et nom du référent dans l'établissement.
- **Actions mises en place** : liste en lecture seule, avec leur statut (« En cours », « Réalisée »).
- **Rendez-vous** de cet enfant : à venir et passés, avec l'établissement (compte rendu s'il a été partagé) ou avec un professionnel.
- **Faits** : seulement les faits partagés et les signalements de la famille, avec le statut « Pris en compte » ou « En attente de lecture ».
- **Recommandé par l’établissement** : les professionnels vers lesquels l'établissement oriente la famille, avec un bouton « Prendre rendez-vous ».
- **Reprendre confiance** : les parcours commencés par l'enfant et leur progression, avec un lien vers l'onglet (7.4 j).
- Gros bouton **« Signaler un nouveau fait »**.
- **Enfant sans suivi** (Hugo) : un encart positif « Aucune situation signalée pour Hugo », le bouton « Signaler un fait » et un lien vers « Connaître les signaux ».
- **Jamais affiché** : notes internes, faits internes, score, autres élèves impliqués.

#### d) Signaler un fait (`/parent/enfants/:id/signaler` ou `/parent/signaler`)
- Depuis le tableau de bord : une **étape 0 « Pour quel enfant ? »**. Depuis la fiche, l'enfant est déjà connu.
- Formulaire court sur une seule page : *Quand ? Où ?*, *Que s'est-il passé ?* (nature avec des pictos, description avec un exemple), pièce jointe simulée.
- Message de confirmation : « Merci. L'équipe de l'établissement a été informée et reviendra vers vous. »
- Le fait est créé avec `source: 'famille'`, `statut: 'a_valider'` et `visibilite: 'partage'`. Il apparaît aussitôt côté établissement comme « À valider ».
- Pour un enfant sans dossier (Hugo), l'envoi est simulé : la confirmation s'affiche, mais rien n'est créé côté établissement (hors périmètre de la démo).

#### e) Mes rendez-vous (`/parent/rendez-vous`)
- Onglets **À venir · Passés · Annulés**.
- Une carte par rendez-vous : date et heure, enfant concerné, étiquette **« Établissement »** ou **« Professionnel »**, interlocuteur (participants, ou nom, type et adresse du professionnel).
- Rendez-vous avec un professionnel à venir : bouton « Annuler », avec confirmation. Il passe alors dans « Annulés ».
- Rendez-vous passé avec l'établissement : compte rendu, s'il a été partagé.
- Bouton **« Prendre rendez-vous »**.

#### f) Prendre rendez-vous (`/parent/rendez-vous/prendre`)
- En haut, **« Recommandé par l’établissement »** : les professionnels recommandés pour l'un des enfants, avec le badge « Recommandé pour Léa » et le message éventuel du référent.
- **Filtres** : type (Psychologue, Médiateur, Avocat, Médecin), zone, « Gratuit uniquement ».
- Une carte par professionnel réservable (`rdvEnLigne`) : nom, type avec picto, zone, badge « Gratuit » ou « Payant », **prochaine disponibilité**, bouton « Prendre rendez-vous ».

#### g) Réservation (`/parent/rendez-vous/prendre/:partenaireId`)
Parcours de prise de rendez-vous en ligne avec créneaux, dans l'identité visuelle Paulo :
1. **Choisir un créneau** : vue semaine (jours en colonnes, créneaux en boutons), semaine précédente ou suivante, jours sans créneau grisés.
2. **Pour qui et pourquoi** : choix de l'enfant, motif dans une liste (première consultation, suivi, conseil aux parents…), note facultative.
3. **Récapitulatif** : professionnel, adresse, date et heure, enfant, motif, puis « Confirmer le rendez-vous ».
4. **Confirmation** (encart positif) : le rendez-vous apparaît dans « À venir », et le créneau n'est plus proposé.

Actions du store : `PRENDRE_RDV_PRO` et `ANNULER_RDV_PRO`.

#### h) Ressources (`/parent/ressources`)
- Accueil de la rubrique : deux grandes cartes, **« Connaître les signaux »** et **« Comment réagir »**.
- **Connaître les signaux** (`/parent/ressources/signaux`) :
  - la checklist des signaux (7.6) ;
  - une **FAQ** en accordéons (« Mon enfant ne veut plus aller à l'école, est-ce forcément du harcèlement ? », « Que faire s'il ne veut pas en parler ? »…) ;
  - en fin de page, l'encart **« Faire le point »**, qui ouvre l'auto-évaluation (`/parent/ressources/faire-le-point` : quiz 7.5 en variante parent, avec le choix de l'enfant). Le résultat alimente le dossier de l'enfant, comme avant.
- **Comment réagir** (`/parent/ressources/reagir`) : la fiche « Je m'inquiète : que faire ? » et « Comment parler avec son enfant ».

#### i) Contacts utiles (`/parent/contacts`)
- **Numéros et associations** seulement : les partenaires de type `national`, `association` et `numerique`. Les professionnels sur rendez-vous sont dans 7.4 f.
- Le 3018 et le 119 sont épinglés en haut. Chaque carte a un bouton « Appeler » (et « Écrire » s'il y a un e-mail).

#### j) Reprendre confiance (`/parent/confiance`)
Des petits parcours pour aider l'enfant à reprendre confiance en lui, à faire avec son parent. Ils complètent « Ressources » : là où Ressources aide à *comprendre et réagir*, Confiance aide à *se reconstruire*.
- **Choix de l'enfant** (cartes radio) quand le parent en a plusieurs. Par défaut, l'enfant pour qui l'établissement a suggéré un parcours.
- **Suggéré par l'établissement** : le parcours recommandé par le référent (`RecommandationModule`), avec son message et un bouton « Commencer » / « Continuer ».
- **En cours avec <prénom>** : les parcours commencés, avec une barre de progression.
- **Tous les parcours** : catalogue filtrable par public (**À faire ensemble**, **Pour votre enfant**, **Pour vous**). Chaque carte : thème avec picto, résumé, nombre d'étapes, durée, statut « En cours » ou « Terminé ».
- Encart **« Cet espace vous appartient »** : la progression reste privée à la famille, l'établissement ne la voit pas.
- **Lecteur de parcours** (`/parent/confiance/:moduleId`) : étapes en accordéon (à lire ensemble, exercice avec des choix à cocher, défi de la semaine), bouton « C'est fait ! » qui ouvre l'étape suivante, puis un encart de félicitations avec « Recommencer ».
- Catalogue fixe dans `data/confiance.ts` (6 parcours). Actions du store : `VALIDER_ETAPE_MODULE` et `RECOMMENCER_MODULE`. *(hors démo)* Recommander un parcours depuis le dossier côté établissement, ateliers collectifs avec des partenaires.

### 7.5 Questionnaire de repérage ⭐ vue de démo (composant partagé)
- **Variante** selon le répondant (`parent` ou `personnel`). Côté établissement, il s'appelle **« Questionnaire de repérage »** ; côté parent, **« Faire le point »** et se trouve à la suite de la FAQ (7.4 h). Chaque question a deux formulations (« Votre enfant… » ou « L'élève… »).
- **15 questions** réparties dans les 5 domaines de la checklist (7.6), chacune avec un poids (1 signe d'appel, 2 signe net, 3 signe fort). Échelle Jamais / Parfois / Souvent / Très souvent → 0 à 3.
- **2 signaux d'alerte** : propos sur la mort ou l'envie de se faire du mal (dès « Parfois »), blessures inexpliquées (dès « Souvent »). L'un ou l'autre fait passer le niveau à « élevé ».
- **4 étapes** avec une barre de progression : *Humeur et comportement* · *Vie scolaire et relations* · *Corps, affaires et numérique* · *Le contexte* (depuis quand, changement par rapport à d'habitude, lieux concernés). Boutons « Précédent » et « Suivant » ; « Suivant » reste inactif tant que l'étape n'est pas complète. Côté établissement, `?eleve=<id>` présélectionne l'élève (lien depuis le dossier).
- Calcul : voir 5.4.
- **Résultat côté personnel** : niveau (`RisqueBadge`) et score indicatif, « ce qui oriente le résultat » (raisons), **profil par domaine** (barre + libellé), signes relevés « souvent » ou plus, encart d'urgence si un signal d'alerte est déclenché (chef d'établissement, infirmière ou psychologue, 3114, 15/17). Boutons « Voir les actions recommandées » et « Ouvrir le dossier ».
- **Résultat côté parent**, sans aucun chiffre : message bienveillant selon le niveau, encart « N'attendez pas » en cas d'alerte (3114, 15), domaines relevés avec leur libellé, **« Les signes à suivre de près »** (les signes de la checklist reliés aux questions qui ont obtenu au moins « Souvent », avec leur exemple). Boutons « Signaler un fait », « Comment réagir », « Appeler le 3018 ».
- Bouton « Refaire le questionnaire » et mention : *« Ce questionnaire est une aide au repérage, pas un diagnostic. »*
- Le résultat est enregistré dans le store (`QuizReponse`) et **alimente le score de risque** du dossier (5). La Synthèse du dossier liste les questionnaires remplis (date, famille ou équipe, niveau, domaines marqués, durée, signal d'alerte).

### 7.6 Checklist des signaux (composant partagé)
- Des catégories (en cartes ; *(hors démo)* en accordéon) : **Physiques** · **Scolaires** · **Émotionnels et comportementaux** · **Sociaux** · **Numériques**.
- Des onglets **« Signes qu'un enfant peut être harcelé »** et **« Signes qu'un enfant peut harceler »**.
- Une fiche de lecture, **sans cases à cocher** : chaque signe est accompagné, quand c'est utile, d'un exemple concret. L'évaluation, elle, se fait dans le questionnaire (7.5) ; chaque signe côté élève ciblé est relié à la question qui l'évalue (`questionId`).
- En tête, **« Comment lire ces signes »** : trois repères (la durée, le cumul, le changement).
- Un encart **« Les signes qui demandent d'agir sans attendre »** (signes `urgent`, aussi marqués « Urgent » dans leur catégorie), avec la conduite à tenir adaptée au lecteur (famille ou équipe) et le 3114.
- En bas de page, un encart « Vous reconnaissez plusieurs de ces signes ? » renvoie vers la suite : « Faire le point » (parents), le questionnaire de repérage (établissement) ou l'espace parents et le 3018 (public).

### 7.7 Annuaire des partenaires (composant partagé)
- Une grille de cartes : nom, type (avec une icône), description, zone, badge « Gratuit » ou « Payant », boutons « Appeler » et « Écrire » (liens `tel:` et `mailto:` fictifs).
- Côté parents (Prendre rendez-vous) : filtres par type, zone et gratuité. *(hors démo)* Mêmes filtres côté établissement.
- Les numéros nationaux sont épinglés en haut (3018, 119 Allô Enfance en danger, e-Enfance).
- Côté établissement uniquement : un bouton « Orienter la famille », qui crée une action dans le dossier choisi **et une `Recommandation` visible par la famille** (7.4 c et f), et un bouton « Prendre rendez-vous » pour les partenaires réservables (7.3 k).
- Côté parents, l'annuaire est réparti entre **Contacts utiles** (7.4 i) et **Prendre rendez-vous** (7.4 f).

## 8. Jeu de données fictif (seed)

À créer dans `src/data/`. **Tous les noms sont fictifs.**

- **Établissement** : Collège Les Tilleuls (ville fictive), académie fictive.
- **Utilisateur établissement** : Mme Claire Martin, CPE et référente harcèlement.
- **Parents** : M. Paul Durand (père de Léa et d'Hugo) et Mme Sophie Bernard (mère de Tom).
- **Hugo Durand** (3ᵉ A) : aucune situation, pour montrer l'état « tout va bien » côté parent.
- **Situation 1 : « Groupe de classe 5ᵉ B »**, ouverte, niveau élevé.
  - Dossier **Léa Durand** (5ᵉ B), *élève ciblée* : 4 faits sur 10 jours, dont 1 cyber de gravité 3 et 1 fait signalé par la famille « à valider », un questionnaire de la famille élevé et un de la vie scolaire modéré (signes concordants), et 1 rendez-vous famille planifié.
  - Dossier **Tom Bernard** (5ᵉ B), *auteur présumé* : 2 faits, un entretien selon la méthode de la préoccupation partagée planifié, niveau modéré.
  - Dossier **Inès Moreau** (5ᵉ B), *témoin* : 1 fait, niveau faible.
- **Situation 2 : « Bousculades récréation 6ᵉ A »**, en suivi, niveau modéré, 1 dossier.
- **Situation 3 : « Moqueries 4ᵉ C »**, clôturée, avec des points de contrôle anti-rechute J+30 et J+90 à venir.
- **Catalogue d'actions** : environ 20 actions réparties dans les catégories de la section 5.2.
- **Partenaires** : environ 10 (2 psychologues, 1 avocat spécialisé en droit des mineurs, 2 associations, 1 médiateur, 1 référent numérique, les numéros nationaux). Les psychologues, le médiateur, l'avocat et le médecin sont réservables (`rdvEnLigne`).
- **Recommandation** : le collège recommande une psychologue pour Léa.
- **Parcours « Reprendre confiance »** : Léa a fait 2 étapes sur 3 de « Mettre des mots sur ce que je ressens », et Mme Martin lui suggère « Dire non et m'affirmer ».
- **RDV avec des professionnels** : 1 passé et 1 annulé, pour remplir les onglets de « Mes rendez-vous ».
- **FAQ** : environ 8 questions.
- **Points de contrôle et relances** (modèle `Rappel`) : environ 8, dont 1 en retard et 2 aujourd'hui, pour que l'agenda soit vivant.

Les dates sont **relatives à la date du jour** (`subDays(new Date(), n)`), pour que la démo reste cohérente quel que soit le jour où elle est présentée.

## 9. Parcours de démo (correspondance avec les écrans)

| # | Étape (voir vision.md section 7) | Écran |
|---|---|---|
| 1 | Le parent consulte la checklist et la FAQ, puis fait le point | `/parent/ressources/signaux` → `/parent/ressources/faire-le-point` |
| 2 | Le parent signale un fait | `/parent/enfants/lea/signaler` |
| 3 | Le référent voit l'alerte | `/etablissement` (tableau de bord) |
| 4 | Il valide le fait et en ajoute un | `/etablissement/dossiers/lea/journal` |
| 5 | Il choisit les actions | `/etablissement/dossiers/lea/actions` |
| 6 | Il prépare le rendez-vous | `…/rdv` |
| 7 | Il consulte le dossier de l'auteur présumé | `/etablissement/dossiers/tom/actions` |
| 8 | Le parent voit le rendez-vous, les actions et la psychologue recommandée, puis prend rendez-vous | `/parent/enfants/lea` → `/parent/rendez-vous/prendre/…` |
| 9 | Le parent ouvre le parcours suggéré et le commence avec Léa | `/parent/confiance?enfant=lea` → `/parent/confiance/affirmation?enfant=lea` |
| 10 | Clôture et anti-rechute | `…/actions` → modale de clôture → `/etablissement/agenda` |

**Astuce de démo** : un sélecteur de portail discret en bas à droite (« Vue démo : Établissement ⇄ Parent ») permet de passer d'un portail à l'autre sans repasser par la connexion.

## 10. Exigences transverses

- **Responsive** : le portail parents fonctionne de 360 px à l'ordinateur. Le portail établissement est optimisé à partir de 1024 px et reste utilisable sur tablette.
- **Accessibilité** (détail : design.md §2.3 et §9) : contraste AA, focus visible, libellés sur tous les champs, niveaux de risque indiqués par du texte et une icône en plus de la couleur, navigation au clavier dans le quiz.
- **Langue** : français uniquement, dates au format `dd/MM/yyyy` et formulations relatives (« il y a 3 jours »).
- **Microcopie** : on écrit « élève ciblé » et « auteur présumé », jamais « victime » ni « harceleur » dans l'interface. On garde des formulations factuelles et des messages d'état vide encourageants.
- **Mentions** : le bandeau « Démonstration : données fictives » reste toujours visible dans le pied de page.

## 11. Ordre de réalisation suggéré

1. Initialisation Vite, Tailwind, Router, tokens, composants `ui/` et layouts des deux portails.
2. `types.ts`, données de seed, `DemoStore` et sélecteurs de visibilité.
3. Accueil, connexions simulées et `PortalGuard`.
4. **Journal de suivi** (établissement) et formulaire d'ajout de fait.
5. `risque.ts`, `recommandations.ts`, puis la **vue Alerte et actions**.
6. **Quiz** (composant partagé) branché sur le score.
7. **Tableau de bord** établissement.
8. **Portail parents** : accueil, suivi de l'enfant, signalement.
9. Checklist, annuaire, préparation de rendez-vous, agenda.
10. Finitions : sélecteur de vue démo, réinitialisation, responsive, test du parcours de la section 9 de bout en bout.

## 12. Définition de « terminé » pour la démo

- [ ] Le parcours de la section 9 se déroule sans rechargement ni erreur, de bout en bout.
- [ ] Un fait signalé côté parent apparaît bien côté établissement comme « À valider ».
- [ ] L'ajout d'un fait ou d'un quiz modifie le score de risque, et les raisons affichées se mettent à jour.
- [ ] Le dossier de l'auteur présumé propose des actions différentes de celui de l'élève ciblé.
- [ ] Aucune note interne ni aucun score n'est visible dans le portail parents.
- [ ] « Réinitialiser la démo » restaure les données initiales.
