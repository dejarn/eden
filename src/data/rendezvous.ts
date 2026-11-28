import type { RendezVous } from '../domain/types';
import { dans, ilYA } from './dates';

export const creerRendezVous = (): RendezVous[] => [
  { id: 'rdv0', dossierId: 'lea', date: ilYA(6, 17), type: 'famille', participants: ['Mme Martin', 'M. Durand'], pointsAAborder: ['Premier échange'], compteRendu: 'Premier échange avec M. Durand. La vie scolaire renforce la surveillance à la cantine.', partageFamille: true },
  { id: 'rdv1', dossierId: 'lea', date: dans(2, 17), type: 'famille', participants: ['Mme Martin', 'M. Durand'], pointsAAborder: ['Faits récents', 'Mesures de mise en sécurité', 'Accompagnement psychologique'], partageFamille: true },
  { id: 'rdv2', dossierId: 'tom', date: dans(1, 11), type: 'eleve', participants: ['Mme Martin', 'Tom Bernard'], pointsAAborder: ['Entretien selon la méthode de la préoccupation partagée'], partageFamille: false },
  { id: 'rdv3', dossierId: 'noah', date: ilYA(5, 16), type: 'famille', participants: ['Mme Martin', 'Famille Petit'], pointsAAborder: ['Point de situation'], compteRendu: 'La famille est rassurée par la surveillance renforcée.', partageFamille: true },
];
