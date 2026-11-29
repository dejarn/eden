import { calculerRisque } from '../domain/risque';
import type { DemoData } from '../domain/types';
import { creerActions } from './actions';
import { creerProgressions, creerRecommandationsModules } from './confiance';
import { etablissements } from './etablissements';
import { creerEleves } from './eleves';
import { creerFaits, creerNotes } from './faits';
import { creerQuizReponses } from './quizReponses';
import { creerRappels } from './rappels';
import { creerRendezVous } from './rendezvous';
import { creerRdvPros, creerRecommandations } from './rendezvousPro';
import { creerDossiers, creerSituations } from './situations';

/** Génère un jeu de données neuf, avec des dates relatives à aujourd'hui. */
export function creerDonneesDemo(): DemoData {
  const faits = creerFaits();
  const quizReponses = creerQuizReponses();
  const dossiers = creerDossiers().map((d) => {
    const r = calculerRisque(d, faits, quizReponses);
    return { ...d, scoreRisque: r.score, niveauRisque: r.niveau, raisonsRisque: r.raisons };
  });

  return {
    etablissements,
    eleves: creerEleves(),
    situations: creerSituations(),
    dossiers,
    faits,
    notes: creerNotes(),
    rendezVous: creerRendezVous(),
    rappels: creerRappels(),
    actions: creerActions(),
    quizReponses,
    rdvPros: creerRdvPros(),
    recommandations: creerRecommandations(),
    progressionsConfiance: creerProgressions(),
    recommandationsModules: creerRecommandationsModules(),
  };
}
