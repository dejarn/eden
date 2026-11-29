import { AlertOctagon, AlertTriangle, Eye, Lock, ShieldCheck } from 'lucide-react';
import { LIBELLE_NIVEAU } from '../../domain/risque';
import type { NiveauRisque, Role, Visibilite } from '../../domain/types';
import { Badge, TAG } from '../ui';

// La couleur n'est jamais le seul indicateur : libellé + icône — frontend.md §3.1 / §10, design.md §2.4

const STYLE_RISQUE: Record<NiveauRisque, string> = {
  faible: 'bg-niveau-faible-light text-niveau-faible',
  modere: 'bg-niveau-modere-light text-niveau-modere',
  eleve: 'bg-niveau-eleve-light text-niveau-eleve',
};

const ICONE_RISQUE = { faible: ShieldCheck, modere: AlertTriangle, eleve: AlertOctagon };

export function RisqueBadge({ niveau }: { niveau: NiveauRisque }) {
  const Icone = ICONE_RISQUE[niveau];
  return (
    <Badge className={STYLE_RISQUE[niveau]}>
      <Icone size={14} aria-hidden /> {LIBELLE_NIVEAU[niveau]}
    </Badge>
  );
}

export const LIBELLE_ROLE: Record<Role, string> = {
  cible: 'Élève ciblé',
  auteur_presume: 'Auteur présumé',
  temoin: 'Témoin',
};

export function RoleBadge({ role }: { role: Role }) {
  return <Badge className={TAG.neutre}>{LIBELLE_ROLE[role]}</Badge>;
}

export function VisibiliteTag({ visibilite }: { visibilite: Visibilite }) {
  return visibilite === 'interne' ? (
    <Badge className={TAG.neutre}>
      <Lock size={12} aria-hidden /> Interne
    </Badge>
  ) : (
    <Badge className={TAG.pale}>
      <Eye size={12} aria-hidden /> Partagé avec la famille
    </Badge>
  );
}
