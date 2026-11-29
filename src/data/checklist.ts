import type { SignalChecklist } from '../domain/types';

export const CATEGORIES_CHECKLIST: Record<SignalChecklist['categorie'], string> = {
  physique: 'Physiques',
  scolaire: 'Scolaires',
  emotionnel: 'Émotionnels et comportementaux',
  social: 'Sociaux',
  numerique: 'Numériques',
};

// Fiche de lecture des signaux (docs/frontend.md §7.6) : pas d'évaluation ici, c'est le rôle du questionnaire.
export const checklist: SignalChecklist[] = [
  { id: 's1', categorie: 'physique', cote: 'cible', libelle: 'Marques, bleus ou blessures inexpliqués', exemple: 'Des vêtements abîmés ou des affaires perdues qu’il ne sait pas expliquer.' },
  { id: 's2', categorie: 'physique', cote: 'cible', libelle: 'Maux de ventre ou de tête fréquents, surtout le matin', exemple: 'Plus marqués le dimanche soir ou à la veille de la rentrée.' },
  { id: 's3', categorie: 'scolaire', cote: 'cible', libelle: "Refus d'aller à l'école, absences répétées", exemple: 'Demande à être déposé en voiture, évite la cantine ou la récréation.' },
  { id: 's4', categorie: 'scolaire', cote: 'cible', libelle: 'Baisse soudaine des résultats', exemple: 'Perte de concentration, devoirs non rendus sans raison apparente.' },
  { id: 's5', categorie: 'emotionnel', cote: 'cible', libelle: 'Tristesse, irritabilité, crises de larmes', exemple: 'Troubles du sommeil, cauchemars, repli dans sa chambre.' },
  { id: 's6', categorie: 'social', cote: 'cible', libelle: 'Isolement, perte d’amis', exemple: 'N’est plus invité, ne parle plus de ses camarades.' },
  { id: 's7', categorie: 'numerique', cote: 'cible', libelle: 'Anxiété en consultant le téléphone, suppression de comptes', exemple: 'Cache son écran, sursaute à l’arrivée d’une notification.' },
  { id: 's8', categorie: 'emotionnel', cote: 'auteur', libelle: 'Besoin de dominer, difficulté à reconnaître ses torts', exemple: 'Minimise : « c’était pour rigoler ».' },
  { id: 's9', categorie: 'social', cote: 'auteur', libelle: 'Fait partie d’un groupe qui se moque des autres', exemple: 'Surnoms, imitations ou mises à l’écart d’un même élève.' },
  { id: 's10', categorie: 'numerique', cote: 'auteur', libelle: 'Publie ou partage des contenus moqueurs sur d’autres élèves', exemple: 'Photos détournées, groupes de discussion visant un camarade.' },
  { id: 's11', categorie: 'scolaire', cote: 'auteur', libelle: 'Objets ou argent dont l’origine n’est pas expliquée' },
];
