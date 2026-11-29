import type { ActionCatalogue, ActionPlan } from '../domain/types';
import { dans, ilYA } from './dates';

// Référentiel d'actions proposées selon le rôle et le niveau de préoccupation.
export const actionsCatalogue: ActionCatalogue[] = [
  { id: 'a-securite', libelle: 'Mettre en sécurité l’élève', description: 'Désigner un adulte référent et renforcer la surveillance des lieux à risque.', roles: ['cible'], niveauMin: 'modere', categorie: 'securite' },
  { id: 'a-soutien', libelle: 'Entretien de soutien', description: 'Recueillir la parole de l’élève dans un cadre bienveillant.', roles: ['cible', 'temoin'], niveauMin: 'faible', categorie: 'entretien' },
  { id: 'a-mpp', libelle: 'Entretiens selon la méthode de la préoccupation partagée', description: 'Série d’entretiens individuels avec les auteurs présumés, sans accusation.', roles: ['auteur_presume'], niveauMin: 'faible', categorie: 'mpp' },
  { id: 'a-responsabilisation', libelle: 'Travail de responsabilisation', description: 'Faire réfléchir l’élève aux conséquences de ses actes.', roles: ['auteur_presume'], niveauMin: 'modere', categorie: 'entretien' },
  { id: 'a-famille-48h', libelle: 'Informer la famille sous 48 h', description: 'Contacter la famille et proposer un rendez-vous.', roles: ['cible', 'auteur_presume'], niveauMin: 'faible', categorie: 'famille' },
  { id: 'a-classe', libelle: 'Séance de sensibilisation en classe', description: 'Intervention sur le harcèlement et le rôle des témoins.', roles: ['cible', 'auteur_presume', 'temoin'], niveauMin: 'modere', categorie: 'classe' },
  { id: 'a-psy', libelle: 'Orienter vers un psychologue', description: 'Proposer à la famille un contact de l’annuaire.', roles: ['cible', 'auteur_presume'], niveauMin: 'eleve', categorie: 'partenaire' },
  { id: 'a-surveillance', libelle: 'Renforcer la surveillance des lieux à risque', description: 'Cour, couloirs, toilettes, cantine : informer la vie scolaire des moments sensibles.', roles: ['cible'], niveauMin: 'modere', categorie: 'securite' },
  { id: 'a-amenagement', libelle: 'Aménager la place en classe ou les déplacements', description: 'Éloigner l’élève des auteurs présumés et sécuriser les trajets entre les cours.', roles: ['cible'], niveauMin: 'eleve', categorie: 'securite' },
  { id: 'a-protection-temoin', libelle: 'Protéger le témoin de représailles', description: 'Garantir la confidentialité de sa parole et rester attentif à son isolement.', roles: ['temoin'], niveauMin: 'modere', categorie: 'securite' },
  { id: 'a-infirmiere', libelle: 'Point avec l’infirmière scolaire', description: 'Évaluer le retentissement sur la santé (sommeil, plaintes physiques, anxiété).', roles: ['cible'], niveauMin: 'modere', categorie: 'entretien' },
  { id: 'a-temoignage', libelle: 'Recueillir le témoignage', description: 'Entretien individuel pour comprendre ce que l’élève a vu ou entendu.', roles: ['temoin'], niveauMin: 'faible', categorie: 'entretien' },
  { id: 'a-suivi-comportement', libelle: 'Suivi du comportement', description: 'Points réguliers avec l’élève et l’équipe pédagogique pendant quelques semaines.', roles: ['auteur_presume'], niveauMin: 'faible', categorie: 'entretien' },
  { id: 'a-reparation', libelle: 'Mesure de réparation', description: 'Mesure éducative proportionnée, décidée avec l’élève et sa famille.', roles: ['auteur_presume'], niveauMin: 'eleve', categorie: 'entretien' },
  { id: 'a-entretien-famille', libelle: 'Entretien avec la famille de l’élève', description: 'Expliquer la situation sans accuser et associer la famille au changement de comportement.', roles: ['auteur_presume'], niveauMin: 'modere', categorie: 'famille' },
  { id: 'a-numerique', libelle: 'Rappel des règles d’usage du numérique', description: 'Séance sur les réseaux sociaux, le droit à l’image et le cyberharcèlement.', roles: ['cible', 'auteur_presume', 'temoin'], niveauMin: 'modere', categorie: 'classe' },
  { id: 'a-ambassadeurs', libelle: 'Mobiliser les élèves ambassadeurs', description: 'Les élèves ambassadeurs formés par l’établissement veillent sur les moments de pause.', roles: ['cible', 'temoin'], niveauMin: 'faible', categorie: 'classe' },
  { id: 'a-contenus', libelle: 'Faire retirer les contenus en ligne', description: 'Aider la famille à signaler les contenus, avec l’appui du 3018.', roles: ['cible'], niveauMin: 'modere', categorie: 'partenaire' },
  { id: 'a-social', libelle: 'Solliciter le service social scolaire', description: 'Évaluer la situation familiale et proposer un accompagnement.', roles: ['cible', 'auteur_presume'], niveauMin: 'eleve', categorie: 'partenaire' },
  { id: 'a-j15', libelle: 'Point de contrôle à J+15', description: 'Vérifier que la situation ne se reproduit pas.', roles: ['cible', 'auteur_presume'], niveauMin: 'faible', categorie: 'rechute' },
  { id: 'a-j30', libelle: 'Point de contrôle à J+30', description: 'S’assurer dans la durée que la situation ne reprend pas.', roles: ['cible', 'auteur_presume'], niveauMin: 'modere', categorie: 'rechute' },
];

export const creerActions = (): ActionPlan[] => [
  { id: 'ap-lea1', dossierId: 'lea', catalogueId: 'a-famille-48h', libelle: 'Informer la famille sous 48 h', statut: 'faite', responsable: 'Mme Martin', echeance: ilYA(5), partageFamille: true },
  { id: 'ap-lea2', dossierId: 'lea', catalogueId: 'a-securite', libelle: 'Mettre en sécurité l’élève', statut: 'en_cours', responsable: 'Vie scolaire', echeance: dans(5), partageFamille: true },
  { id: 'ap1', dossierId: 'noah', catalogueId: 'a-securite', libelle: 'Mettre en sécurité l’élève', statut: 'en_cours', responsable: 'Vie scolaire', echeance: dans(7), partageFamille: true },
];
