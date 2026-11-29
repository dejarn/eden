// Analyse du questionnaire de repérage — docs/frontend.md §5.4 et §7.5
import { LIBELLE_LIEU, quizQuestions } from '../data/quiz';
import type { ContexteQuiz, DomaineSignes, NiveauRisque, QuizQuestion } from './types';

export function niveauDepuisScore(score: number): NiveauRisque {
  if (score >= 65) return 'eleve';
  if (score >= 35) return 'modere';
  return 'faible';
}

export type IntensiteDomaine = 'aucun' | 'leger' | 'marque' | 'fort';

export const LIBELLE_INTENSITE: Record<IntensiteDomaine, string> = {
  aucun: 'Pas de signe',
  leger: 'Signes légers',
  marque: 'Signes marqués',
  fort: 'Signes très marqués',
};

/** Libellés courts des domaines, dans l'ordre d'affichage du profil. */
export const LIBELLE_DOMAINE: Record<DomaineSignes, string> = {
  emotionnel: 'Humeur et comportement',
  scolaire: 'Vie scolaire',
  social: 'Relations',
  physique: 'Corps et affaires',
  numerique: 'Numérique',
};
const DOMAINES = Object.keys(LIBELLE_DOMAINE) as DomaineSignes[];

export function intensiteDepuisScore(score: number): IntensiteDomaine {
  if (score >= 75) return 'fort';
  if (score >= 50) return 'marque';
  if (score >= 25) return 'leger';
  return 'aucun';
}

export interface AnalyseQuiz {
  score: number;
  niveau: NiveauRisque;
  /** Profil par domaine, score 0–100 (jamais affiché côté famille). */
  domaines: { domaine: DomaineSignes; score: number; intensite: IntensiteDomaine }[];
  /** Questions d'alerte déclenchées. */
  alertes: QuizQuestion[];
  /** Questions qui ont obtenu « Souvent » ou « Très souvent ». */
  signesNets: QuizQuestion[];
  /** Ce qui oriente le résultat, dans l'ordre d'importance. */
  raisons: string[];
}

const pondere = (qs: QuizQuestion[], reponses: Record<string, number>) => {
  const max = qs.reduce((s, q) => s + 3 * q.poids, 0);
  return max === 0 ? 0 : (qs.reduce((s, q) => s + (reponses[q.id] ?? 0) * q.poids, 0) / max) * 100;
};

const liste = (mots: string[]) => mots.map((m) => m.toLowerCase()).join(', ');

/**
 * Score pondéré des réponses, ajusté par le contexte (durée, changement, lieux)
 * et par l'étendue des signes ; un signal d'alerte force le niveau « élevé ».
 */
export function analyserQuiz(reponses: Record<string, number>, contexte: ContexteQuiz, questions: QuizQuestion[] = quizQuestions): AnalyseQuiz {
  const raisons: string[] = [];
  const domaines = DOMAINES.map((domaine) => {
    const score = Math.round(pondere(questions.filter((q) => q.domaine === domaine), reponses));
    return { domaine, score, intensite: intensiteDepuisScore(score) };
  });

  const base = pondere(questions, reponses);
  let score = base;

  // Le contexte ne joue que s'il y a des signes : un questionnaire « Jamais » partout reste faible.
  if (base >= 20) {
    const marques = domaines.filter((d) => d.score >= 50).map((d) => LIBELLE_DOMAINE[d.domaine]);
    if (marques.length >= 3) {
      score += 10;
      raisons.push(`Signes marqués dans ${marques.length} domaines : ${liste(marques)}`);
    } else if (marques.length > 0) {
      raisons.push(`Signes marqués : ${liste(marques)}`);
    }

    if (contexte.duree === 'mois') {
      score *= 1.15;
      raisons.push('Signes présents depuis plus d’un mois');
    } else if (contexte.duree === 'semaines') {
      raisons.push('Signes présents depuis plusieurs semaines');
    } else if (contexte.duree === 'recent') {
      score *= 0.9;
    }

    if (contexte.changement === 'nouveau') {
      score += 8;
      raisons.push('Changement net par rapport à d’habitude');
    } else if (contexte.changement === 'habituel') {
      score *= 0.9;
    }

    if (contexte.lieux.length >= 2) {
      score += 10;
      raisons.push(`Signes dans plusieurs lieux de vie : ${liste(contexte.lieux.map((l) => LIBELLE_LIEU[l]))}`);
    }
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  let niveau = niveauDepuisScore(score);

  const alertes = questions.filter((q) => q.seuilAlerte !== undefined && (reponses[q.id] ?? 0) >= q.seuilAlerte);
  if (alertes.length > 0) {
    niveau = 'eleve';
    score = Math.max(score, 65);
    raisons.unshift(`Signal d’alerte : ${liste(alertes.map((q) => q.theme))}`);
  }

  const signesNets = questions.filter((q) => (reponses[q.id] ?? 0) >= 2);
  return { score, niveau, domaines, alertes, signesNets, raisons };
}
