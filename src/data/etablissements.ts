import type { Etablissement, Utilisateur } from '../domain/types';

// Toutes les données sont fictives.
export const etablissements: Etablissement[] = [
  { id: 'etab-tilleuls', nom: 'Collège Les Tilleuls', type: 'college', ville: 'Valbourg', academie: 'Académie de Valbourg' },
];

/** Utilisateur connecté côté établissement (profil unique). */
export const utilisateurEtablissement: Utilisateur = {
  id: 'u-martin',
  civilite: 'Mme',
  prenom: 'Claire',
  nom: 'Martin',
  fonction: 'CPE, référente harcèlement',
};

/** Parents de la démo. */
export const parents: Utilisateur[] = [
  { id: 'p-durand', civilite: 'M.', prenom: 'Paul', nom: 'Durand' },
  { id: 'p-bernard', civilite: 'Mme', prenom: 'Sophie', nom: 'Bernard' },
];

/** Parent connecté par défaut dans le portail parents. */
export const parentConnecteId = 'p-durand';
