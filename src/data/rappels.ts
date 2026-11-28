import type { Rappel } from '../domain/types';
import { dans, ilYA } from './dates';

// 1 en retard, 2 aujourd'hui, le reste à venir — voir docs/frontend.md §8
export const creerRappels = (): Rappel[] => [
  { id: 'r1', dossierId: 'noah', date: ilYA(2), titre: 'Relancer la famille Petit après le RDV', type: 'relance_famille', fait: false, visibleFamille: false },
  { id: 'r2', dossierId: 'lea', date: dans(0, 14), titre: 'Valider le fait signalé par la famille', type: 'relance_famille', fait: false, visibleFamille: false },
  { id: 'r3', dossierId: 'tom', date: dans(0, 16), titre: "Préparer l'entretien avec Tom", type: 'rdv', fait: false, visibleFamille: false },
  { id: 'r4', dossierId: 'lea', date: dans(2, 17), titre: 'RDV avec la famille Durand', type: 'rdv', fait: false, visibleFamille: true },
  { id: 'r5', dossierId: 'noah', date: dans(4), titre: 'Point de contrôle surveillance cour', type: 'controle_rechute', fait: false, visibleFamille: false },
  { id: 'r6', dossierId: 'lea', date: dans(6), titre: 'Relancer le psychologue partenaire', type: 'relance_partenaire', fait: false, visibleFamille: false },
  { id: 'r7', dossierId: 'chloe', date: dans(10), titre: 'Contrôle anti-rechute J+30', type: 'controle_rechute', fait: false, visibleFamille: true },
  { id: 'r8', dossierId: 'chloe', date: dans(70), titre: 'Contrôle anti-rechute J+90', type: 'controle_rechute', fait: false, visibleFamille: true },
];
