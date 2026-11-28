import type { Eleve } from '../domain/types';

// Tous les noms sont fictifs.
export const creerEleves = (): Eleve[] => [
  { id: 'lea', etablissementId: 'etab-tilleuls', prenom: 'Léa', nom: 'Durand', classe: '5e B', dateNaissance: '2014-03-12', parentIds: ['p-durand'] },
  { id: 'hugo', etablissementId: 'etab-tilleuls', prenom: 'Hugo', nom: 'Durand', classe: '3e A', dateNaissance: '2011-09-30', parentIds: ['p-durand'] }, // sans situation (§8)
  { id: 'tom', etablissementId: 'etab-tilleuls', prenom: 'Tom', nom: 'Bernard', classe: '5e B', dateNaissance: '2014-07-02', parentIds: ['p-bernard'] },
  { id: 'ines', etablissementId: 'etab-tilleuls', prenom: 'Inès', nom: 'Moreau', classe: '5e B', dateNaissance: '2014-01-25', parentIds: [] },
  { id: 'noah', etablissementId: 'etab-tilleuls', prenom: 'Noah', nom: 'Petit', classe: '6e A', dateNaissance: '2015-05-18', parentIds: [] },
  { id: 'chloe', etablissementId: 'etab-tilleuls', prenom: 'Chloé', nom: 'Leroy', classe: '4e C', dateNaissance: '2013-10-09', parentIds: [] },
];
