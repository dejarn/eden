// RDV pris par les familles et recommandations du collège — docs/frontend.md §8
import type { Recommandation, RdvProfessionnel } from '../domain/types';
import { dans, ilYA } from './dates';

export const creerRdvPros = (): RdvProfessionnel[] => [
  { id: 'rp1', parentId: 'p-durand', eleveId: 'hugo', partenaireId: 'p-medecin1', date: ilYA(12, 17), motif: 'Bilan de santé', statut: 'confirme' },
  { id: 'rp2', parentId: 'p-durand', eleveId: 'lea', partenaireId: 'p-mediateur1', date: dans(6, 18), motif: 'Conseil aux parents', statut: 'annule' },
];

export const creerRecommandations = (): Recommandation[] => [
  {
    id: 'reco1',
    dossierId: 'lea',
    partenaireId: 'p-psy1',
    date: ilYA(1, 15),
    par: 'Mme Martin (CPE)',
    message: 'Le Dr Lefèvre accompagne souvent des élèves du collège. Un premier rendez-vous peut aider Léa à mettre des mots sur ce qu’elle vit.',
  },
];
