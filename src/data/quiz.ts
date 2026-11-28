import type { QuizQuestion, QuizReponse } from '../domain/types';
import { ilYA } from './dates';

export const ECHELLE_REPONSES = ['Jamais', 'Parfois', 'Souvent', 'Très souvent'];

export const quizQuestions: QuizQuestion[] = [
  { id: 'q1', theme: 'Humeur', parent: 'Votre enfant semble-t-il triste, irritable ou anxieux sans raison apparente ?', personnel: "L'élève semble-t-il triste, irritable ou anxieux ?" },
  { id: 'q2', theme: 'École', parent: "Votre enfant refuse-t-il d'aller à l'école ou invente-t-il des prétextes ?", personnel: "L'élève est-il souvent absent ou en retard sans raison claire ?" },
  { id: 'q3', theme: 'Sommeil', parent: 'Votre enfant a-t-il des troubles du sommeil ou des cauchemars ?', personnel: "L'élève paraît-il fatigué en classe ?" },
  { id: 'q4', theme: 'Affaires', parent: 'Votre enfant rentre-t-il avec des affaires abîmées ou perdues ?', personnel: "Les affaires de l'élève sont-elles abîmées ou disparaissent-elles ?" },
  { id: 'q5', theme: 'Isolement', parent: 'Votre enfant parle-t-il moins de ses amis ou ne sort-il plus ?', personnel: "L'élève est-il souvent seul pendant les pauses ?" },
  { id: 'q6', theme: 'Numérique', parent: 'Votre enfant réagit-il mal en consultant son téléphone ou les réseaux sociaux ?', personnel: "L'élève évoque-t-il des messages ou publications blessants ?" },
  { id: 'q7', theme: 'Résultats', parent: 'Les résultats scolaires de votre enfant ont-ils baissé ?', personnel: "Les résultats de l'élève ont-ils baissé récemment ?" },
  { id: 'q8', theme: 'Corps', parent: 'Votre enfant se plaint-il de maux de ventre ou de tête, surtout le matin ?', personnel: "L'élève va-t-il souvent à l'infirmerie ?" },
  { id: 'q9', theme: 'Trajets', parent: 'Votre enfant a-t-il changé de trajet ou demande-t-il à être accompagné ?', personnel: "L'élève évite-t-il certains lieux (cour, toilettes, cantine) ?" },
  { id: 'q10', theme: 'Moqueries', parent: 'Votre enfant mentionne-t-il des surnoms ou moqueries ?', personnel: "Avez-vous entendu des moqueries visant l'élève ?" },
  { id: 'q11', theme: 'Blessures', parent: 'Votre enfant a-t-il des marques ou blessures inexpliquées ?', personnel: "L'élève présente-t-il des marques ou blessures inexpliquées ?" },
  { id: 'q12', theme: 'Estime de soi', parent: 'Votre enfant se dévalorise-t-il (« je suis nul », « personne ne m’aime ») ?', personnel: "L'élève tient-il des propos dévalorisants sur lui-même ?" },
];

export const creerQuizReponses = (): QuizReponse[] => [
  { id: 'qr1', eleveId: 'lea', repondant: 'parent', date: ilYA(2), reponses: {}, score: 80, niveau: 'eleve' },
  { id: 'qr2', eleveId: 'tom', repondant: 'personnel', date: ilYA(4), reponses: {}, score: 60, niveau: 'modere' },
];
