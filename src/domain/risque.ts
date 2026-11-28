// Calcul simulé du score de risque — voir docs/frontend.md §5
import { differenceInDays, format, parseISO } from 'date-fns';
import type { Dossier, Fait, NiveauRisque, QuizReponse } from './types';

export interface ResultatRisque {
  score: number;
  niveau: NiveauRisque;
  raisons: string[];
}

export const LIBELLE_NIVEAU: Record<NiveauRisque, string> = {
  faible: 'Préoccupation faible',
  modere: 'Préoccupation modérée',
  eleve: 'Préoccupation élevée',
};

export function niveauDepuisScore(score: number): NiveauRisque {
  if (score >= 65) return 'eleve';
  if (score >= 35) return 'modere';
  return 'faible';
}

export function calculerRisque(
  dossier: Dossier,
  faits: Fait[],
  quizReponses: QuizReponse[],
  maintenant: Date = new Date(),
): ResultatRisque {
  const raisons: string[] = [];
  const age = (f: Fait) => differenceInDays(maintenant, parseISO(f.date));

  const valides = faits.filter((f) => f.dossierId === dossier.id && f.statut === 'valide');
  const sur30j = valides.filter((f) => age(f) <= 30);
  const sur15j = sur30j.filter((f) => age(f) <= 15);

  let scoreJournal = sur30j.reduce((s, f) => s + f.gravite * 10, 0);
  if (sur15j.length >= 3) {
    scoreJournal += 15;
    raisons.push(`${sur15j.length} faits en 15 jours`);
  }
  if (sur30j.some((f) => f.nature === 'cyber')) {
    scoreJournal += 10;
    raisons.push('Au moins un fait de cyberharcèlement');
  }
  if (sur30j.some((f) => f.gravite === 3)) {
    scoreJournal += 20;
    raisons.push('Au moins un fait grave');
  }

  const dernierQuiz = quizReponses
    .filter((q) => q.eleveId === dossier.eleveId)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
  const scoreQuiz = dernierQuiz?.score ?? 0;
  if (dernierQuiz && dernierQuiz.niveau !== 'faible') {
    const qui = dernierQuiz.repondant === 'parent' ? 'la famille' : "l'équipe";
    raisons.unshift(
      `Questionnaire rempli par ${qui} le ${format(parseISO(dernierQuiz.date), 'dd/MM')} : ${LIBELLE_NIVEAU[dernierQuiz.niveau].toLowerCase()}`,
    );
  }

  let score = Math.min(100, Math.round(scoreQuiz * 0.4 + scoreJournal * 0.6));
  let niveau = niveauDepuisScore(score);

  if (dossier.alerteManuelle) {
    niveau = 'eleve';
    score = Math.max(score, 65);
    raisons.push(`Alerte levée manuellement par ${dossier.alerteManuelle.par} : ${dossier.alerteManuelle.motif}`);
  }

  return { score, niveau, raisons };
}

/** Score du quiz (réponses 0–3) ramené sur 100. */
export function scoreQuiz(reponses: Record<string, number>, nbQuestions: number): number {
  const total = Object.values(reponses).reduce((s, v) => s + v, 0);
  return nbQuestions === 0 ? 0 : Math.round((total / (nbQuestions * 3)) * 100);
}

/** Libellé adouci affiché côté parent, jamais de score — §5.3 */
export function libelleParent(niveau: NiveauRisque): string {
  return niveau === 'faible' ? "Situation suivie par l'établissement" : 'Suivi renforcé en cours';
}
