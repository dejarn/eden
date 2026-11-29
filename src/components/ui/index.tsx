// Composants de base — voir docs/frontend.md §3.1 (styles : docs/design.md §4)
// Charte Paulo v2, commune à tout le site : style « app » sur mobile, style « dashboard » à partir de md (900 px).
// Le contexte de charte reste exposé (paulo / etablissement) pour les rares écarts de contenu entre portails.
import { createContext, useContext, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ChevronRight, Hammer, Phone, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Mascotte, type PoseMascotte } from './Marque';

export { Logo, Mascotte, type PoseMascotte } from './Marque';

export type Charte = 'paulo' | 'etablissement';

const CharteContext = createContext<Charte>('paulo');

export function CharteProvider({ charte, children }: { charte: Charte; children: ReactNode }) {
  return <CharteContext.Provider value={charte}>{children}</CharteContext.Provider>;
}

export const useCharte = () => useContext(CharteContext);

/** Anneau de focus commun (contour bleu de 3 px, comme le concept UI). */
export const FOCUS_VISIBLE = 'focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark focus-visible:ring-offset-1';

// ---------------------------------------------------------------- Bouton

/**
 * primary : action principale (sky, texte navy) · secondary / outline : contour navy ·
 * ghost : sans fond · navy : bouton plein foncé · danger : action destructive.
 */
export type VarianteBouton = 'primary' | 'secondary' | 'ghost' | 'outline' | 'navy' | 'danger';

// Mobile : 48 px, rayon 14. Desktop : 46 px, rayon 12.
const BASE_BOUTON =
  'inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border-2 border-transparent px-5 text-base font-bold transition duration-150 disabled:cursor-not-allowed disabled:opacity-50 md:min-h-[46px] md:rounded-xl ' +
  FOCUS_VISIBLE;

const STYLES_BOUTON: Record<VarianteBouton, string> = {
  primary: 'fond-sky text-encre hover:brightness-105 md:shadow-bouton',
  secondary: 'border-encre bg-white/55 text-encre hover:bg-pale',
  outline: 'border-encre bg-white/55 text-encre hover:bg-pale',
  ghost: 'bg-transparent text-encre hover:bg-pale',
  navy: 'bg-bleu text-fond hover:bg-bleu-2',
  danger: 'bg-alerte text-white hover:brightness-110',
};

/** Classes d'un bouton, pour styler aussi un `<Link>` comme un bouton. */
export function classesBouton(_charte: Charte, variante: VarianteBouton = 'primary') {
  return `${BASE_BOUTON} ${STYLES_BOUTON[variante]}`;
}

export function Button({
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: VarianteBouton }) {
  return <button className={`${classesBouton(useCharte(), variant)} ${className}`} {...props} />;
}

// ---------------------------------------------------------------- Carte, badge

// Mobile : carte bordée, sans ombre. Desktop : rayon 20, ombre douce, sans bordure.
const STYLE_CARTE = 'rounded-2xl border border-ligne bg-surface p-5 md:rounded-carte md:border-transparent md:shadow-carte';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`${STYLE_CARTE} ${className}`}>{children}</div>;
}

/** Variantes de carte du concept UI : pâle (info) et navy (mise en avant). */
export const CARTE_PALE = 'rounded-2xl border border-[#B5D3F5] bg-pale p-5 md:rounded-carte md:border-transparent md:bg-slate-100';
export const CARTE_NAVY = 'fond-navy rounded-2xl p-5 text-fond md:rounded-carte md:shadow-carte';

/** Classes à ajouter à une carte cliquable. */
export const CARTE_CLIQUABLE: Record<Charte, string> = {
  paulo: 'transition duration-150 hover:border-lien md:hover:shadow-[0_8px_24px_rgba(20,34,74,0.14)]',
  etablissement: 'transition duration-150 hover:border-lien md:hover:shadow-[0_8px_24px_rgba(20,34,74,0.14)]',
};

/** Étiquette en pilule (12,5 px, gras). La couleur est passée par `className`. */
export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-bold ${className}`}>
      {children}
    </span>
  );
}

/** Tons d'étiquette du concept UI (classes complètes). */
export const TAG = {
  neutre: 'bg-slate-100 text-encre',
  pale: 'bg-pale text-lien',
  navy: 'bg-bleu text-white',
  contour: 'border-2 border-encre bg-transparent py-0 text-encre',
  ok: 'bg-ok-light text-ok',
  alerte: 'bg-alerte-light text-alerte',
} as const;

/** Filtres en pastilles (chips) : 44 px sur mobile, 40 px sur desktop ; actif = navy. */
export const CHIP = `inline-flex min-h-11 items-center justify-center rounded-full border-[1.5px] px-4 transition duration-150 md:min-h-10 ${FOCUS_VISIBLE}`;
export const CHIP_ACTIF = 'border-bleu bg-bleu font-bold text-white';
export const CHIP_INACTIF = 'border-[#8A8F98] bg-white/60 text-encre hover:bg-pale';

/** Surtitre en petites capitales (eyebrow). */
export function Surtitre({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[12.5px] font-bold uppercase tracking-[0.1em] text-lien ${className}`}>{children}</p>;
}

// Teintes des cartes de chiffres : 1re blanche, puis bleus alternés (classes complètes)
const TEINTES_CHIFFRE = ['bg-white', 'bg-teinte-1', 'bg-teinte-2', 'bg-teinte-3'] as const;

/**
 * Carte de chiffre clé (KPI) : libellé en majuscules, chiffre serif, détail. `rang` choisit la teinte.
 * Avec `to`, la carte devient un lien vers la liste correspondante (un chemin, ou une ancre `#id` de la page).
 */
export function CarteChiffre({ libelle, valeur, detail, rang = 0, to }: { libelle: string; valeur: ReactNode; detail?: string; rang?: number; to?: string }) {
  const classes = `flex flex-col gap-1 rounded-2xl border border-ligne p-4 md:rounded-[18px] md:border-transparent md:px-5 md:py-[18px] md:shadow-carte ${TEINTES_CHIFFRE[rang % 4]}`;
  const contenu = (
    <>
      <span className="flex items-center justify-between gap-2 text-[12.5px] font-bold uppercase tracking-[0.1em] text-lien">
        {libelle}
        {to && <ChevronRight size={16} className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />}
      </span>
      <b className="font-titre text-[32px] leading-[1.05] tracking-[-0.03em] md:text-[40px]">{valeur}</b>
      {detail && <small className="text-sm text-muted">{detail}</small>}
    </>
  );
  if (!to) return <div className={classes}>{contenu}</div>;
  const lien = `group ${classes} ${CARTE_CLIQUABLE.etablissement} ${FOCUS_VISIBLE}`;
  return to.startsWith('#') ? (
    <a href={to} className={lien}>
      {contenu}
    </a>
  ) : (
    <Link to={to} className={lien}>
      {contenu}
    </Link>
  );
}

// ---------------------------------------------------------------- Pictogrammes et encarts

type TonPastille = 'vert' | 'bleu' | 'jaune' | 'orange' | 'blanc';

const STYLE_PASTILLE: Record<TonPastille, string> = {
  vert: 'bg-teinte-3 text-encre',
  bleu: 'bg-teinte-2 text-encre',
  jaune: 'bg-ok-light text-ok',
  orange: 'bg-sky text-encre',
  blanc: 'bg-surface text-encre',
};

const TAILLE_PASTILLE = { md: 'h-10 w-10 rounded-xl', lg: 'h-14 w-14 rounded-2xl' };

/** Pictogramme posé dans un carré arrondi bleu pâle — design.md §5. */
export function Pastille({ icone: Icone, ton = 'vert', taille = 'md' }: { icone: LucideIcon; ton?: TonPastille; taille?: 'md' | 'lg' }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${TAILLE_PASTILLE[taille]} ${STYLE_PASTILLE[ton]}`}>
      <Icone size={taille === 'lg' ? 26 : 20} strokeWidth={2} aria-hidden />
    </span>
  );
}

type TonEncart = 'info' | 'positif';

const STYLE_ENCART: Record<TonEncart, { fond: string; pastille: TonPastille }> = {
  info: { fond: 'border-[#B5D3F5] bg-pale', pastille: 'blanc' },
  positif: { fond: 'border-[#B6DCC4] bg-ok-light', pastille: 'blanc' },
};

/** Encart d'information ou de confirmation — design.md §4. */
export function Encart({ ton = 'info', icone, titre, children }: { ton?: TonEncart; icone: LucideIcon; titre?: string; children?: ReactNode }) {
  const style = STYLE_ENCART[ton];
  return (
    <div className={`flex items-start gap-4 rounded-2xl border p-5 md:rounded-carte ${style.fond}`}>
      <Pastille icone={icone} ton={style.pastille} />
      <div className="min-w-0 flex-1">
        {titre && <p className="font-titre text-lg font-bold text-encre">{titre}</p>}
        {children && <div className="text-encre">{children}</div>}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- En-tête de page, états

/**
 * En-tête de page : surtitre, titre serif (28 px mobile, 34 px desktop), actions à droite.
 * `mascotte` : pose affichée à droite du titre sur mobile seulement.
 */
export function PageHeader({
  titre,
  sousTitre,
  surtitre,
  actions,
  mascotte,
}: {
  titre: string;
  sousTitre?: string;
  surtitre?: string;
  actions?: ReactNode;
  mascotte?: PoseMascotte;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex w-full min-w-0 items-start gap-3 md:w-auto md:flex-1">
        <div className="min-w-0 flex-1">
          {surtitre && <Surtitre className="mb-1.5">{surtitre}</Surtitre>}
          <h1 className="font-titre text-[28px] font-bold leading-[1.15] text-encre md:text-[34px]">{titre}</h1>
          {sousTitre && <p className="mt-1 text-sm text-muted md:text-base">{sousTitre}</p>}
        </div>
        {mascotte && <Mascotte pose={mascotte} />}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </div>
  );
}

/** Encadré « à construire » pour les écrans du squelette. */
export function AConstruire({ items, reference }: { items: string[]; reference?: string }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-ligne bg-surface/60 p-5 text-muted md:rounded-carte">
      <p className="mb-2 flex items-center gap-2 font-bold text-encre">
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

export function EmptyState({ message }: { message: string }) {
  return <p className="rounded-2xl border border-ligne bg-surface p-7 text-center text-muted md:rounded-carte md:border-transparent md:shadow-carte">{message}</p>;
}

/** Encart 3018 : carte navy — design.md §4 */
export function Encart3018() {
  return (
    <section className={`grid grid-cols-[auto_1fr] items-center gap-4 sm:flex ${CARTE_NAVY}`}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky">
        <Phone size={24} aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-sky">Urgence ou besoin de parler&nbsp;?</p>
        <p className="mt-0.5 text-[#C9D3EC]">Gratuit, anonyme et confidentiel, 7 jours sur 7.</p>
      </div>
      <a
        href="tel:3018"
        className="fond-sky col-span-2 rounded-xl px-6 py-2 text-center font-titre text-2xl font-bold text-encre focus:outline-none focus-visible:ring-[3px] focus-visible:ring-white"
      >
        3018
      </a>
    </section>
  );
}
