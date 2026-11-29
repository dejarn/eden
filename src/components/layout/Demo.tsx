import { ArrowLeftRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDemo } from '../../store/DemoStore';

/** Mention permanente — docs/frontend.md §10 */
export function DemoFooter() {
  return (
    <footer className="no-print px-4 py-3 pb-28 text-center text-sm text-muted md:pb-4">
      Démonstration : données fictives · Urgence ou besoin de parler ?{' '}
      <a href="tel:3018" className="font-bold text-lien underline">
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
      className="no-print fixed bottom-24 right-3 z-50 flex items-center gap-2 rounded-full bg-bleu/90 px-3 py-2 text-xs font-bold text-white shadow-fab hover:bg-bleu focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark md:bottom-4 md:right-4"
    >
      <ArrowLeftRight size={14} aria-hidden />
      Vue démo : {autre === 'parent' ? 'Parent' : 'Établissement'}
    </button>
  );
}
