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
