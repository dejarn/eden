// Store « démo » en mémoire, persisté dans localStorage — voir docs/frontend.md §1
import { createContext, Dispatch, ReactNode, useContext, useEffect, useReducer } from 'react';
import { creerDonneesDemo } from '../data';
import { calculerRisque } from '../domain/risque';
import type { DemoData, Fait, Portail, QuizReponse } from '../domain/types';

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
  | { type: 'BASCULER_RAPPEL'; id: string };
// TODO : actions pour le plan d'actions, les RDV, l'alerte manuelle, la clôture…

const CLE_STOCKAGE = 'paulo-demo-v1';

function etatInitial(): DemoState {
  const sauvegarde = localStorage.getItem(CLE_STOCKAGE);
  if (sauvegarde) {
    try {
      return JSON.parse(sauvegarde) as DemoState;
    } catch {
      /* données corrompues : on repart du seed */
    }
  }
  return { ...creerDonneesDemo(), portail: null };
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
