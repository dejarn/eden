// Sélecteurs et filtrage par portail — voir docs/frontend.md §4.1
import type { DemoState } from './DemoStore';

export const getEleve = (s: DemoState, id: string) => s.eleves.find((e) => e.id === id);
export const getDossier = (s: DemoState, id: string) => s.dossiers.find((d) => d.id === id);
export const getSituation = (s: DemoState, id: string) => s.situations.find((x) => x.id === id);

export const getDossiersSituation = (s: DemoState, situationId: string) =>
  s.dossiers.filter((d) => d.situationId === situationId);

export const getFaitsDossier = (s: DemoState, dossierId: string) =>
  s.faits.filter((f) => f.dossierId === dossierId).sort((a, b) => b.date.localeCompare(a.date));

export const getAlertes = (s: DemoState) =>
  s.dossiers
    .filter((d) => d.niveauRisque !== 'faible')
    .sort((a, b) => b.scoreRisque - a.scoreRisque);

export const getFaitsAValider = (s: DemoState) => s.faits.filter((f) => f.statut === 'a_valider');

// ---------- Portail parents : ne jamais exposer de données internes ----------

export const getEnfantsParent = (s: DemoState, parentId: string) =>
  s.eleves.filter((e) => e.parentIds.includes(parentId));

/** Dossier de l'enfant (l'id du dossier est celui de l'élève dans la démo). */
export const getDossierEnfant = (s: DemoState, eleveId: string) =>
  s.dossiers.find((d) => d.eleveId === eleveId);

/** Faits partagés + signalements de la famille. Jamais les faits internes. */
export const getFaitsVisiblesParent = (s: DemoState, dossierId: string) =>
  getFaitsDossier(s, dossierId).filter((f) => f.visibilite === 'partage' || f.source === 'famille');

export const getRdvVisiblesParent = (s: DemoState, dossierId: string) =>
  s.rendezVous.filter((r) => r.dossierId === dossierId && r.partageFamille);

export const getRappelsVisiblesParent = (s: DemoState, dossierId: string) =>
  s.rappels.filter((r) => r.dossierId === dossierId && r.visibleFamille);

export const getActionsVisiblesParent = (s: DemoState, dossierId: string) =>
  s.actions.filter((a) => a.dossierId === dossierId && a.partageFamille);

/** RDV déjà réservés chez un professionnel (pour retirer ces créneaux). */
export const getCreneauxPris = (s: DemoState, partenaireId: string) =>
  s.rdvPros.filter((r) => r.partenaireId === partenaireId && r.statut === 'confirme').map((r) => r.date);

/** Recommandations de l’établissement pour les enfants du parent. */
export const getRecommandationsParent = (s: DemoState, parentId: string) => {
  const enfants = getEnfantsParent(s, parentId).map((e) => e.id);
  return s.recommandations.filter((r) => {
    const d = getDossier(s, r.dossierId);
    return d && enfants.includes(d.eleveId);
  });
};

/** Parcours « Reprendre confiance » recommandés par l’établissement pour les enfants du parent. */
export const getRecommandationsModulesParent = (s: DemoState, parentId: string) => {
  const enfants = getEnfantsParent(s, parentId).map((e) => e.id);
  return s.recommandationsModules.filter((r) => {
    const d = getDossier(s, r.dossierId);
    return d && enfants.includes(d.eleveId);
  });
};

/** Progressions de l’enfant dans les parcours (uniquement pour les enfants du parent). */
export const getProgressionsConfianceParent = (s: DemoState, parentId: string, eleveId: string) =>
  getEnfantsParent(s, parentId).some((e) => e.id === eleveId) ? s.progressionsConfiance.filter((p) => p.eleveId === eleveId) : [];

/** Un rendez-vous tel que le voit la famille : établissement ou professionnel. */
export interface RdvParent {
  id: string;
  eleveId: string;
  date: string;
  origine: 'etablissement' | 'professionnel';
  annule: boolean;
  /** Établissement : participants. Professionnel : id du partenaire. */
  participants?: string[];
  partenaireId?: string;
  motif?: string;
  compteRendu?: string;
}

/** Tous les RDV visibles par le parent, du plus ancien au plus récent. */
export const getRdvParent = (s: DemoState, parentId: string): RdvParent[] => {
  const enfants = getEnfantsParent(s, parentId);
  const etab: RdvParent[] = enfants.flatMap((e) => {
    const d = getDossierEnfant(s, e.id);
    if (!d) return [];
    return getRdvVisiblesParent(s, d.id).map((r) => ({
      id: r.id,
      eleveId: e.id,
      date: r.date,
      origine: 'etablissement' as const,
      annule: !!r.annule,
      participants: r.participants,
      compteRendu: r.compteRendu,
    }));
  });
  const pros: RdvParent[] = s.rdvPros
    .filter((r) => r.parentId === parentId)
    .map((r) => ({
      id: r.id,
      eleveId: r.eleveId,
      date: r.date,
      origine: 'professionnel' as const,
      annule: r.statut === 'annule',
      partenaireId: r.partenaireId,
      motif: r.motif,
    }));
  return [...etab, ...pros].sort((a, b) => a.date.localeCompare(b.date));
};

/** Prochain RDV non annulé (tous enfants, ou un seul enfant). */
export const getProchainRdvParent = (s: DemoState, parentId: string, eleveId?: string, maintenant = new Date()) =>
  getRdvParent(s, parentId).find(
    (r) => !r.annule && new Date(r.date) > maintenant && (!eleveId || r.eleveId === eleveId),
  );

export interface EvenementParent {
  id: string;
  date: string;
  eleveId: string;
  type: 'fait' | 'signalement' | 'rdv' | 'action' | 'recommandation' | 'confiance';
  texte: string;
}

/** Fil « éléments récents » du tableau de bord parent (§7.4 a). Uniquement des données visibles. */
export const getEvenementsRecentsParent = (s: DemoState, parentId: string, nombre = 5): EvenementParent[] => {
  const evts: EvenementParent[] = [];
  for (const e of getEnfantsParent(s, parentId)) {
    const d = getDossierEnfant(s, e.id);
    if (!d) continue;
    for (const f of getFaitsVisiblesParent(s, d.id)) {
      evts.push(
        f.source === 'famille'
          ? { id: f.id, date: f.date, eleveId: e.id, type: 'signalement', texte: f.statut === 'valide' ? 'Votre signalement a été pris en compte' : 'Votre signalement a été envoyé' }
          : { id: f.id, date: f.date, eleveId: e.id, type: 'fait', texte: 'Un fait a été partagé par l’établissement' },
      );
    }
    for (const a of getActionsVisiblesParent(s, d.id)) {
      evts.push({ id: a.id, date: a.echeance, eleveId: e.id, type: 'action', texte: a.statut === 'faite' ? `Action réalisée : ${a.libelle}` : `Action en cours : ${a.libelle}` });
    }
    for (const r of getRdvVisiblesParent(s, d.id)) {
      evts.push({ id: r.id, date: r.date, eleveId: e.id, type: 'rdv', texte: 'Rendez-vous avec l’établissement' });
    }
  }
  for (const r of getRecommandationsParent(s, parentId)) {
    const d = getDossier(s, r.dossierId)!;
    evts.push({ id: r.id, date: r.date, eleveId: d.eleveId, type: 'recommandation', texte: 'L’établissement vous recommande un professionnel' });
  }
  for (const r of getRecommandationsModulesParent(s, parentId)) {
    const d = getDossier(s, r.dossierId)!;
    evts.push({ id: r.id, date: r.date, eleveId: d.eleveId, type: 'confiance', texte: 'L’établissement vous suggère un parcours « Reprendre confiance »' });
  }
  const maintenant = new Date().toISOString();
  return evts
    .filter((e) => e.date <= maintenant)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, nombre);
};
