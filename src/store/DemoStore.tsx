// Store « démo » en mémoire, persisté dans localStorage — voir docs/frontend.md §1
import { createContext, Dispatch, ReactNode, useContext, useEffect, useReducer } from 'react';
import { creerDonneesDemo } from '../data';
import { calculerRisque } from '../domain/risque';
import type { ActionPlan, DemoData, Dossier, Fait, NoteInterne, Portail, QuizReponse, Rappel, RdvProfessionnel } from '../domain/types';

export interface DemoState extends DemoData {
  portail: Portail | null;
}

export type DemoAction =
  | { type: 'CONNEXION'; portail: Portail }
  | { type: 'DECONNEXION' }
  | { type: 'REINITIALISER' }
  | { type: 'AJOUTER_FAIT'; fait: Fait }
  | { type: 'VALIDER_FAIT'; id: string }
  | { type: 'AJOUTER_QUIZ'; reponse: QuizReponse }
  | { type: 'BASCULER_RAPPEL'; id: string }
  | { type: 'PRENDRE_RDV_PRO'; rdv: RdvProfessionnel }
  | { type: 'ANNULER_RDV_PRO'; id: string }
  | { type: 'VALIDER_ETAPE_MODULE'; eleveId: string; moduleId: string; etapeId: string; date: string }
  | { type: 'RECOMMENCER_MODULE'; eleveId: string; moduleId: string }
  | { type: 'AJOUTER_NOTE'; note: NoteInterne }
  | { type: 'DEFINIR_ALERTE_MANUELLE'; dossierId: string; alerte: Dossier['alerteManuelle'] }
  | { type: 'AJOUTER_ACTION_PLAN'; action: ActionPlan }
  | { type: 'MODIFIER_ACTION_PLAN'; id: string; modifs: Partial<ActionPlan> }
  | { type: 'RETIRER_ACTION_PLAN'; id: string }
  | { type: 'CLOTURER_SITUATION'; situationId: string; pointsDeControle: Rappel[] };
// TODO : actions pour les RDV établissement, la création de situation…

// v2 : ajout des RDV pris par les familles et des recommandations
// v3 : ajout des parcours « Reprendre confiance »
// v4 : questionnaire de repérage enrichi (contexte, domaines, signaux d'alerte)
const CLE_STOCKAGE = 'paulo-demo-v4';

function etatInitial(): DemoState {
  const neuf: DemoState = { ...creerDonneesDemo(), portail: null };
  const sauvegarde = localStorage.getItem(CLE_STOCKAGE);
  if (sauvegarde) {
    try {
      const etat = JSON.parse(sauvegarde) as Partial<DemoState>;
      // Une sauvegarde d'une ancienne forme (champ manquant) est ignorée : on repart du seed.
      // Cas typique : un onglet ouvert pendant un rechargement à chaud a réenregistré l'ancien état.
      if (Object.keys(neuf).every((cle) => cle in etat)) return etat as DemoState;
    } catch {
      /* données corrompues : on repart du seed */
    }
  }
  return neuf;
}

/** Recalcule score, niveau et raisons de tous les dossiers. */
function recalculerRisques(state: DemoState): DemoState {
  return {
    ...state,
    dossiers: state.dossiers.map((d) => {
      const r = calculerRisque(d, state.faits, state.quizReponses);
      return { ...d, scoreRisque: r.score, niveauRisque: r.niveau, raisonsRisque: r.raisons };
    }),
  };
}

function reducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'CONNEXION':
      return { ...state, portail: action.portail };
    case 'DECONNEXION':
      return { ...state, portail: null };
    case 'REINITIALISER':
      return { ...creerDonneesDemo(), portail: state.portail };
    case 'AJOUTER_FAIT':
      return recalculerRisques({ ...state, faits: [action.fait, ...state.faits] });
    case 'VALIDER_FAIT':
      return recalculerRisques({
        ...state,
        faits: state.faits.map((f) => (f.id === action.id ? { ...f, statut: 'valide' as const } : f)),
      });
    case 'AJOUTER_QUIZ':
      return recalculerRisques({ ...state, quizReponses: [action.reponse, ...state.quizReponses] });
    case 'BASCULER_RAPPEL':
      return {
        ...state,
        rappels: state.rappels.map((r) => (r.id === action.id ? { ...r, fait: !r.fait } : r)),
      };
    case 'PRENDRE_RDV_PRO':
      return { ...state, rdvPros: [...state.rdvPros, action.rdv] };
    case 'ANNULER_RDV_PRO':
      return {
        ...state,
        rdvPros: state.rdvPros.map((r) => (r.id === action.id ? { ...r, statut: 'annule' as const } : r)),
      };
    case 'VALIDER_ETAPE_MODULE': {
      const { eleveId, moduleId, etapeId, date } = action;
      const existante = state.progressionsConfiance.find((p) => p.eleveId === eleveId && p.moduleId === moduleId);
      if (existante?.etapesFaites.includes(etapeId)) return state;
      return {
        ...state,
        progressionsConfiance: existante
          ? state.progressionsConfiance.map((p) => (p === existante ? { ...p, etapesFaites: [...p.etapesFaites, etapeId], dateMaj: date } : p))
          : [...state.progressionsConfiance, { id: `prog-${eleveId}-${moduleId}`, eleveId, moduleId, etapesFaites: [etapeId], dateMaj: date }],
      };
    }
    case 'RECOMMENCER_MODULE':
      return {
        ...state,
        progressionsConfiance: state.progressionsConfiance.filter((p) => !(p.eleveId === action.eleveId && p.moduleId === action.moduleId)),
      };
    case 'AJOUTER_NOTE':
      return { ...state, notes: [action.note, ...state.notes] };
    case 'DEFINIR_ALERTE_MANUELLE':
      return recalculerRisques({
        ...state,
        dossiers: state.dossiers.map((d) => (d.id === action.dossierId ? { ...d, alerteManuelle: action.alerte } : d)),
      });
    case 'AJOUTER_ACTION_PLAN':
      return { ...state, actions: [...state.actions, action.action] };
    case 'MODIFIER_ACTION_PLAN':
      return { ...state, actions: state.actions.map((a) => (a.id === action.id ? { ...a, ...action.modifs } : a)) };
    case 'RETIRER_ACTION_PLAN':
      return { ...state, actions: state.actions.filter((a) => a.id !== action.id) };
    case 'CLOTURER_SITUATION':
      return {
        ...state,
        situations: state.situations.map((x) => (x.id === action.situationId ? { ...x, statut: 'cloturee' as const } : x)),
        rappels: [...state.rappels, ...action.pointsDeControle],
      };
    default:
      return state;
  }
}

const DemoContext = createContext<{ state: DemoState; dispatch: Dispatch<DemoAction> } | null>(null);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, etatInitial);

  useEffect(() => {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(state));
  }, [state]);

  return <DemoContext.Provider value={{ state, dispatch }}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo doit être utilisé dans <DemoStoreProvider>');
  return ctx;
}
