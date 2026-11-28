import type { ActionCatalogue, ActionPlan } from '../domain/types';
import { dans, ilYA } from './dates';

// Référentiel d'actions inspiré du protocole pHARe.
// TODO : compléter jusqu'à environ 20 actions (docs/frontend.md §8)
export const actionsCatalogue: ActionCatalogue[] = [
  { id: 'a-securite', libelle: 'Mettre en sécurité l’élève', description: 'Désigner un adulte référent et renforcer la surveillance des lieux à risque.', roles: ['cible'], niveauMin: 'modere', categorie: 'securite' },
  { id: 'a-soutien', libelle: 'Entretien de soutien', description: 'Recueillir la parole de l’élève dans un cadre bienveillant.', roles: ['cible', 'temoin'], niveauMin: 'faible', categorie: 'entretien' },
  { id: 'a-mpp', libelle: 'Entretiens selon la méthode de la préoccupation partagée', description: 'Série d’entretiens individuels avec les auteurs présumés, sans accusation.', roles: ['auteur_presume'], niveauMin: 'faible', categorie: 'mpp' },
  { id: 'a-responsabilisation', libelle: 'Travail de responsabilisation', description: 'Faire réfléchir l’élève aux conséquences de ses actes.', roles: ['auteur_presume'], niveauMin: 'modere', categorie: 'entretien' },
  { id: 'a-famille-48h', libelle: 'Informer la famille sous 48 h', description: 'Contacter la famille et proposer un rendez-vous.', roles: ['cible', 'auteur_presume'], niveauMin: 'faible', categorie: 'famille' },
  { id: 'a-classe', libelle: 'Séance de sensibilisation en classe', description: 'Intervention sur le harcèlement et le rôle des témoins.', roles: ['cible', 'auteur_presume', 'temoin'], niveauMin: 'modere', categorie: 'classe' },
  { id: 'a-psy', libelle: 'Orienter vers un psychologue', description: 'Proposer à la famille un contact de l’annuaire.', roles: ['cible', 'auteur_presume'], niveauMin: 'eleve', categorie: 'partenaire' },
  { id: 'a-j15', libelle: 'Point de contrôle à J+15', description: 'Vérifier que la situation ne se reproduit pas.', roles: ['cible', 'auteur_presume'], niveauMin: 'faible', categorie: 'rechute' },
];

export const creerActions = (): ActionPlan[] => [
  { id: 'ap-lea1', dossierId: 'lea', catalogueId: 'a-famille-48h', libelle: 'Informer la famille sous 48 h', statut: 'faite', responsable: 'Mme Martin', echeance: ilYA(5), partageFamille: true },
  { id: 'ap-lea2', dossierId: 'lea', catalogueId: 'a-securite', libelle: 'Mettre en sécurité l’élève', statut: 'en_cours', responsable: 'Vie scolaire', echeance: dans(5), partageFamille: true },
  { id: 'ap1', dossierId: 'noah', catalogueId: 'a-securite', libelle: 'Mettre en sécurité l’élève', statut: 'en_cours', responsable: 'Vie scolaire', echeance: dans(7), partageFamille: true },
];
