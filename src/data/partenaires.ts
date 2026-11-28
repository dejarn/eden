import type { Partenaire } from '../domain/types';

// Les numéros nationaux sont réels ; les autres contacts sont fictifs — docs/frontend.md §8.
// rdvEnLigne : réservable dans « Prendre rendez-vous » (portail parents, §7.4 f).
export const partenaires: Partenaire[] = [
  { id: 'n-3018', nom: '3018', type: 'national', description: 'Numéro national contre le harcèlement et le cyberharcèlement. Gratuit, anonyme et confidentiel.', zone: 'National', telephone: '3018', site: 'https://www.3018.fr', gratuit: true, rdvEnLigne: false },
  { id: 'n-119', nom: '119, Allô Enfance en danger', type: 'national', description: 'Écoute pour les enfants en danger ou en risque de l’être. 24 h/24.', zone: 'National', telephone: '119', gratuit: true, rdvEnLigne: false },
  { id: 'p-psy1', nom: 'Dr Anne Lefèvre', type: 'psychologue', description: 'Psychologue spécialisée enfants et adolescents.', zone: 'Valbourg', adresse: '12 rue des Lilas, Valbourg', telephone: '01 00 00 00 01', email: 'contact@exemple.fr', gratuit: false, rdvEnLigne: true },
  { id: 'p-psy2', nom: 'Marc Dubois', type: 'psychologue', description: 'Psychologue, accompagnement des adolescents et de leurs parents.', zone: 'Valbourg', adresse: '4 place du Marché, Valbourg', telephone: '01 00 00 00 04', email: 'contact@exemple.fr', gratuit: false, rdvEnLigne: true },
  { id: 'p-mediateur1', nom: 'Sarah Benali', type: 'mediateur', description: 'Médiatrice familiale : renouer le dialogue entre parents et enfant.', zone: 'Département', adresse: '8 avenue de la Gare, Valbourg', telephone: '01 00 00 00 05', email: 'contact@exemple.fr', gratuit: true, rdvEnLigne: true },
  { id: 'p-medecin1', nom: 'Dr Hélène Roux', type: 'medical', description: 'Pédiatre : bilan de santé, sommeil, plaintes physiques.', zone: 'Valbourg', adresse: '21 rue Pasteur, Valbourg', telephone: '01 00 00 00 06', gratuit: false, rdvEnLigne: true },
  { id: 'p-avocat1', nom: 'Me Julien Garnier', type: 'avocat', description: 'Avocat en droit des mineurs.', zone: 'Valbourg', adresse: '3 quai Voltaire, Valbourg', telephone: '01 00 00 00 02', email: 'contact@exemple.fr', gratuit: false, rdvEnLigne: true },
  { id: 'p-asso1', nom: 'Association Ensemble contre le harcèlement', type: 'association', description: 'Accompagnement des familles et groupes de parole.', zone: 'Département', telephone: '01 00 00 00 03', email: 'contact@exemple.fr', gratuit: true, rdvEnLigne: false },
  { id: 'p-asso2', nom: 'Parents solidaires', type: 'association', description: 'Écoute et entraide entre parents confrontés au harcèlement.', zone: 'Valbourg', telephone: '01 00 00 00 07', gratuit: true, rdvEnLigne: false },
  { id: 'p-num1', nom: 'Point numérique jeunesse', type: 'numerique', description: 'Aide pour signaler un contenu, protéger les comptes et paramétrer les réseaux sociaux.', zone: 'Département', telephone: '01 00 00 00 08', email: 'contact@exemple.fr', gratuit: true, rdvEnLigne: false },
];

export const LIBELLE_TYPE_PARTENAIRE: Record<Partenaire['type'], string> = {
  psychologue: 'Psychologue',
  avocat: 'Avocat',
  association: 'Association',
  mediateur: 'Médiateur',
  numerique: 'Numérique',
  medical: 'Médecin',
  national: 'Numéro national',
};

export const getPartenaire = (id: string) => partenaires.find((p) => p.id === id);
