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
    <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
      <h2 className="text-lg font-semibold">{titre}</h2>
      <button
        data-fermer
        onClick={onClose}
        aria-label="Fermer"
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 p-4" onMouseDown={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl bg-white shadow-xl focus:outline-none"
      >
        <EnTete titre={titre} onClose={onClose} />
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}

export function Tiroir({ ouvert, titre, onClose, children }: { ouvert: boolean; titre: string; onClose: () => void; children: ReactNode }) {
  const ref = usePanneau(ouvert, onClose);
  if (!ouvert) return null;
  return createPortal(
    <div className="fixed inset-0 z-[60] flex justify-end bg-slate-900/40" onMouseDown={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titre}
        tabIndex={-1}
        onMouseDown={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-xl flex-col bg-white shadow-xl focus:outline-none"
      >
        <EnTete titre={titre} onClose={onClose} />
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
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
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-16 z-[70] flex justify-center px-4">
      {message && <p className="pointer-events-auto rounded-xl bg-slate-800 px-5 py-3 font-medium text-white shadow-lg">{message}</p>}
    </div>,
    document.body,
  );
}

/** Champ de formulaire du portail établissement. */
export const CHAMP_ETAB =
  'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30';
