// Composants de base — voir docs/frontend.md §3.1 (styles : docs/design.md §7)
// Chaque composant lit la charte courante : « paulo » (accueil public, portail parents)
// ou « etablissement » (thème actuel, refonte en cours).
import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Hammer, Phone, type LucideIcon } from 'lucide-react';

export type Charte = 'paulo' | 'etablissement';

const CharteContext = createContext<Charte>('paulo');

export function CharteProvider({ charte, children }: { charte: Charte; children: ReactNode }) {
  return <CharteContext.Provider value={charte}>{children}</CharteContext.Provider>;
}

export const useCharte = () => useContext(CharteContext);

// ---------------------------------------------------------------- Bouton

export type VarianteBouton = 'primary' | 'secondary' | 'ghost' | 'outline';

const BASE_BOUTON: Record<Charte, string> = {
  paulo:
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-semibold transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-2 focus-visible:ring-offset-fond disabled:opacity-50',
  etablissement:
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50',
};

const STYLES_BOUTON: Record<Charte, Record<VarianteBouton, string>> = {
  paulo: {
    // Action : texte foncé sur orange (blanc sur orange interdit, design.md §2.3)
    primary: 'bg-orange text-encre shadow-sm hover:-translate-y-0.5 hover:bg-orange-dark hover:shadow-md',
    secondary: 'border-2 border-bleu bg-surface text-bleu hover:bg-bleu-light',
    ghost: 'bg-transparent text-bleu hover:bg-bleu-light',
    outline: 'border-2 border-bleu bg-surface text-bleu hover:bg-bleu-light',
  },
  etablissement: {
    primary: 'bg-primary text-white hover:bg-primary-dark',
    secondary: 'bg-secondary text-white hover:bg-secondary-dark',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100',
    outline: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
  },
};

/** Classes d'un bouton, pour styler aussi un `<Link>` comme un bouton. */
export function classesBouton(charte: Charte, variante: VarianteBouton = 'primary') {
  return `${BASE_BOUTON[charte]} ${STYLES_BOUTON[charte][variante]}`;
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: VarianteBouton }) {
  const charte = useCharte();
  return <button className={`${classesBouton(charte, variant)} ${className}`} {...props} />;
}

// ---------------------------------------------------------------- Carte, badge

const STYLE_CARTE: Record<Charte, string> = {
  paulo: 'rounded-3xl bg-surface p-6 shadow-sm shadow-bleu/10',
  etablissement: 'rounded-2xl border border-slate-100 bg-white p-5 shadow-sm',
};

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`${STYLE_CARTE[useCharte()]} ${className}`}>{children}</div>;
}

/** Classes à ajouter à une carte cliquable (soulèvement au survol). */
export const CARTE_CLIQUABLE: Record<Charte, string> = {
  paulo: 'transition duration-150 hover:-translate-y-1 hover:shadow-md',
  etablissement: 'transition hover:shadow-md',
};

export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-sm font-medium ${className}`}>
      {children}
    </span>
  );
}

// ---------------------------------------------------------------- Pictogrammes et encarts (charte Paulo)

type TonPastille = 'vert' | 'bleu' | 'jaune' | 'orange' | 'blanc';

const STYLE_PASTILLE: Record<TonPastille, string> = {
  vert: 'bg-vert-light text-bleu',
  bleu: 'bg-bleu-light text-bleu',
  jaune: 'bg-jaune-light text-encre',
  orange: 'bg-orange text-encre',
  blanc: 'bg-surface text-bleu',
};

const TAILLE_PASTILLE = { md: 'h-10 w-10', lg: 'h-14 w-14' };

/** Pictogramme posé dans un cercle coloré — design.md §5. */
export function Pastille({ icone: Icone, ton = 'vert', taille = 'md' }: { icone: LucideIcon; ton?: TonPastille; taille?: 'md' | 'lg' }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full ${TAILLE_PASTILLE[taille]} ${STYLE_PASTILLE[ton]}`}>
      <Icone size={taille === 'lg' ? 26 : 20} strokeWidth={2} aria-hidden />
    </span>
  );
}

type TonEncart = 'info' | 'positif';

const STYLE_ENCART: Record<TonEncart, { fond: string; pastille: TonPastille }> = {
  info: { fond: 'bg-vert-light', pastille: 'bleu' },
  positif: { fond: 'bg-jaune-light', pastille: 'blanc' },
};

/** Encart d'information ou de confirmation — design.md §7. */
export function Encart({ ton = 'info', icone, titre, children }: { ton?: TonEncart; icone: LucideIcon; titre?: string; children?: ReactNode }) {
  const style = STYLE_ENCART[ton];
  return (
    <div className={`flex items-start gap-4 rounded-3xl p-5 ${style.fond}`}>
      <Pastille icone={icone} ton={style.pastille} />
      <div className="min-w-0 flex-1">
        {titre && <p className="font-titre text-lg font-semibold text-bleu">{titre}</p>}
        {children && <div className="text-encre">{children}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- En-tête de page, états

const STYLE_TITRE: Record<Charte, string> = {
  paulo: 'font-titre text-2xl font-semibold text-bleu md:text-3xl',
  etablissement: 'text-2xl font-semibold',
};

export function PageHeader({ titre, sousTitre, actions }: { titre: string; sousTitre?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className={STYLE_TITRE[useCharte()]}>{titre}</h1>
        {sousTitre && <p className="mt-1 text-muted">{sousTitre}</p>}
      </div>
      {actions}
    </div>
  );
}

const STYLE_A_CONSTRUIRE: Record<Charte, string> = {
  paulo: 'rounded-3xl border-2 border-dashed border-bleu/30 bg-surface/60 p-5 text-encre',
  etablissement: 'rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 p-5 text-slate-600',
};

/** Encadré « à construire » pour les écrans du squelette. */
export function AConstruire({ items, reference }: { items: string[]; reference?: string }) {
  return (
    <div className={STYLE_A_CONSTRUIRE[useCharte()]}>
      <p className="mb-2 flex items-center gap-2 font-medium">
        <Hammer size={18} aria-hidden /> À construire
        {reference && <span className="text-sm font-normal text-muted">· docs/frontend.md {reference}</span>}
      </p>
      <ul className="list-inside list-disc space-y-1 text-sm">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

const STYLE_VIDE: Record<Charte, string> = {
  paulo: 'rounded-3xl bg-surface p-6 text-center text-muted',
  etablissement: 'rounded-xl bg-slate-50 p-6 text-center text-muted',
};

export function EmptyState({ message }: { message: string }) {
  return <p className={STYLE_VIDE[useCharte()]}>{message}</p>;
}

/** Encart 3018 — design.md §7 */
export function Encart3018() {
  return (
    <section className="grid grid-cols-[auto_1fr] items-center gap-4 rounded-3xl bg-bleu p-6 text-white sm:flex">
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/15">
        <Phone size={26} aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-titre text-lg font-semibold">Urgence ou besoin de parler&nbsp;?</p>
        <p className="text-white/90">Gratuit, anonyme et confidentiel, 7 jours sur 7.</p>
      </div>
      <a
        href="tel:3018"
        className="col-span-2 rounded-full bg-white px-6 py-2 text-center font-titre text-2xl font-bold text-bleu transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-bleu"
      >
        3018
      </a>
    </section>
  );
}
