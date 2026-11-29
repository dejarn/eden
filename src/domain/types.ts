// Modèle de données de la maquette — voir docs/frontend.md §4

export type Role = 'cible' | 'auteur_presume' | 'temoin';
export type NiveauRisque = 'faible' | 'modere' | 'eleve';
export type Visibilite = 'interne' | 'partage';
export type NatureFait = 'verbal' | 'physique' | 'cyber' | 'exclusion' | 'materiel' | 'autre';
export type SourceFait = 'personnel' | 'famille' | 'eleve' | 'temoin';
export type Portail = 'etablissement' | 'parent';

export interface Etablissement {
  id: string;
  nom: string;
  type: 'college' | 'lycee' | 'ecole';
  ville: string;
  academie: string;
}

export interface Utilisateur {
  id: string;
  prenom: string;
  nom: string;
  civilite: string;
  fonction?: string;
}

export interface Eleve {
  id: string;
  etablissementId: string;
  prenom: string;
  nom: string;
  classe: string;
  dateNaissance: string;
  parentIds: string[];
}

export interface Situation {
  id: string;
  etablissementId: string;
  titre: string;
  dateOuverture: string;
  statut: 'ouverte' | 'en_suivi' | 'cloturee';
  dossierIds: string[];
}

export interface Dossier {
  id: string;
  eleveId: string;
  situationId: string;
  role: Role;
  niveauRisque: NiveauRisque;
  scoreRisque: number; // 0–100
  raisonsRisque: string[];
  alerteManuelle?: { par: string; date: string; motif: string };
  referentId: string;
}

export interface Fait {
  id: string;
  dossierId: string;
  date: string; // ISO
  lieu: string;
  nature: NatureFait;
  gravite: 1 | 2 | 3; // 1 = mineur, 3 = grave
  description: string;
  source: SourceFait;
  temoins?: string[];
  piecesJointes?: { nom: string; type: string }[];
  visibilite: Visibilite;
  statut: 'valide' | 'a_valider'; // un fait signalé par la famille est « à valider »
  auteurSaisie: string;
}

/** Jamais visible côté parent. */
export interface NoteInterne {
  id: string;
  dossierId: string;
  date: string;
  auteur: string;
  texte: string;
}

export interface RendezVous {
  id: string;
  dossierId: string;
  date: string;
  type: 'famille' | 'eleve' | 'equipe' | 'partenaire';
  participants: string[];
  pointsAAborder: string[];
  compteRendu?: string;
  partageFamille: boolean;
  annule?: boolean;
}

/** Rendez-vous pris par la famille auprès d’un partenaire — docs/frontend.md §7.4 g. */
export interface RdvProfessionnel {
  id: string;
  parentId: string;
  eleveId: string;
  partenaireId: string;
  date: string; // créneau choisi
  motif: string;
  note?: string;
  statut: 'confirme' | 'annule'; // « passé » se déduit de la date
}

/** L’établissement oriente la famille vers un partenaire — docs/frontend.md §7.7. */
export interface Recommandation {
  id: string;
  dossierId: string;
  partenaireId: string;
  date: string;
  par: string;
  message?: string;
}

export interface QuestionFaq {
  id: string;
  question: string;
  reponse: string;
}

export interface Rappel {
  id: string;
  dossierId: string;
  date: string;
  titre: string;
  type: 'rdv' | 'controle_rechute' | 'relance_famille' | 'relance_partenaire';
  fait: boolean;
  visibleFamille: boolean;
}

export type CategorieAction = 'securite' | 'entretien' | 'mpp' | 'famille' | 'classe' | 'partenaire' | 'rechute';

/** Référentiel d'actions proposées selon le rôle et le niveau de préoccupation. */
export interface ActionCatalogue {
  id: string;
  libelle: string;
  description: string;
  roles: Role[];
  niveauMin: NiveauRisque;
  categorie: CategorieAction;
}

/** Action affectée à un dossier. */
export interface ActionPlan {
  id: string;
  dossierId: string;
  catalogueId: string;
  libelle: string;
  statut: 'suggeree' | 'a_faire' | 'en_cours' | 'faite';
  responsable: string;
  echeance: string;
  partageFamille: boolean;
}

export interface Partenaire {
  id: string;
  nom: string;
  type: 'psychologue' | 'avocat' | 'association' | 'mediateur' | 'numerique' | 'medical' | 'national';
  description: string;
  zone: string;
  telephone: string;
  email?: string;
  site?: string;
  gratuit: boolean;
  adresse?: string;
  /** Réservable dans « Prendre rendez-vous » (portail parents). */
  rdvEnLigne: boolean;
}

/** Domaine de signes : partagé par la checklist et le questionnaire (§7.5, §7.6). */
export type DomaineSignes = 'physique' | 'scolaire' | 'emotionnel' | 'social' | 'numerique';

export interface QuizQuestion {
  id: string;
  domaine: DomaineSignes;
  theme: string;
  parent: string; // formulation « Votre enfant… »
  personnel: string; // formulation « L'élève… »
  /** Poids dans le score : 1 signe d'appel, 2 signe net, 3 signe fort. */
  poids: 1 | 2 | 3;
  /** Signal d'alerte : une réponse ≥ ce seuil fait passer le niveau à « élevé ». */
  seuilAlerte?: number;
}

export type DureeSignes = 'recent' | 'semaines' | 'mois' | 'inconnu';
export type ChangementSignes = 'nouveau' | 'habituel' | 'inconnu';
export type LieuSignes = 'etablissement' | 'trajets' | 'en_ligne' | 'activites';

export interface ContexteQuiz {
  duree: DureeSignes;
  changement: ChangementSignes;
  lieux: LieuSignes[];
}

export interface QuizReponse {
  id: string;
  eleveId: string;
  repondant: 'parent' | 'personnel';
  date: string;
  reponses: Record<string, number>; // 0–3 par question
  contexte: ContexteQuiz;
  score: number; // 0–100
  niveau: NiveauRisque;
}

export interface SignalChecklist {
  id: string;
  categorie: DomaineSignes;
  cote: 'cible' | 'auteur';
  libelle: string;
  /** Exemple concret, affiché sous le libellé. */
  exemple?: string;
  /** Question du questionnaire qui évalue ce signe. */
  questionId?: string;
  /** Signe qui demande d'agir sans attendre. */
  urgent?: boolean;
}

// ---------- Parcours « Reprendre confiance » (portail parents, §7.4 j) ----------

export interface EtapeModule {
  id: string;
  titre: string;
  format: 'lire' | 'exercice' | 'defi';
  dureeMin: number;
  texte: string[];
  /** Liste à puces sous le texte. */
  points?: string[];
  /** Choix à cocher pendant l'exercice (non enregistrés). */
  choix?: { consigne: string; options: string[] };
}

export interface ModuleConfiance {
  id: string;
  titre: string;
  theme: 'emotions' | 'affirmation' | 'liens' | 'numerique' | 'reussites' | 'parent';
  public: 'ensemble' | 'enfant' | 'parent';
  resume: string;
  etapes: EtapeModule[];
}

/** Progression d'un enfant dans un parcours. Privée à la famille : jamais lue côté établissement. */
export interface ProgressionModule {
  id: string;
  eleveId: string;
  moduleId: string;
  etapesFaites: string[];
  dateMaj: string;
}

/** L'établissement suggère un parcours à la famille. */
export interface RecommandationModule {
  id: string;
  dossierId: string;
  moduleId: string;
  date: string;
  par: string;
  message?: string;
}

/** Données modifiables pendant la démo (persistées dans localStorage). */
export interface DemoData {
  etablissements: Etablissement[];
  eleves: Eleve[];
  situations: Situation[];
  dossiers: Dossier[];
  faits: Fait[];
  notes: NoteInterne[];
  rendezVous: RendezVous[];
  rappels: Rappel[];
  actions: ActionPlan[];
  quizReponses: QuizReponse[];
  rdvPros: RdvProfessionnel[];
  recommandations: Recommandation[];
  progressionsConfiance: ProgressionModule[];
  recommandationsModules: RecommandationModule[];
}
