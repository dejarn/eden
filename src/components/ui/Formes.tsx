// Formes décoratives inspirées du moodboard — docs/design.md §4
// Toujours décoratives (aria-hidden) et réservées à l'accueil public et à l'accueil parent.

/** Spirale d'Archimède centrée en (cx, cy), du rayon 0 au rayon `rayon`. */
function cheminSpirale(cx: number, cy: number, rayon: number, tours: number) {
  const pas = 0.15;
  const fin = tours * 2 * Math.PI;
  const points: string[] = [];
  for (let t = 0; t <= fin; t += pas) {
    const r = (rayon * t) / fin;
    points.push(`${(cx + r * Math.cos(t)).toFixed(1)},${(cy + r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${points.join(' L')}`;
}

const SPIRALE = cheminSpirale(55, 50, 46, 3.2);

/** Spirale bleue sur disque vert. */
export function FormeSpirale({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 100" className={className} aria-hidden focusable="false">
      <circle cx="62" cy="48" r="40" className="fill-vert" />
      <path d={SPIRALE} fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-bleu" />
    </svg>
  );
}

/** Soleil : disque orange, cercle et rayons jaunes. */
export function FormeSoleil({ className = '' }: { className?: string }) {
  const rayons = Array.from({ length: 12 }, (_, i) => (i * Math.PI * 2) / 12);
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden focusable="false">
      <circle cx="64" cy="64" r="26" className="fill-orange" />
      <circle cx="56" cy="58" r="24" fill="none" strokeWidth="4" className="stroke-jaune" />
      {rayons.map((a) => (
        <line
          key={a}
          x1={60 + 36 * Math.cos(a)}
          y1={60 + 36 * Math.sin(a)}
          x2={60 + 50 * Math.cos(a)}
          y2={60 + 50 * Math.sin(a)}
          strokeWidth="5"
          strokeLinecap="round"
          className="stroke-jaune"
        />
      ))}
    </svg>
  );
}

/** Cercle bleu plein traversé d'un éclat vert. */
export function FormeCercle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden focusable="false">
      <circle cx="50" cy="50" r="46" className="fill-bleu" />
      <path d="M36 40 L48 22 L46 40 L116 38 L46 48 L40 66 Z" className="fill-vert" />
    </svg>
  );
}
