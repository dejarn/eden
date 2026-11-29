// Agenda : rendez-vous, points de contrôle et relances — docs/frontend.md §7.3 h
// Grille de la semaine en haut, puis liste groupée par échéance (avec les relances à cocher).
import { endOfWeek, format, isBefore, isToday, parseISO, startOfDay } from 'date-fns';
import { fr } from 'date-fns/locale';
import { BellRing, CalendarDays, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Card, PageHeader } from '../../components/ui';
import type { Rappel } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getEleve } from '../../store/selectors';
import { GrilleSemaine, lundiParDefaut, type EvenementSemaine } from './agenda/GrilleSemaine';

type Groupe = 'retard' | 'aujourdhui' | 'semaine' | 'plus_tard';
const GROUPES: { id: Groupe; titre: string }[] = [
  { id: 'retard', titre: 'En retard' },
  { id: 'aujourdhui', titre: 'Aujourd’hui' },
  { id: 'semaine', titre: 'Cette semaine' },
  { id: 'plus_tard', titre: 'Plus tard' },
];

const LIBELLE_TYPE: Record<Rappel['type'] | 'rdv_dossier', string> = {
  rdv: 'Rendez-vous',
  rdv_dossier: 'Rendez-vous',
  controle_rechute: 'Point de contrôle',
  relance_famille: 'Relance famille',
  relance_partenaire: 'Relance partenaire',
};

interface Element {
  id: string;
  date: string;
  titre: string;
  dossierId: string;
  type: Rappel['type'] | 'rdv_dossier';
  rappel?: Rappel;
}

function groupeDe(iso: string, fait: boolean): Groupe {
  const d = parseISO(iso);
  if (isToday(d)) return 'aujourdhui';
  if (isBefore(d, startOfDay(new Date()))) return fait ? 'plus_tard' : 'retard';
  if (isBefore(d, endOfWeek(new Date(), { weekStartsOn: 1 }))) return 'semaine';
  return 'plus_tard';
}

export default function Agenda() {
  const { state, dispatch } = useDemo();
  const debutJour = startOfDay(new Date()).toISOString();
  const [lundi, setLundi] = useState(lundiParDefaut);

  // Grille : rendez-vous non annulés (passés compris) et rappels (les rappels « rdv » doublonnent les rendez-vous)
  const evenementsSemaine: EvenementSemaine[] = [
    ...state.rendezVous
      .filter((r) => !r.annule)
      .map((r) => ({ id: r.id, date: r.date, titre: `Rendez-vous avec ${r.participants.join(', ')}`, dossierId: r.dossierId, genre: 'rdv' as const })),
    ...state.rappels
      .filter((r) => r.type !== 'rdv')
      .map((r) => ({ id: r.id, date: r.date, titre: r.titre, dossierId: r.dossierId, genre: r.type === 'controle_rechute' ? ('controle' as const) : ('relance' as const) })),
  ].map((e) => {
    const el = getEleve(state, e.dossierId);
    return { ...e, eleve: el ? `${el.prenom} ${el.nom}` : '' };
  });

  // Rendez-vous des dossiers + points de contrôle et relances (les « rdv » des rappels doublonnent les rendez-vous)
  const elements: Element[] = [
    ...state.rendezVous
      .filter((r) => !r.annule && r.date >= debutJour)
      .map((r): Element => ({ id: r.id, date: r.date, titre: `Rendez-vous avec ${r.participants.join(', ')}`, dossierId: r.dossierId, type: 'rdv_dossier' })),
    ...state.rappels
      .filter((r) => r.type !== 'rdv' && !(r.fait && r.date < debutJour))
      .map((r): Element => ({ id: r.id, date: r.date, titre: r.titre, dossierId: r.dossierId, type: r.type, rappel: r })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader surtitre="Espace établissement" titre="Agenda" sousTitre="Rendez-vous, points de contrôle et relances de tous les élèves" />
      <GrilleSemaine lundi={lundi} onChange={setLundi} evenements={evenementsSemaine} />
      <h2 className="mb-4 mt-8 font-titre text-xl font-bold md:text-2xl">À faire et à venir</h2>
      <div className="space-y-6">
        {GROUPES.map(({ id, titre }) => {
          const liste = elements.filter((e) => groupeDe(e.date, !!e.rappel?.fait) === id);
          if (liste.length === 0) return null;
          return (
            <section key={id}>
              <h3 className={`mb-2 font-bold ${id === 'retard' ? 'text-alerte' : ''}`}>
                {titre} ({liste.length})
              </h3>
              <Card className="py-2">
                <ul className="divide-y divide-ligne">
                  {liste.map((e) => {
                    const eleve = getEleve(state, e.dossierId);
                    const Icone = e.type === 'rdv_dossier' ? CalendarDays : e.type === 'controle_rechute' ? ShieldCheck : BellRing;
                    return (
                      <li key={e.id} className="flex flex-wrap items-center gap-3 py-3">
                        {e.rappel ? (
                          <input
                            type="checkbox"
                            checked={e.rappel.fait}
                            onChange={() => dispatch({ type: 'BASCULER_RAPPEL', id: e.id })}
                            aria-label={`Marquer « ${e.titre} » comme fait`}
                            className="h-4 w-4 accent-primary"
                          />
                        ) : (
                          <span className="w-4" aria-hidden />
                        )}
                        <Icone size={18} className="text-slate-500" aria-hidden />
                        <div className="min-w-0 flex-1">
                          <p className={e.rappel?.fait ? 'text-muted line-through' : 'font-medium'}>{e.titre}</p>
                          <p className="text-sm text-muted">
                            <Link to={`/etablissement/dossiers/${e.dossierId}`} className="hover:text-primary hover:underline">
                              {eleve?.prenom} {eleve?.nom}
                            </Link>{' '}
                            · <span className="first-letter:uppercase">{format(parseISO(e.date), "EEEE d MMMM, HH'h'mm", { locale: fr })}</span>
                          </p>
                        </div>
                        <Badge className="bg-slate-100 text-slate-700">{LIBELLE_TYPE[e.type]}</Badge>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </section>
          );
        })}
      </div>
    </>
  );
}
