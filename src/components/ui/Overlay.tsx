// Modale, tiroir latéral et toast — composants de base (frontend.md §3.1)
// Rendus dans un portail sur <body> : un ancêtre transformé ne doit pas décaler leur position fixe.
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/** Ferme avec Échap et place le focus dans le panneau à l'ouverture. */
function usePanneau(ouvert: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  // onClose dans une ref : l'effet ne doit pas se relancer (et reprendre le focus) à chaque rendu
  const fermer = useRef(onClose);
  fermer.current = onClose;
  useEffect(() => {
    if (!ouvert) return;
    const precedent = document.activeElement as HTMLElement | null;
    const premier = ref.current?.querySelector<HTMLElement>('input, select, textarea, button:not([data-fermer])');
    (premier ?? ref.current)?.focus();
    const surTouche = (e: KeyboardEvent) => e.key === 'Escape' && fermer.current();
    document.addEventListener('keydown', surTouche);
    return () => {
      document.removeEventListener('keydown', surTouche);
      precedent?.focus();
    };
  }, [ouvert]);
  return ref;
}

function EnTete({ titre, onClose }: { titre: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between gap-4 px-5 pb-2 pt-5 md:px-[26px] md:pt-[26px]">
      <h2 className="font-titre text-xl font-bold leading-[1.2] text-encre md:text-2xl">{titre}</h2>
      <button
        data-fermer
        onClick={onClose}
        aria-label="Fermer"
        className="flex h-11 w-11 items-center justify-center rounded-xl text-encre hover:bg-pale focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark"
      >
        <X size={20} aria-hidden />
      </button>
    </div>
  );
}

export function Modale({ ouvert, titre, onClose, children }: { ouvert: boolean; titre: string; onClose: () => void; children: ReactNode }) {
  const ref = usePanneau(ouvert, onClose);
  if (!ouvert) return null;
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-bleu/55 md:items-center md:p-5" onMouseDown={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full animate-montee flex-col overflow-hidden rounded-t-[20px] bg-fond focus:outline-none md:max-h-[90vh] md:max-w-[560px] md:animate-none md:rounded-[22px] md:shadow-modale"
      >
        <EnTete titre={titre} onClose={onClose} />
        <div className="overflow-y-auto px-5 pb-6 pt-3 md:px-[26px] md:pb-[26px]">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function Tiroir({ ouvert, titre, onClose, children }: { ouvert: boolean; titre: string; onClose: () => void; children: ReactNode }) {
  const ref = usePanneau(ouvert, onClose);
  if (!ouvert) return null;
  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-end justify-end bg-bleu/55 md:items-stretch" onMouseDown={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
        className="flex max-h-[88vh] w-full animate-montee flex-col rounded-t-[20px] bg-fond focus:outline-none md:h-full md:max-h-none md:max-w-xl md:animate-none md:rounded-none md:rounded-l-[22px] md:shadow-modale"
      >
        <EnTete titre={titre} onClose={onClose} />
        <div className="flex-1 overflow-y-auto px-5 pb-6 pt-3 md:px-[26px] md:pb-[26px]">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/** Message bref en bas de l'écran, annoncé aux lecteurs d'écran. */
export function Toast({ message, onClose }: { message: string | null; onClose: () => void }) {
  const fermer = useRef(onClose);
  fermer.current = onClose;
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => fermer.current(), 5000);
    return () => clearTimeout(t);
  }, [message]);
  return createPortal(
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-7">
      {message && <p className="pointer-events-auto w-full rounded-xl bg-bleu px-4 py-3 text-[15px] font-bold text-fond md:w-auto md:px-5 md:shadow-[0_10px_30px_rgba(20,34,74,0.35)]">{message}</p>}
    </div>,
    document.body,
  );
}

/** Champ de formulaire du portail établissement. */
export const CHAMP_ETAB =
  'mt-1.5 w-full min-h-12 rounded-xl border-[1.5px] border-ligne bg-white px-3.5 py-2 text-encre focus:outline-none focus:ring-[3px] focus:ring-sky-dark md:min-h-[46px]';
