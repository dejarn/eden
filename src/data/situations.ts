import type { Dossier, Situation } from '../domain/types';
import { ilYA } from './dates';

export const creerSituations = (): Situation[] => [
  { id: 'sit-5b', etablissementId: 'etab-tilleuls', titre: 'Groupe de classe 5e B', dateOuverture: ilYA(9), statut: 'ouverte', dossierIds: ['lea', 'tom', 'ines'] },
  { id: 'sit-6a', etablissementId: 'etab-tilleuls', titre: 'Bousculades récréation 6e A', dateOuverture: ilYA(14), statut: 'en_suivi', dossierIds: ['noah'] },
  { id: 'sit-4c', etablissementId: 'etab-tilleuls', titre: 'Moqueries 4e C', dateOuverture: ilYA(75), statut: 'cloturee', dossierIds: ['chloe'] },
];

/**
 * Dossiers élèves. Le score et le niveau sont recalculés au chargement
 * (voir data/index.ts), les valeurs ci-dessous ne sont que des valeurs initiales.
 * Pour simplifier la démo, l'id du dossier est celui de l'élève.
 */
export const creerDossiers = (): Dossier[] => [
  { id: 'lea', eleveId: 'lea', situationId: 'sit-5b', role: 'cible', niveauRisque: 'faible', scoreRisque: 0, raisonsRisque: [], referentId: 'u-martin' },
  { id: 'tom', eleveId: 'tom', situationId: 'sit-5b', role: 'auteur_presume', niveauRisque: 'faible', scoreRisque: 0, raisonsRisque: [], referentId: 'u-martin' },
  { id: 'ines', eleveId: 'ines', situationId: 'sit-5b', role: 'temoin', niveauRisque: 'faible', scoreRisque: 0, raisonsRisque: [], referentId: 'u-martin' },
  { id: 'noah', eleveId: 'noah', situationId: 'sit-6a', role: 'cible', niveauRisque: 'faible', scoreRisque: 0, raisonsRisque: [], referentId: 'u-martin' },
  { id: 'chloe', eleveId: 'chloe', situationId: 'sit-4c', role: 'cible', niveauRisque: 'faible', scoreRisque: 0, raisonsRisque: [], referentId: 'u-martin' },
];
