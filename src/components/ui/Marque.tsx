// Logo et mascotte — docs/design.md §6
import logoNavy from '../../assets/logo-paulo.svg';
import logoBlanc from '../../assets/logo-paulo-blanc.svg';
import accueil from '../../assets/mascotte/accueil.webp';
import bienveillance from '../../assets/mascotte/bienveillance.webp';
import calendrier from '../../assets/mascotte/calendrier.webp';
import communaute from '../../assets/mascotte/communaute.webp';
import dialogue from '../../assets/mascotte/dialogue.webp';
import ecoute from '../../assets/mascotte/ecoute.webp';
import encouragement from '../../assets/mascotte/encouragement.webp';
import idee from '../../assets/mascotte/idee.webp';
import lecture from '../../assets/mascotte/lecture.webp';
import ordinateur from '../../assets/mascotte/ordinateur.webp';
import prise from '../../assets/mascotte/prise.webp';
import protection from '../../assets/mascotte/protection.webp';
import recherche from '../../assets/mascotte/recherche.webp';
import reussite from '../../assets/mascotte/reussite.webp';
import tablette from '../../assets/mascotte/tablette.webp';

/** Logo Paulo (mini-capybara + wordmark). `blanc` : wordmark blanc, pour les fonds navy. */
export function Logo({ blanc = false, className = 'h-8 w-auto' }: { blanc?: boolean; className?: string }) {
  return <img src={blanc ? logoBlanc : logoNavy} alt="Paulo" className={className} />;
}

const POSES = {
  accueil,
  bienveillance,
  calendrier,
  communaute,
  dialogue,
  ecoute,
  encouragement,
  idee,
  lecture,
  ordinateur,
  prise,
  protection,
  recherche,
  reussite,
  tablette,
};

export type PoseMascotte = keyof typeof POSES;

/**
 * Mascotte décorative, mobile uniquement (jamais sur desktop — décision de charte).
 * Par défaut : 88 px, posée en haut à droite de l'écran, le texte reste à gauche.
 */
export function Mascotte({ pose, taille = 88, className = '' }: { pose: PoseMascotte; taille?: number; className?: string }) {
  return (
    <img
      src={POSES[pose]}
      alt=""
      aria-hidden
      width={taille}
      height={taille}
      className={`pointer-events-none h-auto shrink-0 drop-shadow-[0_6px_8px_rgba(20,34,74,0.14)] md:hidden ${className}`}
    />
  );
}
