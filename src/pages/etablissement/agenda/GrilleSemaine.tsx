// Agenda : grille de la semaine (lundi–vendredi, 8 h–18 h) — docs/frontend.md §7.3 h
import { addDays, addWeeks, format, getHours, isSameDay, isToday, isWeekend, parseISO, startOfWeek } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../../components/ui';

export type GenreEvenement = 'rdv' | 'controle' | 'relance';

export interface EvenementSemaine {
  id: string;
  date: string;
  titre: string;
  eleve: string;
  dossierId: string;
  genre: GenreEvenement;
}

const HEURES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

// Le genre est écrit en toutes lettres dans chaque événement : la couleur n'est pas le seul indicateur.
const STYLE_EVENEMENT: Record<GenreEvenement, string> = {
  rdv: 'bg-sky',
  controle: 'bg-teinte-2',
  relance: 'border-[1.5px] border-dashed border-lien bg-white',
};
export const LIBELLE_GENRE: Record<GenreEvenement, string> = { rdv: 'Rendez-vous', controle: 'Point de contrôle', relance: 'Relance' };

/** Lundi de la semaine affichée par défaut : la semaine prochaine si l’on est le week-end. */
export const lundiParDefaut = () => {
  const auj = new Date();
  return startOfWeek(isWeekend(auj) ? addDays(auj, 2) : auj, { weekStartsOn: 1 });
};

export function GrilleSemaine({ lundi, onChange, evenements }: { lundi: Date; onChange: (lundi: Date) => void; evenements: EvenementSemaine[] }) {
  const jours = [0, 1, 2, 3, 4].map((i) => addDays(lundi, i));
  const vendredi = jours[4];
  const enDehors = evenements.filter((e) => {
    const d = parseISO(e.date);
    return d >= lundi && d < addDays(lundi, 5) && !HEURES.includes(getHours(d));
  }).length;

  return (
    <section aria-labelledby="titre-semaine" className="space-y-3">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button variant="secondary" className="!min-h-[38px] !px-3" onClick={() => onChange(addWeeks(lundi, -1))} aria-label="Semaine précédente">
          <ChevronLeft size={18} aria-hidden />
        </Button>
        <h2 id="titre-semaine" className="min-w-[200px] text-center font-bold">
          {format(lundi, 'd MMM', { locale: fr })} – {format(vendredi, 'd MMM yyyy', { locale: fr })}
        </h2>
        <Button variant="secondary" className="!min-h-[38px] !px-3" onClick={() => onChange(addWeeks(lundi, 1))} aria-label="Semaine suivante">
          <ChevronRight size={18} aria-hidden />
        </Button>
        <Button variant="ghost" className="!min-h-[38px] !px-3 text-sm" onClick={() => onChange(lundiParDefaut())}>
          Revenir à cette semaine
        </Button>
        <ul className="ml-auto flex flex-wrap gap-3 text-sm" aria-label="Légende">
          {(Object.keys(STYLE_EVENEMENT) as GenreEvenement[]).map((g) => (
            <li key={g} className="flex items-center gap-1.5">
              <span className={`h-3 w-3 rounded ${STYLE_EVENEMENT[g]}`} aria-hidden /> {LIBELLE_GENRE[g]}
            </li>
          ))}
        </ul>
      </div>

      <div className="overflow-x-auto rounded-carte bg-surface p-2 shadow-carte">
        <div className="grid min-w-[780px] grid-cols-[64px_repeat(5,minmax(120px,1fr))] text-[13px]" role="table" aria-label="Agenda de la semaine">
          <div role="row" className="contents">
            <div role="columnheader" className="border-b-2 border-encre" />
            {jours.map((j) => (
              <div
                key={j.toISOString()}
                role="columnheader"
                className={`border-b-2 border-encre px-2 py-2.5 text-center font-bold first-letter:uppercase ${isToday(j) ? 'text-lien' : ''}`}
              >
                {format(j, 'EEE d MMM', { locale: fr })}
                {isToday(j) && <span className="block text-[11px] font-bold uppercase tracking-[0.08em]">Aujourd’hui</span>}
              </div>
            ))}
          </div>
          {HEURES.map((h) => (
            <div key={h} role="row" className="contents">
              <div role="rowheader" className="h-14 border-b border-ligne px-2 pt-1 text-right text-muted">
                {h} h
              </div>
              {jours.map((j) => {
                const ici = evenements.filter((e) => {
                  const d = parseISO(e.date);
                  return isSameDay(d, j) && getHours(d) === h;
                });
                return (
                  <div key={j.toISOString()} role="cell" className="relative h-14 border-b border-l border-ligne">
                    {ici.slice(0, 1).map((e) => (
                      <Link
                        key={e.id}
                        to={`/etablissement/dossiers/${e.dossierId}${e.genre === 'rdv' ? '/rdv' : ''}`}
                        title={`${LIBELLE_GENRE[e.genre]} : ${e.titre} (${e.eleve})`}
                        className={`absolute inset-[3px] overflow-hidden rounded-[10px] px-2 py-1 leading-tight text-encre hover:brightness-95 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-sky-dark ${STYLE_EVENEMENT[e.genre]}`}
                      >
                        <b className="block truncate">{e.eleve}</b>
                        <small className="block truncate">
                          {LIBELLE_GENRE[e.genre]}
                          {ici.length > 1 && ` · +${ici.length - 1}`}
                        </small>
                      </Link>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      {enDehors > 0 && <p className="text-sm text-muted">{enDehors} élément(s) hors de la plage 8 h–18 h : voir la liste ci-dessous.</p>}
    </section>
  );
}
