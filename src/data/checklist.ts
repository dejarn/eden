import type { DomaineSignes, SignalChecklist } from '../domain/types';

export const CATEGORIES_CHECKLIST: Record<DomaineSignes, string> = {
  physique: 'Physiques',
  scolaire: 'Scolaires',
  emotionnel: 'Émotionnels et comportementaux',
  social: 'Sociaux',
  numerique: 'Numériques',
};

/** Trois repères pour lire les signes : aucun ne prouve rien seul. */
export const REPERES_LECTURE: { titre: string; texte: string }[] = [
  { titre: 'La durée', texte: 'Un signe qui s’installe sur plusieurs semaines compte plus qu’une mauvaise journée.' },
  { titre: 'Le cumul', texte: 'Plusieurs signes, dans plusieurs domaines (humeur, école, relations, numérique), doivent alerter.' },
  { titre: 'Le changement', texte: 'Une rupture avec les habitudes de l’enfant est souvent le signe le plus parlant.' },
];

// Fiche de lecture des signaux (docs/frontend.md §7.6) : pas d'évaluation ici, c'est le rôle du questionnaire.
// `questionId` relie chaque signe à la question qui l'évalue ; le résultat du questionnaire s'en sert.
export const checklist: SignalChecklist[] = [
  // --- Élève ciblé
  { id: 's1', categorie: 'physique', cote: 'cible', questionId: 'q11', urgent: true, libelle: 'Marques, bleus ou blessures inexpliqués', exemple: 'Des explications vagues ou qui changent, des vêtements déchirés.' },
  { id: 's2', categorie: 'physique', cote: 'cible', questionId: 'q8', libelle: 'Maux de ventre ou de tête fréquents, surtout le matin', exemple: 'Plus marqués le dimanche soir ou à la veille de la rentrée.' },
  { id: 's12', categorie: 'physique', cote: 'cible', questionId: 'q4', libelle: 'Affaires abîmées, perdues ou « prêtées »', exemple: 'Fournitures qui disparaissent, demandes d’argent inhabituelles.' },
  { id: 's13', categorie: 'physique', cote: 'cible', libelle: 'Changement d’appétit', exemple: 'Rentre affamé parce qu’il évite la cantine, ou ne mange plus.' },
  { id: 's3', categorie: 'scolaire', cote: 'cible', questionId: 'q2', libelle: "Refus d'aller à l'école, absences répétées", exemple: 'Prétextes le matin, retards, demandes pour rester à la maison.' },
  { id: 's4', categorie: 'scolaire', cote: 'cible', questionId: 'q7', libelle: 'Baisse soudaine des résultats', exemple: 'Perte de concentration, devoirs non rendus sans raison apparente.' },
  { id: 's14', categorie: 'scolaire', cote: 'cible', questionId: 'q9', libelle: 'Évite certains lieux ou certains moments', exemple: 'La cour, les toilettes, la cantine, le bus ; demande à être déposé en voiture.' },
  { id: 's5', categorie: 'emotionnel', cote: 'cible', questionId: 'q1', libelle: 'Tristesse, irritabilité, crises de larmes', exemple: 'Colères inhabituelles, repli dans sa chambre.' },
  { id: 's15', categorie: 'emotionnel', cote: 'cible', questionId: 'q3', libelle: 'Troubles du sommeil, fatigue', exemple: 'Cauchemars, difficulté à s’endormir la veille des cours.' },
  { id: 's16', categorie: 'emotionnel', cote: 'cible', questionId: 'q12', libelle: 'Se dévalorise', exemple: '« Je suis nul », « personne ne m’aime », « c’est de ma faute ».' },
  { id: 's17', categorie: 'emotionnel', cote: 'cible', questionId: 'q13', urgent: true, libelle: 'Parle de disparaître, de mourir ou de se faire du mal', exemple: 'Même sur le ton de la plaisanterie, ces propos se prennent au sérieux.' },
  { id: 's6', categorie: 'social', cote: 'cible', questionId: 'q5', libelle: 'Isolement, perte d’amis', exemple: 'Ne parle plus de ses camarades, reste seul pendant les pauses.' },
  { id: 's18', categorie: 'social', cote: 'cible', questionId: 'q10', libelle: 'Surnoms ou moqueries rapportés', exemple: 'Raconte des « blagues » dont il est toujours la cible.' },
  { id: 's19', categorie: 'social', cote: 'cible', questionId: 'q14', libelle: 'N’est plus invité, mis à l’écart', exemple: 'Anniversaires, sorties, travaux de groupe : on ne le choisit plus.' },
  { id: 's7', categorie: 'numerique', cote: 'cible', questionId: 'q6', libelle: 'Anxiété en consultant le téléphone', exemple: 'Sursaute à l’arrivée d’une notification, s’isole pour lire ses messages.' },
  { id: 's20', categorie: 'numerique', cote: 'cible', questionId: 'q15', libelle: 'Cache son écran, supprime des comptes', exemple: 'Change de pseudo ou de numéro, quitte un groupe de classe.' },

  // --- Auteur présumé
  { id: 's8', categorie: 'emotionnel', cote: 'auteur', libelle: 'Besoin de dominer, difficulté à reconnaître ses torts', exemple: 'Minimise : « c’était pour rigoler ».' },
  { id: 's21', categorie: 'emotionnel', cote: 'auteur', libelle: 'Colères fréquentes, impulsivité', exemple: 'Réagit par la force ou l’humiliation à la moindre frustration.' },
  { id: 's9', categorie: 'social', cote: 'auteur', libelle: 'Fait partie d’un groupe qui se moque des autres', exemple: 'Surnoms, imitations ou mises à l’écart d’un même élève.' },
  { id: 's22', categorie: 'social', cote: 'auteur', libelle: 'Une popularité qui repose sur la peur', exemple: 'Les autres le suivent pour ne pas devenir la cible.' },
  { id: 's10', categorie: 'numerique', cote: 'auteur', libelle: 'Publie ou partage des contenus moqueurs sur d’autres élèves', exemple: 'Photos détournées, groupes de discussion visant un camarade.' },
  { id: 's11', categorie: 'scolaire', cote: 'auteur', libelle: 'Objets ou argent dont l’origine n’est pas expliquée' },
  { id: 's23', categorie: 'scolaire', cote: 'auteur', libelle: 'Sanctions répétées, provocation envers les adultes', exemple: 'Teste les limites, surtout en présence d’autres élèves.' },
];
