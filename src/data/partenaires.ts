import type { Partenaire } from '../domain/types';

// Les numéros nationaux sont réels ; les autres contacts sont fictifs.
// TODO : compléter jusqu'à environ 10 partenaires (docs/frontend.md §8)
export const partenaires: Partenaire[] = [
  { id: 'n-3018', nom: '3018', type: 'national', description: 'Numéro national contre le harcèlement et le cyberharcèlement. Gratuit, anonyme et confidentiel.', zone: 'National', telephone: '3018', site: 'https://www.3018.fr', gratuit: true },
  { id: 'n-119', nom: '119, Allô Enfance en danger', type: 'national', description: 'Écoute pour les enfants en danger ou en risque de l’être. 24 h/24.', zone: 'National', telephone: '119', gratuit: true },
  { id: 'p-psy1', nom: 'Dr Anne Lefèvre', type: 'psychologue', description: 'Psychologue spécialisée enfants et adolescents.', zone: 'Valbourg', telephone: '01 00 00 00 01', email: 'contact@exemple.fr', gratuit: false },
  { id: 'p-avocat1', nom: 'Me Julien Garnier', type: 'avocat', description: 'Avocat en droit des mineurs.', zone: 'Valbourg', telephone: '01 00 00 00 02', email: 'contact@exemple.fr', gratuit: false },
  { id: 'p-asso1', nom: 'Association Ensemble contre le harcèlement', type: 'association', description: 'Accompagnement des familles et groupes de parole.', zone: 'Département', telephone: '01 00 00 00 03', email: 'contact@exemple.fr', gratuit: true },
];
