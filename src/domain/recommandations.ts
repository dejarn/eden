// Actions suggérées selon rôle + niveau — voir docs/frontend.md §5.2
import type { ActionCatalogue, CategorieAction, NiveauRisque, Role } from './types';

const ORDRE_NIVEAU: Record<NiveauRisque, number> = { faible: 0, modere: 1, eleve: 2 };

export const ORDRE_CATEGORIES: CategorieAction[] = [
  'securite',
  'entretien',
  'mpp',
  'famille',
  'classe',
  'partenaire',
  'rechute',
];

export const LIBELLE_CATEGORIE: Record<CategorieAction, string> = {
  securite: 'Mise en sécurité',
  entretien: 'Entretiens',
  mpp: 'Méthode de la préoccupation partagée',
  famille: 'Famille',
  classe: 'Classe',
  partenaire: 'Partenaires',
  rechute: 'Prévention de la rechute',
};

export function getRecommandations(
  role: Role,
  niveau: NiveauRisque,
  catalogue: ActionCatalogue[],
): ActionCatalogue[] {
  return catalogue
    .filter((a) => a.roles.includes(role) && ORDRE_NIVEAU[a.niveauMin] <= ORDRE_NIVEAU[niveau])
    .sort((a, b) => ORDRE_CATEGORIES.indexOf(a.categorie) - ORDRE_CATEGORIES.indexOf(b.categorie));
}
