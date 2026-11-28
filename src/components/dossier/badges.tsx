import { AlertOctagon, AlertTriangle, Eye, Lock, ShieldCheck } from 'lucide-react';
import { LIBELLE_NIVEAU } from '../../domain/risque';
import type { NiveauRisque, Role, Visibilite } from '../../domain/types';
import { Badge } from '../ui';

// La couleur n'est jamais le seul indicateur : libellé + icône — frontend.md §3.1 / §10, design.md §2.4

const STYLE_RISQUE: Record<NiveauRisque, string> = {
  faible: 'bg-risk-low-light text-risk-low',
  modere: 'bg-risk-medium-light text-amber-700',
  eleve: 'bg-risk-high-light text-risk-high',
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
  return <Badge className="bg-slate-100 text-slate-700">{LIBELLE_ROLE[role]}</Badge>;
}

export function VisibiliteTag({ visibilite }: { visibilite: Visibilite }) {
  return visibilite === 'interne' ? (
    <Badge className="bg-slate-100 text-slate-600">
      <Lock size={12} aria-hidden /> Interne
    </Badge>
  ) : (
    <Badge className="bg-secondary-light text-secondary">
      <Eye size={12} aria-hidden /> Partagé avec la famille
    </Badge>
  );
}
