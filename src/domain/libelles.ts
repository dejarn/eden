// Libellés affichés pour les valeurs du modèle — docs/frontend.md §4
import type { ActionPlan, NatureFait, NiveauRisque, SourceFait } from './types';

export const LIBELLE_NATURE: Record<NatureFait, string> = {
  verbal: 'Verbal',
  physique: 'Physique',
  cyber: 'Cyberharcèlement',
  exclusion: 'Mise à l’écart',
  materiel: 'Atteinte aux affaires',
  autre: 'Autre',
};

export const LIBELLE_SOURCE: Record<SourceFait, string> = {
  personnel: 'Personnel de l’établissement',
  famille: 'Famille',
  eleve: 'Élève concerné',
  temoin: 'Témoin',
};

export const LIBELLE_GRAVITE: Record<1 | 2 | 3, { libelle: string; aide: string }> = {
  1: { libelle: 'Mineure', aide: 'Moquerie ponctuelle, bousculade sans conséquence.' },
  2: { libelle: 'Sérieuse', aide: 'Faits répétés, mise à l’écart, affaires abîmées.' },
  3: { libelle: 'Grave', aide: 'Violence physique, diffusion d’images, menaces.' },
};

export const LIBELLE_STATUT_ACTION: Record<ActionPlan['statut'], string> = {
  suggeree: 'Suggérée',
  a_faire: 'À faire',
  en_cours: 'En cours',
  faite: 'Faite',
};

/** « Le niveau de préoccupation est passé à … » */
export const NIVEAU_COURT: Record<NiveauRisque, string> = {
  faible: 'Faible',
  modere: 'Modéré',
  eleve: 'Élevé',
};
