// Questionnaire de repérage — docs/frontend.md §7.5
import type { ChangementSignes, DomaineSignes, DureeSignes, LieuSignes, QuizQuestion } from '../domain/types';

export const ECHELLE_REPONSES = ['Jamais', 'Parfois', 'Souvent', 'Très souvent'];

/**
 * 15 questions réparties dans les 5 domaines de la checklist.
 * Poids : 1 signe d'appel (peu spécifique), 2 signe net, 3 signe fort.
 * `seuilAlerte` : signal d'alerte, le niveau passe à « élevé » quel que soit le reste.
 */
export const quizQuestions: QuizQuestion[] = [
  // Humeur et comportement
  { id: 'q1', domaine: 'emotionnel', poids: 2, theme: 'Humeur', parent: 'Votre enfant semble-t-il triste, irritable ou anxieux sans raison apparente ?', personnel: "L'élève semble-t-il triste, irritable ou anxieux ?" },
  { id: 'q3', domaine: 'emotionnel', poids: 1, theme: 'Sommeil et fatigue', parent: 'Votre enfant a-t-il des troubles du sommeil ou des cauchemars ?', personnel: "L'élève paraît-il fatigué en classe ?" },
  { id: 'q12', domaine: 'emotionnel', poids: 2, theme: 'Estime de soi', parent: 'Votre enfant se dévalorise-t-il (« je suis nul », « personne ne m’aime ») ?', personnel: "L'élève tient-il des propos dévalorisants sur lui-même ?" },
  { id: 'q13', domaine: 'emotionnel', poids: 3, seuilAlerte: 1, theme: 'Propos sur la mort', parent: 'Votre enfant a-t-il dit qu’il voulait disparaître, mourir ou se faire du mal ?', personnel: "L'élève a-t-il parlé de disparaître, de mourir ou de se faire du mal ?" },
  // Vie scolaire
  { id: 'q2', domaine: 'scolaire', poids: 2, theme: 'Refus de l’école', parent: "Votre enfant refuse-t-il d'aller à l'école ou invente-t-il des prétextes ?", personnel: "L'élève est-il souvent absent ou en retard sans raison claire ?" },
  { id: 'q7', domaine: 'scolaire', poids: 1, theme: 'Résultats', parent: 'Les résultats scolaires de votre enfant ont-ils baissé ?', personnel: "Les résultats de l'élève ont-ils baissé récemment ?" },
  { id: 'q9', domaine: 'scolaire', poids: 2, theme: 'Évitement', parent: 'Votre enfant a-t-il changé de trajet ou demande-t-il à être accompagné ?', personnel: "L'élève évite-t-il certains lieux (cour, toilettes, cantine) ?" },
  // Relations
  { id: 'q5', domaine: 'social', poids: 2, theme: 'Isolement', parent: 'Votre enfant parle-t-il moins de ses amis ou ne sort-il plus ?', personnel: "L'élève est-il souvent seul pendant les pauses ?" },
  { id: 'q10', domaine: 'social', poids: 3, theme: 'Moqueries', parent: 'Votre enfant mentionne-t-il des surnoms ou moqueries ?', personnel: "Avez-vous entendu des moqueries visant l'élève ?" },
  { id: 'q14', domaine: 'social', poids: 2, theme: 'Mise à l’écart', parent: 'Votre enfant n’est-il plus invité (anniversaires, sorties) ?', personnel: "L'élève est-il mis à l'écart des jeux ou des travaux de groupe ?" },
  // Corps et affaires
  { id: 'q8', domaine: 'physique', poids: 1, theme: 'Maux physiques', parent: 'Votre enfant se plaint-il de maux de ventre ou de tête, surtout le matin ?', personnel: "L'élève va-t-il souvent à l'infirmerie ?" },
  { id: 'q4', domaine: 'physique', poids: 2, theme: 'Affaires', parent: 'Votre enfant rentre-t-il avec des affaires abîmées ou perdues ?', personnel: "Les affaires de l'élève sont-elles abîmées ou disparaissent-elles ?" },
  { id: 'q11', domaine: 'physique', poids: 3, seuilAlerte: 2, theme: 'Blessures', parent: 'Votre enfant a-t-il des marques ou blessures inexpliquées ?', personnel: "L'élève présente-t-il des marques ou blessures inexpliquées ?" },
  // Numérique
  { id: 'q6', domaine: 'numerique', poids: 2, theme: 'Réaction au téléphone', parent: 'Votre enfant réagit-il mal en consultant son téléphone ou les réseaux sociaux ?', personnel: "L'élève évoque-t-il des messages ou publications blessants ?" },
  { id: 'q15', domaine: 'numerique', poids: 3, theme: 'Contenus en ligne', parent: 'Votre enfant cache-t-il son écran, supprime-t-il des comptes ou change-t-il de pseudo ?', personnel: "Avez-vous connaissance de contenus moqueurs visant l'élève en ligne (photos, groupes) ?" },
];

/** Étapes du questionnaire (le contexte forme la dernière étape). */
export const ETAPES_QUIZ: { titre: string; domaines: DomaineSignes[] }[] = [
  { titre: 'Humeur et comportement', domaines: ['emotionnel'] },
  { titre: 'Vie scolaire et relations', domaines: ['scolaire', 'social'] },
  { titre: 'Corps, affaires et numérique', domaines: ['physique', 'numerique'] },
];

export const OPTIONS_DUREE: { valeur: DureeSignes; libelle: string }[] = [
  { valeur: 'recent', libelle: 'Moins de 2 semaines' },
  { valeur: 'semaines', libelle: 'De 2 semaines à 1 mois' },
  { valeur: 'mois', libelle: 'Plus d’un mois' },
  { valeur: 'inconnu', libelle: 'Je ne sais pas' },
];

export const OPTIONS_CHANGEMENT: { valeur: ChangementSignes; libelle: string }[] = [
  { valeur: 'nouveau', libelle: 'Oui, c’est nouveau' },
  { valeur: 'habituel', libelle: 'Non, c’était déjà le cas' },
  { valeur: 'inconnu', libelle: 'Je ne sais pas' },
];

export const LIBELLE_LIEU: Record<LieuSignes, string> = {
  etablissement: 'À l’établissement',
  trajets: 'Sur les trajets',
  en_ligne: 'En ligne',
  activites: 'Pendant les activités extrascolaires',
};
