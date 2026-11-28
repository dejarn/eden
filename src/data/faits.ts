import type { Fait, NoteInterne } from '../domain/types';
import { ilYA } from './dates';

// TODO : compléter le journal selon docs/frontend.md §8
export const creerFaits = (): Fait[] => [
  // --- Léa (élève ciblée) : 4 faits en 10 jours, dont 1 cyber grave et 1 signalé par la famille
  { id: 'f1', dossierId: 'lea', date: ilYA(9), lieu: 'Cour de récréation', nature: 'verbal', gravite: 1, description: 'Surnom moqueur répété par plusieurs élèves, entendu par un surveillant.', source: 'personnel', visibilite: 'interne', statut: 'valide', auteurSaisie: 'Vie scolaire' },
  { id: 'f2', dossierId: 'lea', date: ilYA(6), lieu: 'Cantine', nature: 'exclusion', gravite: 2, description: 'Léa mange seule ; ses camarades déplacent leurs plateaux quand elle arrive.', source: 'personnel', visibilite: 'partage', statut: 'valide', auteurSaisie: 'Mme Martin' },
  { id: 'f3', dossierId: 'lea', date: ilYA(3), lieu: 'En ligne (réseau social)', nature: 'cyber', gravite: 3, description: 'Photo de Léa détournée et diffusée sur un groupe de classe, avec des commentaires insultants.', source: 'temoin', temoins: ['Inès M.'], visibilite: 'interne', statut: 'valide', auteurSaisie: 'Mme Martin' },
  { id: 'f4', dossierId: 'lea', date: ilYA(1, 19), lieu: 'En ligne (groupe de classe)', nature: 'cyber', gravite: 2, description: 'Messages moqueurs sur un groupe de classe, captures d’écran disponibles.', source: 'famille', piecesJointes: [{ nom: 'captures.pdf', type: 'pdf' }], visibilite: 'partage', statut: 'a_valider', auteurSaisie: 'M. Durand' },

  // --- Tom (auteur présumé)
  { id: 'f5', dossierId: 'tom', date: ilYA(6), lieu: 'Cantine', nature: 'verbal', gravite: 2, description: 'Propos dévalorisants adressés à une camarade.', source: 'personnel', visibilite: 'interne', statut: 'valide', auteurSaisie: 'Vie scolaire' },
  { id: 'f6', dossierId: 'tom', date: ilYA(3), lieu: 'Couloir', nature: 'physique', gravite: 1, description: 'Bousculade volontaire signalée par un enseignant.', source: 'personnel', visibilite: 'interne', statut: 'valide', auteurSaisie: 'M. Roux' },

  // --- Inès (témoin)
  { id: 'f7', dossierId: 'ines', date: ilYA(3), lieu: 'En ligne', nature: 'cyber', gravite: 1, description: 'A signalé la diffusion de la photo à la vie scolaire.', source: 'eleve', visibilite: 'interne', statut: 'valide', auteurSaisie: 'Mme Martin' },

  // --- Noah (situation 6e A)
  { id: 'f8', dossierId: 'noah', date: ilYA(13), lieu: 'Cour', nature: 'physique', gravite: 2, description: 'Bousculé à plusieurs reprises près du préau.', source: 'personnel', visibilite: 'partage', statut: 'valide', auteurSaisie: 'Vie scolaire' },
  { id: 'f9', dossierId: 'noah', date: ilYA(8), lieu: 'Cour', nature: 'physique', gravite: 2, description: 'Sac jeté au sol, affaires piétinées.', source: 'personnel', visibilite: 'partage', statut: 'valide', auteurSaisie: 'Vie scolaire' },
  { id: 'f10', dossierId: 'noah', date: ilYA(4), lieu: 'Cour', nature: 'physique', gravite: 2, description: 'Nouvelle bousculade, sans blessure.', source: 'personnel', visibilite: 'partage', statut: 'valide', auteurSaisie: 'Vie scolaire' },

  // --- Chloé (situation clôturée)
  { id: 'f11', dossierId: 'chloe', date: ilYA(70), lieu: 'Salle de classe', nature: 'verbal', gravite: 2, description: 'Moqueries répétées pendant les cours.', source: 'personnel', visibilite: 'partage', statut: 'valide', auteurSaisie: 'Mme Martin' },
];

export const creerNotes = (): NoteInterne[] => [
  { id: 'n1', dossierId: 'lea', date: ilYA(3), auteur: 'Mme Martin', texte: "Léa semble très affectée. Prévoir un point avec l'infirmière avant le RDV famille." },
];
