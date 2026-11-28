// Composants de base — voir docs/frontend.md §3.1 (styles : docs/design.md §7)
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Hammer } from 'lucide-react';

type VarianteBouton = 'primary' | 'secondary' | 'ghost' | 'outline';

const STYLES_BOUTON: Record<VarianteBouton, string> = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'bg-secondary text-white hover:bg-secondary-dark',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
  outline: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
};

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: VarianteBouton }) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 ${STYLES_BOUTON[variant]} ${className}`}
      {...props}
    />
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-sm ${className}`}>{children}</div>;
}

export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-medium ${className}`}>
      {children}
    </span>
  );
}

export function PageHeader({ titre, sousTitre, actions }: { titre: string; sousTitre?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{titre}</h1>
        {sousTitre && <p className="mt-1 text-muted">{sousTitre}</p>}
      </div>
      {actions}
    </div>
  );
}

/** Encadré « à construire » pour les écrans du squelette. */
export function AConstruire({ items, reference }: { items: string[]; reference?: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 p-5">
      <p className="mb-2 flex items-center gap-2 font-medium text-slate-600">
        <Hammer size={18} aria-hidden /> À construire
        {reference && <span className="text-sm font-normal text-muted">· docs/frontend.md {reference}</span>}
      </p>
      <ul className="list-inside list-disc space-y-1 text-sm text-slate-600">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <p className="rounded-xl bg-slate-50 p-6 text-center text-muted">{message}</p>;
}
