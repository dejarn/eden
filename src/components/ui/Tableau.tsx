// Tableaux, filtres en pastilles et recherche : registre « administratif » du portail établissement (docs/design.md §4)
import type { KeyboardEvent, ReactNode } from 'react';
import { Search } from 'lucide-react';
import { CHIP, CHIP_ACTIF, CHIP_INACTIF, FOCUS_VISIBLE } from '.';

// ---------------------------------------------------------------- Tableau

/**
 * Conteneur de tableau : carte blanche, défilement horizontal si l'écran est étroit.
 * `fixe` : colonnes de largeur égale, pour aligner plusieurs tableaux empilés.
 */
export function Tableau({ colonnes, children, label, fixe }: { colonnes: string[]; children: ReactNode; label: string; fixe?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-carte bg-surface px-2 pt-2 shadow-carte">
      <table className={`w-full min-w-[820px] border-collapse text-[15px] ${fixe ? 'table-fixed' : ''}`} aria-label={label}>
        <thead>
          <tr>
            {colonnes.map((c) => (
              <th key={c} scope="col" className="border-b-2 border-encre px-4 py-3.5 text-left text-[12.5px] font-bold uppercase tracking-[0.08em]">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

/** Ligne cliquable (souris, Entrée ou Espace). Le premier lien de la ligne reste le vrai lien pour les lecteurs d'écran. */
export function LigneCliquable({ onOuvrir, children }: { onOuvrir: () => void; children: ReactNode }) {
  const auClavier = (e: KeyboardEvent<HTMLTableRowElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOuvrir();
    }
  };
  return (
    <tr tabIndex={0} onClick={onOuvrir} onKeyDown={auClavier} className={`cursor-pointer hover:bg-survol ${FOCUS_VISIBLE}`}>
      {children}
    </tr>
  );
}

/** Cellule standard. */
export function Cellule({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <td className={`border-b border-ligne px-4 py-3.5 align-middle ${className}`}>{children}</td>;
}

/** Ligne vide (aucun résultat). */
export function LigneVide({ colonnes, message }: { colonnes: number; message: string }) {
  return (
    <tr>
      <td colSpan={colonnes} className="p-7 text-center text-muted">
        {message}
      </td>
    </tr>
  );
}

// ---------------------------------------------------------------- Filtres et recherche

/** Filtres en pastilles (boutons à bascule, un seul actif). */
export function FiltresPastilles<T extends string>({
  options,
  actif,
  onChange,
  label,
}: {
  options: { id: T; label: string; compte?: number }[];
  actif: T;
  onChange: (id: T) => void;
  label: string;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={actif === o.id} onClick={() => onChange(o.id)} className={`${CHIP} gap-1.5 ${actif === o.id ? CHIP_ACTIF : CHIP_INACTIF}`}>
          {o.label}
          {o.compte !== undefined && <span className="text-sm opacity-80">({o.compte})</span>}
        </button>
      ))}
    </div>
  );
}

/** Champ de recherche avec loupe. */
export function Recherche({ valeur, onChange, placeholder }: { valeur: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="relative block w-full sm:max-w-[360px]">
      <span className="sr-only">{placeholder}</span>
      <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
      <input
        type="search"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-h-12 w-full rounded-xl border-[1.5px] border-ligne bg-white pl-10 pr-3.5 text-encre focus:outline-none focus:ring-[3px] focus:ring-sky-dark md:min-h-[46px]"
      />
    </label>
  );
}
