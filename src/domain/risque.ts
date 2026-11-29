// Calcul simulé du score de risque — voir docs/frontend.md §5
import { differenceInDays, format, parseISO } from 'date-fns';
import { analyserQuiz, niveauDepuisScore } from './reperage';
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

  // Questionnaires : le dernier de la famille et le dernier de l'équipe, sur 60 jours (§5.4)
  const recents = quizReponses
    .filter((q) => q.eleveId === dossier.eleveId && differenceInDays(maintenant, parseISO(q.date)) <= 60)
    .sort((a, b) => b.date.localeCompare(a.date));
  const retenus = (['parent', 'personnel'] as const).map((r) => recents.find((q) => q.repondant === r)).filter((q): q is QuizReponse => !!q);

  let scoreQuiz = Math.max(0, ...retenus.map((q) => q.score));
  const raisonsQuiz: string[] = [];
  for (const q of retenus) {
    if (q.niveau === 'faible') continue;
    const qui = q.repondant === 'parent' ? 'la famille' : "l'équipe";
    raisonsQuiz.push(`Questionnaire rempli par ${qui} le ${format(parseISO(q.date), 'dd/MM')} : ${LIBELLE_NIVEAU[q.niveau].toLowerCase()}`);
  }
  if (retenus.length === 2) {
    const niveaux = retenus.map((q) => q.niveau);
    if (niveaux.every((n) => n !== 'faible')) {
      scoreQuiz = Math.min(100, scoreQuiz + 10);
      raisonsQuiz.push('La famille et l’équipe observent des signes concordants');
    } else if (niveaux.includes('eleve') && niveaux.includes('faible')) {
      raisonsQuiz.push('Regards différents entre la famille et l’équipe : à croiser lors d’un entretien');
    }
  }
  const alertes = [...new Set(retenus.flatMap((q) => analyserQuiz(q.reponses, q.contexte).alertes.map((a) => a.theme.toLowerCase())))];
  if (alertes.length > 0) raisonsQuiz.unshift(`Signal d’alerte au questionnaire : ${alertes.join(', ')}`);
  raisons.unshift(...raisonsQuiz);

  let score = Math.min(100, Math.round(scoreQuiz * 0.4 + scoreJournal * 0.6));
  let niveau = niveauDepuisScore(score);
  if (alertes.length > 0) {
    niveau = 'eleve';
    score = Math.max(score, 65);
  }

  if (dossier.alerteManuelle) {
    niveau = 'eleve';
    score = Math.max(score, 65);
    raisons.push(`Alerte levée manuellement par ${dossier.alerteManuelle.par} : ${dossier.alerteManuelle.motif}`);
  }

  return { score, niveau, raisons };
}

/** Libellé adouci affiché côté parent, jamais de score — §5.3 */
export function libelleParent(niveau: NiveauRisque): string {
  return niveau === 'faible' ? "Situation suivie par l'établissement" : 'Suivi renforcé en cours';
}
