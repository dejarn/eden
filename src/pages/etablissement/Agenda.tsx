// Agenda : rendez-vous, points de contrôle et relances — docs/frontend.md §7.3 h
import { format, parseISO } from 'date-fns';
import { AConstruire, Card, PageHeader } from '../../components/ui';
import { useDemo } from '../../store/DemoStore';
import { getEleve } from '../../store/selectors';

export default function Agenda() {
  const { state, dispatch } = useDemo();
  const pointsDeControle = [...state.rappels].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <PageHeader titre="Agenda" sousTitre="Rendez-vous, points de contrôle et relances" />
      <Card className="mb-6">
        <h2 className="mb-2 font-semibold">Points de contrôle et relances</h2>
        <ul className="divide-y divide-slate-100">
          {pointsDeControle.map((r) => {
            const e = getEleve(state, r.dossierId);
            return (
              <li key={r.id} className="flex items-center gap-3 py-2">
                <input
                  type="checkbox"
                  checked={r.fait}
                  onChange={() => dispatch({ type: 'BASCULER_RAPPEL', id: r.id })}
                  aria-label={`Marquer « ${r.titre} » comme fait`}
                />
                <span className={r.fait ? 'text-muted line-through' : ''}>{r.titre}</span>
                <span className="ml-auto text-sm text-muted">
                  {e?.prenom} · {format(parseISO(r.date), 'dd/MM')}
                </span>
              </li>
            );
          })}
        </ul>
      </Card>
      <AConstruire
        reference="§7.3 h"
        items={[
          'Rendez-vous de tous les élèves dans le même agenda',
          'Vue semaine + vue liste groupée (En retard / Aujourd’hui / Cette semaine / Plus tard)',
          'Filtre par type',
          'Bouton « Reporter » (+7 jours) sur un point de contrôle',
        ]}
      />
    </>
  );
}
