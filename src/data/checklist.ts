import type { SignalChecklist } from '../domain/types';

export const CATEGORIES_CHECKLIST: Record<SignalChecklist['categorie'], string> = {
  physique: 'Physiques',
  scolaire: 'Scolaires',
  emotionnel: 'Émotionnels et comportementaux',
  social: 'Sociaux',
  numerique: 'Numériques',
};

// TODO : enrichir la liste (docs/frontend.md §7.6)
export const checklist: SignalChecklist[] = [
  { id: 's1', categorie: 'physique', cote: 'cible', libelle: 'Marques, bleus ou blessures inexpliqués' },
  { id: 's2', categorie: 'physique', cote: 'cible', libelle: 'Maux de ventre ou de tête fréquents, surtout le matin' },
  { id: 's3', categorie: 'scolaire', cote: 'cible', libelle: "Refus d'aller à l'école, absences répétées" },
  { id: 's4', categorie: 'scolaire', cote: 'cible', libelle: 'Baisse soudaine des résultats' },
  { id: 's5', categorie: 'emotionnel', cote: 'cible', libelle: 'Tristesse, irritabilité, crises de larmes' },
  { id: 's6', categorie: 'social', cote: 'cible', libelle: 'Isolement, perte d’amis' },
  { id: 's7', categorie: 'numerique', cote: 'cible', libelle: 'Anxiété en consultant le téléphone, suppression de comptes' },
  { id: 's8', categorie: 'emotionnel', cote: 'auteur', libelle: 'Besoin de dominer, difficulté à reconnaître ses torts' },
  { id: 's9', categorie: 'social', cote: 'auteur', libelle: 'Fait partie d’un groupe qui se moque des autres' },
  { id: 's10', categorie: 'numerique', cote: 'auteur', libelle: 'Publie ou partage des contenus moqueurs sur d’autres élèves' },
  { id: 's11', categorie: 'scolaire', cote: 'auteur', libelle: 'Objets ou argent dont l’origine n’est pas expliquée' },
];
