import { ArrowLeftRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../store/DemoStore';

/** Mention permanente — docs/frontend.md §10 */
export function DemoFooter() {
  return (
    <footer className="no-print border-t border-slate-200 bg-white px-4 py-3 pb-20 text-center text-sm text-muted md:pb-3">
      Démonstration : données fictives · Urgence ou besoin de parler ?{' '}
      <a href="tel:3018" className="font-semibold text-primary underline">
        3018
      </a>
    </footer>
  );
}

/** Bascule rapide entre portails pendant la présentation — docs/frontend.md §9 */
export function DemoSwitcher() {
  const { state, dispatch } = useDemo();
  const navigate = useNavigate();
  const autre = state.portail === 'parent' ? 'etablissement' : 'parent';

  const basculer = () => {
    dispatch({ type: 'CONNEXION', portail: autre });
    navigate(`/${autre}`);
  };

  return (
    <button
      onClick={basculer}
      className="no-print fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-full bg-slate-800/90 px-3 py-2 text-xs font-medium text-white shadow-lg hover:bg-slate-900 md:bottom-4"
    >
      <ArrowLeftRight size={14} aria-hidden />
      Vue démo : {autre === 'parent' ? 'Parent' : 'Établissement'}
    </button>
  );
}
