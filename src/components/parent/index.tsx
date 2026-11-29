// Composants du portail parents (charte Paulo) — docs/frontend.md §7.4, docs/design.md
import { useState, type ReactNode } from 'react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  Brain,
  Building2,
  ChevronDown,
  ChevronRight,
  Handshake,
  type LucideIcon,
  Phone,
  Scale,
  Smartphone,
  Stethoscope,
  User,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { LIBELLE_TYPE_PARTENAIRE, getPartenaire } from '../../data/partenaires';
import { libelleParent } from '../../domain/risque';
import type { Eleve, Partenaire } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import type { RdvParent } from '../../store/selectors';
import { getDossierEnfant, getEleve } from '../../store/selectors';
import { Badge, CARTE_CLIQUABLE, CHIP, CHIP_ACTIF, CHIP_INACTIF, Card, Pastille } from '../ui';

export const FOCUS = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-2 focus-visible:ring-offset-fond';

// ---------------------------------------------------------------- Dates

export const dateLongue = (iso: string) => format(parseISO(iso), 'EEEE d MMMM', { locale: fr });
export const dateCourte = (iso: string) => format(parseISO(iso), 'dd/MM/yyyy');
export const heure = (iso: string) => format(parseISO(iso), "HH'h'mm");

// ---------------------------------------------------------------- Titres de section

export function TitreSection({ icone, children, action }: { icone?: LucideIcon; children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="flex items-center gap-3 font-titre text-xl font-bold text-bleu">
        {icone && <Pastille icone={icone} ton="vert" />}
        {children}
      </h2>
      {action}
    </div>
  );
}

// ---------------------------------------------------------------- Enfant

export function CarteEnfant({ eleve, extra }: { eleve: Eleve; extra?: ReactNode }) {
  const { state } = useDemo();
  const dossier = getDossierEnfant(state, eleve.id);
  const etab = state.etablissements.find((x) => x.id === eleve.etablissementId);
  return (
    <Link to={`/parent/enfants/${eleve.id}`} className={`group block rounded-2xl md:rounded-carte ${FOCUS}`}>
      <Card className={`flex h-full items-center gap-4 ${CARTE_CLIQUABLE.paulo}`}>
        <Pastille icone={User} ton={dossier ? 'vert' : 'jaune'} taille="lg" />
        <div className="min-w-0 flex-1">
          <p className="font-titre text-xl font-bold text-bleu">{eleve.prenom}</p>
          <p className="text-muted">
            {eleve.classe}
            {etab && ` · ${etab.nom}`}
          </p>
          <p className="mt-1 font-medium">{dossier ? libelleParent(dossier.niveauRisque) : 'Aucune situation signalée'}</p>
          {extra}
        </div>
        <ChevronRight className="shrink-0 text-bleu transition group-hover:translate-x-1" aria-hidden />
      </Card>
    </Link>
  );
}

// ---------------------------------------------------------------- Partenaires

export const ICONE_PARTENAIRE: Record<Partenaire['type'], LucideIcon> = {
  psychologue: Brain,
  avocat: Scale,
  association: Users,
  mediateur: Handshake,
  numerique: Smartphone,
  medical: Stethoscope,
  national: Phone,
};

export function BadgeTarif({ gratuit }: { gratuit: boolean }) {
  return <Badge className={gratuit ? 'bg-pale text-lien' : 'bg-slate-100 text-muted'}>{gratuit ? 'Gratuit' : 'Payant'}</Badge>;
}

// ---------------------------------------------------------------- Rendez-vous

export function CarteRdv({ rdv, actions }: { rdv: RdvParent; actions?: ReactNode }) {
  const { state } = useDemo();
  const eleve = getEleve(state, rdv.eleveId);
  const pro = rdv.partenaireId ? getPartenaire(rdv.partenaireId) : undefined;
  const Icone = pro ? ICONE_PARTENAIRE[pro.type] : Building2;

  return (
    <Card className={rdv.annule ? 'opacity-75' : ''}>
      <div className="flex flex-wrap items-start gap-4">
        <div className="flex w-20 shrink-0 flex-col items-center rounded-2xl bg-bleu-light px-2 py-2 text-center text-bleu">
          <span className="text-sm font-medium capitalize">{format(parseISO(rdv.date), 'EEE', { locale: fr })}</span>
          <span className="font-titre text-2xl font-bold leading-none">{format(parseISO(rdv.date), 'd')}</span>
          <span className="text-sm">{format(parseISO(rdv.date), 'MMM', { locale: fr })}</span>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={rdv.origine === 'etablissement' ? 'bg-bleu text-white' : 'bg-pale text-lien'}>
              <Icone size={14} aria-hidden /> {rdv.origine === 'etablissement' ? 'Établissement' : 'Professionnel'}
            </Badge>
            {rdv.annule && <Badge className="bg-fond text-muted">Annulé</Badge>}
          </div>
          <p className="mt-2 font-titre text-lg font-bold text-bleu">
            {pro ? pro.nom : 'Rendez-vous à l’établissement'}
            <span className="font-sans text-base font-medium text-encre"> · {heure(rdv.date)}</span>
          </p>
          <p className="text-muted">
            Pour {eleve?.prenom}
            {pro && ` · ${LIBELLE_TYPE_PARTENAIRE[pro.type]}`}
            {rdv.motif && ` · ${rdv.motif}`}
          </p>
          {pro?.adresse && <p className="text-muted">{pro.adresse}</p>}
          {rdv.participants && <p className="text-muted">Avec {rdv.participants.join(', ')}</p>}
          {rdv.compteRendu && (
            <p className="mt-3 rounded-2xl bg-fond/60 px-4 py-3">
              <span className="font-medium">Compte rendu : </span>
              {rdv.compteRendu}
            </p>
          )}
          {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
        </div>
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------- Onglets et accordéon

export function Onglets<T extends string>({ onglets, actif, onChange, label }: { onglets: { id: T; label: string }[]; actif: T; onChange: (id: T) => void; label: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="tablist" aria-label={label}>
      {onglets.map((o) => (
        <button
          key={o.id}
          role="tab"
          aria-selected={actif === o.id}
          onClick={() => onChange(o.id)}
          className={`${CHIP} ${actif === o.id ? CHIP_ACTIF : CHIP_INACTIF}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Accordeon({ titre, children }: { titre: string; children: ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <div className="rounded-2xl border border-ligne bg-surface md:rounded-carte md:border-transparent md:shadow-carte">
      <button
        onClick={() => setOuvert(!ouvert)}
        aria-expanded={ouvert}
        className={`flex min-h-11 w-full items-center justify-between gap-4 rounded-2xl md:rounded-carte px-5 py-4 text-left font-bold text-encre ${FOCUS}`}
      >
        {titre}
        <ChevronDown className={`shrink-0 transition duration-150 ${ouvert ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {ouvert && <div className="px-5 pb-5 text-encre">{children}</div>}
    </div>
  );
}

/** Sélecteur d'enfant en cartes radio (signalement, réservation). */
export function ChoixEnfant({ enfants, valeur, onChange }: { enfants: Eleve[]; valeur?: string; onChange: (id: string) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Enfant concerné">
      {enfants.map((e) => (
        <button
          key={e.id}
          role="radio"
          aria-checked={valeur === e.id}
          onClick={() => onChange(e.id)}
          className={`flex min-h-11 items-center gap-3 rounded-2xl md:rounded-carte border-2 px-5 py-4 text-left transition duration-150 ${FOCUS} ${
            valeur === e.id ? 'border-bleu bg-survol' : 'border-ligne bg-white hover:border-lien'
          }`}
        >
          <Pastille icone={User} ton="vert" />
          <span>
            <span className="block font-titre text-lg font-bold text-bleu">{e.prenom}</span>
            <span className="text-muted">{e.classe}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

