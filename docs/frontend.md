# Conception frontend — Maquette de démonstration

> Objectif : une maquette **cliquable et crédible**, sans back-end. Toutes les données sont fictives et chargées depuis des fichiers locaux.
> Voir [vision.md](vision.md) pour le contexte produit et le scénario de démonstration.

---

## 1. Stack technique

| Élément | Choix | Remarque |
|---|---|---|
| Build | **Vite** | Démarrage instantané, `npm run dev` |
| UI | **React 18** + **TypeScript** | Les types servent aussi de modèle de données (section 4) |
| Style | **Tailwind CSS** | Les design tokens sont définis dans `tailwind.config` (section 3) |
| Routing | **React Router v6** | Un sous-arbre de routes par portail |
| Icônes | **lucide-react** | |
| Graphiques | **Recharts** (optionnel) | Évolution du score de risque, faits par semaine |
| État | React Context + `useReducer` | Un store « démo » en mémoire, persisté dans `localStorage` |
| Export PDF | `window.print()` + feuille de style `@media print` | Pas de librairie PDF nécessaire |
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
│   ├── actions.ts             # Catalogue d'actions pHARe + actions affectées
│   ├── partenaires.ts
│   ├── quiz.ts                # Questions, pondérations
│   └── checklist.ts           # Signaux par catégorie
├── store/
│   ├── DemoStore.tsx          # Context + reducer + persistance localStorage
│   └── selectors.ts           # Filtrage par portail/visibilité
├── domain/
│   ├── types.ts               # Modèle de données (section 4)
│   ├── risque.ts              # Calcul du score de risque (section 5)
│   └── recommandations.ts     # Actions suggérées selon rôle + niveau
├── components/
│   ├── ui/                    # Button, Card, Badge, Tabs, Modal, Drawer, Stepper, EmptyState…
│   ├── layout/                # PortalLayout, Sidebar, Topbar, MobileNav
│   ├── dossier/               # FaitCard, Timeline, RisqueBadge, ActionItem, RdvCard…
│   └── shared/                # Checklist, Quiz, AnnuaireList, ExportPreview
├── pages/
│   ├── public/                # Accueil, Login établissement, Login parent
│   ├── etablissement/         # Pages du portail établissement
│   └── parent/                # Pages du portail parents
└── styles/
    └── print.css
```

**Règle** : les composants de `shared/` (quiz, checklist, annuaire) sont **réutilisés dans les deux portails**. Seuls le layout et les données filtrées changent.

## 3. Design system

### 3.1 Ton visuel
Le ton est **rassurant et bienveillant**. On privilégie les couleurs douces et les coins arrondis, on garde beaucoup d'espace blanc et on évite le rouge vif. Le vocabulaire n'est jamais stigmatisant.

### 3.2 Couleurs (tokens Tailwind)

| Token | Usage | Valeur indicative |
|---|---|---|
| `primary` | Actions principales, liens, portail établissement | Bleu-vert apaisant `#2F7F86` |
| `secondary` | Portail parents (pour distinguer les deux espaces) | Violet doux `#6B5FA8` |
| `surface` | Fonds de cartes | `#FFFFFF` sur fond `#F6F7F9` |
| `risk-low` | Risque faible | Vert sauge `#5FA37A` |
| `risk-medium` | Risque modéré | Ambre `#E0A030` |
| `risk-high` | Risque élevé | Corail profond `#D0604F` (pas de rouge pur) |
| `muted` | Textes secondaires, éléments internes | Gris `#6B7280` |

Chaque portail a sa **couleur d'accent** (primary ou secondary) dans la topbar et la sidebar. On sait ainsi immédiatement dans quel espace on se trouve.

### 3.3 Typographie
- Police **Inter** (ou la police système), en 16 px minimum pour le corps du texte.
- Titres : `text-2xl` pour la page, `text-lg` pour une section.

### 3.4 Composants clés

| Composant | Description |
|---|---|
| `RisqueBadge` | Pastille du niveau de risque : couleur + libellé (« Préoccupation élevée ») + icône. La couleur n'est jamais le seul indicateur |
| `RoleBadge` | « Élève ciblé », « Auteur présumé », « Témoin », avec une couleur neutre pour chacun |
| `VisibiliteTag` | 🔒 « Interne » ou 👁 « Partagé avec la famille » |
| `FaitCard` | Un fait du journal : date, nature, gravité, source, extrait, visibilité, pièces jointes |
| `Timeline` | Liste chronologique verticale des faits, rendez-vous et actions, avec des filtres |
| `ActionItem` | Une action du plan : statut (à faire, en cours, faite), responsable, échéance, case à cocher |
| `AlerteBanner` | Bandeau d'alerte : niveau, raisons (liste à puces), CTA « Voir les actions recommandées » |
| `Stepper` | Progression du quiz |
| `ExportPreview` | Aperçu du dossier, mis en page pour l'impression |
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

interface RendezVous {
  id; dossierId; date; type: 'famille' | 'eleve' | 'equipe' | 'partenaire';
  participants: string[]; pointsAAborder: string[]; compteRendu?: string;
  partageFamille: boolean;
}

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

interface ActionCatalogue {       // référentiel pHARe
  id; libelle; description;
  roles: Role[]; niveauMin: NiveauRisque;
  categorie: 'securite' | 'entretien' | 'mpp' | 'famille' | 'classe' | 'partenaire' | 'rechute';
}

interface Partenaire {
  id; nom; type: 'psychologue' | 'avocat' | 'association' | 'mediateur' | 'numerique' | 'medical';
  description; zone; telephone; email; site?; gratuit: boolean;
}

interface QuizReponse {
  id; eleveId; repondant: 'parent' | 'personnel'; date;
  reponses: Record<string, number>; score: number; niveau: NiveauRisque;
}
```

### 4.1 Filtrage côté parent (`selectors.ts`)
Le portail parent ne reçoit **que** ce qui suit :
- les faits avec `visibilite === 'partage'`, et les faits saisis par la famille, quel que soit leur statut ;
- les rendez-vous avec `partageFamille`, les rappels avec `visibleFamille` et les actions avec `partageFamille` ;
- **aucune** `NoteInterne`, **aucun** score chiffré (seulement un libellé adouci, voir 5.3), **aucune** information sur les autres dossiers de la situation.

## 5. Score de risque (logique simulée)

Le calcul est fait dans `domain/risque.ts`. Il est volontairement simple et **toujours expliqué** à l'écran.

```
score = min(100, scoreQuiz * 0.4 + scoreJournal * 0.6)

scoreJournal =
    Σ (gravité × 10) pour les faits validés des 30 derniers jours
  + 15 si au moins 3 faits sur 15 jours
  + 10 si au moins un fait « cyber »
  + 20 si au moins un fait de gravité 3

niveau : 0–34 → faible · 35–64 → modéré · ≥ 65 → élevé
alerte manuelle → niveau forcé à « élevé » (au minimum), avec le motif affiché
```

### 5.1 Raisons affichées (exemple)
> **Préoccupation élevée** : le quiz rempli par la famille le 18/11 indique une préoccupation élevée · 3 faits en 10 jours · 1 fait de cyberharcèlement · alerte levée manuellement par Mme Martin (CPE).

### 5.2 Recommandations (`domain/recommandations.ts`)
On filtre le `ActionCatalogue` par `role` du dossier et par `niveauMin ≤ niveau`. Les actions sont triées par catégorie : sécurité → entretien/MPP → famille → classe → partenaire → rechute.

### 5.3 Libellés côté parent
On ne montre pas de score chiffré à la famille. On affiche plutôt « Situation suivie par l'établissement » ou « Suivi renforcé en cours ».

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
| `/etablissement/dossiers/:id` | Fiche dossier (onglets) | Établissement |
| `/etablissement/dossiers/:id/journal` | Journal de suivi | Établissement |
| `/etablissement/dossiers/:id/actions` | Alerte et plan d'actions | Établissement |
| `/etablissement/dossiers/:id/rdv` | Préparation de rendez-vous | Établissement |
| `/etablissement/dossiers/:id/export` | Aperçu de l'export | Établissement |
| `/etablissement/rappels` | Agenda des rappels et relances | Établissement |
| `/etablissement/quiz` | Quiz de détection (choix de l'élève) | Établissement |
| `/etablissement/ressources` | Checklist et protocole pHARe | Établissement |
| `/etablissement/annuaire` | Annuaire des partenaires | Établissement |
| `/parent` | Accueil parent | Parent |
| `/parent/enfant/:id` | Suivi de mon enfant (vue partielle) | Parent |
| `/parent/enfant/:id/signaler` | Signaler un fait | Parent |
| `/parent/quiz` | Quiz de détection | Parent |
| `/parent/ressources` | Checklist et « Que faire ? » | Parent |
| `/parent/annuaire` | Annuaire des partenaires | Parent |

**Garde de route** : un `PortalGuard` vérifie dans le store le portail « connecté ». S'il ne correspond pas, il redirige vers la page de connexion du portail.

## 7. Spécification des écrans

### 7.1 Accueil (`/`)
- Hero avec une phrase de mission et deux grandes cartes : **« Je fais partie d'un établissement »** et **« Je suis parent »**.
- Bloc « Reconnaître les signaux », qui renvoie vers la checklist publique.
- Bandeau permanent **« Urgence ou besoin de parler ? 3018 »**.
- En pied de page, la mention « Démonstration : données fictives ».

### 7.2 Connexions simulées
- Établissement : choix de l'établissement dans une liste (un seul établissement fictif suffit), identifiant et mot de passe préremplis, bouton « Se connecter (démo) ».
- Parent : identifiant prérempli, bouton « Se connecter (démo) ».
- Aucune vérification : le clic enregistre le portail dans le store et redirige.

### 7.3 Portail établissement

**Layout** : sidebar à gauche (Tableau de bord, Alertes avec compteur, Situations, Rappels, Quiz, Ressources, Annuaire), topbar avec le nom de l'établissement, le nom de l'utilisateur et le bouton « Réinitialiser la démo ». L'écran est pensé pour l'ordinateur, mais reste utilisable sur tablette.

#### a) Tableau de bord (`/etablissement`)
- **Cartes KPI** : situations ouvertes · alertes élevées · faits à valider (signalés par les familles) · rendez-vous cette semaine.
- **Alertes prioritaires** : liste des `AlerteBanner` compacts (élève, classe, niveau, raison principale, lien).
- **Prochains rappels** : les 5 prochains, avec la case « Fait ».
- **Activité récente** : derniers faits saisis ou signalés.
- *(Optionnel)* Graphique du nombre de faits par semaine sur 8 semaines.

#### b) Situations (`/etablissement/situations`)
- Tableau filtrable (statut, niveau de risque, classe), avec une ligne par situation qui se déplie pour montrer les dossiers liés (élève, `RoleBadge`, `RisqueBadge`).
- Bouton « Nouvelle situation » : modale simple (titre, élèves et rôles). L'enregistrement se fait dans le store.

#### c) Fiche dossier (`/etablissement/dossiers/:id`)
- **En-tête** : prénom, nom, classe, `RoleBadge`, `RisqueBadge`, référent, liens vers les autres dossiers de la même situation.
- **Onglets** : Synthèse · Journal · Actions · Rendez-vous · Rappels · Export.
- **Synthèse** : `AlerteBanner` si le niveau est modéré ou élevé, les 3 derniers faits, les actions en cours, le prochain rendez-vous et une mini-courbe du score.

#### d) Journal de suivi (`…/journal`) ⭐ vue de démo
- `Timeline` chronologique (de la plus récente à la plus ancienne) qui mélange les faits, les rendez-vous et les actions, chacun avec son icône.
- **Filtres** : nature, gravité, source, visibilité, période.
- Les faits **« À valider »** signalés par la famille sont mis en avant, avec les boutons « Valider » et « Demander des précisions ».
- Bouton **« + Ajouter un fait »**, qui ouvre un drawer avec un formulaire : date et heure, lieu, nature, gravité (avec une aide pour chaque niveau), description factuelle (aide : « Décrivez ce qui a été vu ou entendu, sans interprétation »), source, témoins, pièce jointe simulée, visibilité.
- Section séparée **« Notes internes »** (🔒), qui n'est jamais partagée.
- L'ajout d'un fait **recalcule le score** et peut déclencher une alerte : un toast s'affiche, « Le niveau de préoccupation est passé à Élevé ».

#### e) Alerte de risque et actions (`…/actions`) ⭐ vue de démo
- **Bloc alerte** : niveau, score sur une jauge, **liste des raisons** (section 5.1), date de déclenchement, bouton « Lever / modifier l'alerte manuellement » (modale avec un motif obligatoire).
- **Actions recommandées** : cartes groupées par catégorie, avec un libellé, une courte description pHARe et un bouton « Ajouter au plan ». Les recommandations **diffèrent selon le rôle**. Exemples :
  - *Élève ciblé* : mise en sécurité (adulte référent, lieux surveillés) · entretien de soutien · information de la famille sous 48 h · orientation vers un psychologue · point de contrôle J+15.
  - *Auteur présumé* : entretiens selon la méthode de la préoccupation partagée · entretien avec la famille · travail de responsabilisation · suivi du comportement · point de contrôle J+15.
  - *Classe* : séance de sensibilisation · rappel des règles numériques.
- **Plan d'action** : liste des `ActionItem` (statut, responsable, échéance, interrupteur « Partager avec la famille »).
- **Anti-rechute** : quand la situation passe en « Clôturée », une modale propose de planifier les contrôles J+15, J+30 et J+90, qui créent des rappels.

#### f) Préparation de rendez-vous (`…/rdv`)
- Liste des rendez-vous passés et à venir, et un bouton « Planifier un rendez-vous ».
- **Dossier de préparation généré** : synthèse de la situation, chronologie résumée des faits (que l'on peut cocher pour les inclure), actions en cours et leur état, quiz récents, **points à aborder** (liste éditable avec des suggestions préremplies).
- Champ « Compte rendu » après le rendez-vous, avec la case « Partager avec la famille ».

#### g) Export (`…/export`)
- Cases à cocher pour les sections : identité, synthèse, journal (faits internes inclus ou non), actions, rendez-vous, quiz.
- `ExportPreview` en A4 avec un en-tête d'établissement fictif et la mention « Document confidentiel ».
- Bouton « Exporter en PDF », qui appelle `window.print()` avec `print.css`.

#### h) Rappels (`/etablissement/rappels`)
- Vue en liste groupée par « En retard », « Aujourd'hui », « Cette semaine » et « Plus tard », avec un filtre par type.
- Case « Fait » et bouton « Reporter » (+7 jours).

#### i) Quiz (`/etablissement/quiz`) — voir 7.5
- Étape 0 : choix de l'élève (recherche par nom ou classe). Le résultat est rattaché à son dossier, ou propose d'en créer un.

#### j) Ressources et annuaire — voir 7.6 et 7.7

### 7.4 Portail parents

**Layout** : pensé **pour le mobile aussi**, avec une barre de navigation en bas sur mobile (Accueil, Mon enfant, Quiz, Ressources, Contacts) et une sidebar sur ordinateur. Couleur d'accent `secondary`. Le ton est encore plus chaleureux et pédagogique.

#### a) Accueil parent (`/parent`)
- « Bonjour M. Durand », suivi d'une carte par enfant (prénom, classe, état du suivi en libellé adouci).
- Le **prochain rendez-vous** et les **rappels** qui le concernent.
- Raccourcis : « Signaler un fait », « Faire le point avec le quiz », « Je m'inquiète : que faire ? ».
- Encart permanent « Besoin d'aide immédiate ? 3018 ».

#### b) Suivi de mon enfant (`/parent/enfant/:id`) ⭐ vue de démo
- **État du suivi** : libellé adouci (pas de score) et nom du référent dans l'établissement.
- **Rendez-vous** : à venir (date, participants) et passés (compte rendu, s'il a été partagé).
- **Actions mises en place** : liste en lecture seule, avec leur statut (« En cours », « Réalisée »).
- **Faits** : seulement les faits partagés et les signalements de la famille, avec le statut « Pris en compte » ou « En attente de lecture ».
- Gros bouton **« Signaler un nouveau fait »**.
- **Jamais affiché** : notes internes, faits internes, score, autres élèves impliqués.

#### c) Signaler un fait (`/parent/enfant/:id/signaler`)
- Formulaire guidé en 3 étapes : *Quand et où ?* → *Que s'est-il passé ?* (nature avec des pictos, description avec des exemples) → *Pièces jointes et confirmation*.
- Message de confirmation : « Merci. L'équipe de l'établissement a été informée et reviendra vers vous. »
- Le fait est créé avec `source: 'famille'`, `statut: 'a_valider'` et `visibilite: 'partage'`. Il apparaît aussitôt côté établissement comme « À valider ».

#### d) Quiz, ressources, annuaire : composants partagés (7.5 à 7.7), avec des textes adaptés aux parents.

### 7.5 Quiz de détection ⭐ vue de démo (composant partagé)
- **Variante** selon le répondant (`parent` ou `personnel`) : environ 12 à 15 questions, dont la formulation est adaptée (« Votre enfant… » ou « L'élève… »).
- Exemples de thèmes : changement d'humeur, refus d'aller à l'école, troubles du sommeil, objets abîmés ou perdus, isolement, réaction au téléphone, baisse des résultats, plaintes physiques (maux de ventre…), changement de trajet.
- Format : une question par écran, avec le `Stepper` et des réponses sur une échelle (Jamais / Parfois / Souvent / Très souvent → 0 à 3). On peut revenir en arrière.
- **Résultat** :
  - niveau de préoccupation (faible, modéré, élevé) avec un texte bienveillant ;
  - les signaux relevés (questions qui ont obtenu au moins 2) ;
  - les **prochaines étapes** selon le niveau et le répondant. Côté parent : « Contacter le référent de l'établissement », « Signaler un fait », « Appeler le 3018 », « Consulter l'annuaire ». Côté personnel : « Ouvrir / mettre à jour le dossier », « Voir les actions recommandées » ;
  - la mention : *« Ce questionnaire est une aide au repérage, pas un diagnostic. »*
- Le résultat est enregistré dans le store (`QuizReponse`) et **alimente le score de risque** du dossier de l'élève.

### 7.6 Checklist des signaux (composant partagé)
- Des catégories en accordéon : **Physiques** · **Scolaires** · **Émotionnels et comportementaux** · **Sociaux** · **Numériques**.
- Des onglets **« Signes qu'un enfant peut être harcelé »** et **« Signes qu'un enfant peut harceler »**.
- Des cases à cocher locales (non enregistrées), et un CTA en bas : « Plusieurs signaux cochés ? Faites le quiz » ou « Contactez l'établissement ».

### 7.7 Annuaire des partenaires (composant partagé)
- Une grille de cartes : nom, type (avec une icône), description, zone, badge « Gratuit » ou « Payant », boutons « Appeler » et « Écrire » (liens `tel:` et `mailto:` fictifs).
- Des filtres par type et une recherche par zone ou ville.
- Les numéros nationaux sont épinglés en haut (3018, 119 Allô Enfance en danger, e-Enfance).
- Côté établissement uniquement : un bouton « Orienter la famille vers ce partenaire », qui crée une action dans le dossier courant.

## 8. Jeu de données fictif (seed)

À créer dans `src/data/`. **Tous les noms sont fictifs.**

- **Établissement** : Collège Les Tilleuls (ville fictive), académie fictive.
- **Utilisateur établissement** : Mme Claire Martin, CPE et référente pHARe.
- **Parents** : M. Paul Durand (père de Léa) et Mme Sophie Bernard (mère de Tom).
- **Situation 1 : « Groupe de classe 5ᵉ B »**, ouverte, niveau élevé.
  - Dossier **Léa Durand** (5ᵉ B), *élève ciblée* : 4 faits sur 10 jours, dont 1 cyber de gravité 3 et 1 fait signalé par la famille « à valider », un quiz parent élevé, et 1 rendez-vous famille planifié.
  - Dossier **Tom Bernard** (5ᵉ B), *auteur présumé* : 2 faits, un entretien selon la méthode de la préoccupation partagée planifié, niveau modéré.
  - Dossier **Inès Moreau** (5ᵉ B), *témoin* : 1 fait, niveau faible.
- **Situation 2 : « Bousculades récréation 6ᵉ A »**, en suivi, niveau modéré, 1 dossier.
- **Situation 3 : « Moqueries 4ᵉ C »**, clôturée, avec des rappels anti-rechute J+30 et J+90 à venir.
- **Catalogue d'actions** : environ 20 actions réparties dans les catégories de la section 5.2.
- **Partenaires** : environ 10 (2 psychologues, 1 avocat spécialisé en droit des mineurs, 2 associations, 1 médiateur, 1 référent numérique, les numéros nationaux).
- **Rappels** : environ 8, dont 1 en retard et 2 aujourd'hui, pour que le tableau de bord soit vivant.

Les dates sont **relatives à la date du jour** (`subDays(new Date(), n)`), pour que la démo reste cohérente quel que soit le jour où elle est présentée.

## 9. Parcours de démo (correspondance avec les écrans)

| # | Étape (voir vision.md section 7) | Écran |
|---|---|---|
| 1 | Le parent consulte la checklist puis fait le quiz | `/parent/ressources` → `/parent/quiz` |
| 2 | Le parent signale un fait | `/parent/enfant/lea/signaler` |
| 3 | Le référent voit l'alerte | `/etablissement` (tableau de bord) |
| 4 | Il valide le fait et en ajoute un | `/etablissement/dossiers/lea/journal` |
| 5 | Il choisit les actions | `/etablissement/dossiers/lea/actions` |
| 6 | Il prépare le rendez-vous et exporte | `…/rdv` → `…/export` |
| 7 | Il consulte le dossier de l'auteur présumé | `/etablissement/dossiers/tom/actions` |
| 8 | Le parent voit le rendez-vous et les actions | `/parent/enfant/lea` |
| 9 | Clôture et anti-rechute | `…/actions` → modale de clôture |

**Astuce de démo** : un sélecteur de portail discret en bas à droite (« Vue démo : Établissement ⇄ Parent ») permet de passer d'un portail à l'autre sans repasser par la connexion.

## 10. Exigences transverses

- **Responsive** : le portail parents fonctionne de 360 px à l'ordinateur. Le portail établissement est optimisé à partir de 1024 px et reste utilisable sur tablette.
- **Accessibilité** : contraste AA, focus visible, libellés sur tous les champs, niveaux de risque indiqués par du texte et une icône en plus de la couleur, navigation au clavier dans le quiz.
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
9. Checklist, annuaire, préparation de rendez-vous, rappels, export PDF.
10. Finitions : sélecteur de vue démo, réinitialisation, responsive, test du parcours de la section 9 de bout en bout.

## 12. Définition de « terminé » pour la démo

- [ ] Le parcours de la section 9 se déroule sans rechargement ni erreur, de bout en bout.
- [ ] Un fait signalé côté parent apparaît bien côté établissement comme « À valider ».
- [ ] L'ajout d'un fait ou d'un quiz modifie le score de risque, et les raisons affichées se mettent à jour.
- [ ] Le dossier de l'auteur présumé propose des actions différentes de celui de l'élève ciblé.
- [ ] Aucune note interne ni aucun score n'est visible dans le portail parents.
- [ ] L'export s'imprime proprement en A4.
- [ ] « Réinitialiser la démo » restaure les données initiales.
