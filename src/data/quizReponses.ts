import { analyserQuiz } from '../domain/reperage';
import type { ContexteQuiz, QuizReponse } from '../domain/types';
import { ilYA } from './dates';

// Réponses de démo (§8). Le score et le niveau sont calculés par analyserQuiz, comme pour un questionnaire rempli à l'écran.
const reponse = (id: string, eleveId: string, repondant: QuizReponse['repondant'], date: string, reponses: Record<string, number>, contexte: ContexteQuiz): QuizReponse => {
  const { score, niveau } = analyserQuiz(reponses, contexte);
  return { id, eleveId, repondant, date, reponses, contexte, score, niveau };
};

export const creerQuizReponses = (): QuizReponse[] => [
  // Léa, par sa famille : préoccupation élevée (signes dans 4 domaines, à l'établissement et en ligne)
  reponse('qr1', 'lea', 'parent', ilYA(2), { q1: 3, q3: 2, q12: 2, q13: 0, q2: 3, q7: 2, q9: 2, q5: 3, q10: 2, q14: 2, q8: 3, q4: 1, q11: 0, q6: 3, q15: 2 }, { duree: 'semaines', changement: 'nouveau', lieux: ['etablissement', 'en_ligne'] }),
  // Léa, par la vie scolaire : préoccupation modérée, concordante avec la famille
  reponse('qr3', 'lea', 'personnel', ilYA(5), { q1: 2, q3: 1, q12: 1, q13: 0, q2: 1, q7: 1, q9: 2, q5: 2, q10: 2, q14: 2, q8: 1, q4: 0, q11: 0, q6: 0, q15: 0 }, { duree: 'semaines', changement: 'nouveau', lieux: ['etablissement'] }),
  // Tom, par l'équipe : préoccupation modérée
  reponse('qr2', 'tom', 'personnel', ilYA(4), { q1: 3, q3: 2, q12: 1, q13: 0, q2: 3, q7: 3, q9: 0, q5: 2, q10: 0, q14: 2, q8: 0, q4: 0, q11: 0, q6: 2, q15: 0 }, { duree: 'mois', changement: 'nouveau', lieux: ['etablissement'] }),
];
