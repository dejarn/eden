// Journal de suivi ⭐ vue de démo — docs/frontend.md §7.3 d
import { format, parseISO } from 'date-fns';
import { VisibiliteTag } from '../../../components/dossier/badges';
import { AConstruire, Badge, Button, Card } from '../../../components/ui';
import { useDemo } from '../../../store/DemoStore';
import { getFaitsDossier } from '../../../store/selectors';
import { useDossierCourant } from './DossierLayout';

export default function Journal() {
  const { dossier } = useDossierCourant();
  const { state, dispatch } = useDemo();
  const faits = getFaitsDossier(state, dossier.id);

  return (
    <div className="space-y-6">
      <ol className="space-y-3">
        {faits.map((f) => (
          <li key={f.id}>
            <Card className={f.statut === 'a_valider' ? 'border-amber-300 bg-amber-50' : ''}>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium">{format(parseISO(f.date), 'dd/MM/yyyy HH:mm')}</span>
                <span className="text-muted">· {f.lieu}</span>
                <Badge className="bg-slate-100 text-slate-700">{f.nature}</Badge>
                <Badge className="bg-slate-100 text-slate-700">Gravité {f.gravite}</Badge>
                <VisibiliteTag visibilite={f.visibilite} />
                {f.statut === 'a_valider' && <Badge className="bg-amber-200 text-amber-900">Signalé par la famille · à valider</Badge>}
              </div>
              <p className="mt-2">{f.description}</p>
              <p className="mt-1 text-sm text-muted">Saisi par {f.auteurSaisie}</p>
              {f.statut === 'a_valider' && (
                <div className="mt-3 flex gap-2">
                  <Button onClick={() => dispatch({ type: 'VALIDER_FAIT', id: f.id })}>Valider</Button>
                  <Button variant="outline">Demander des précisions</Button>
                </div>
              )}
            </Card>
          </li>
        ))}
      </ol>

      <AConstruire
        reference="§7.3 d"
        items={[
          'Timeline mêlant faits, RDV et actions (composants FaitCard + Timeline)',
          'Filtres nature / gravité / source / visibilité / période',
          'Bouton « + Ajouter un fait » → drawer formulaire → dispatch AJOUTER_FAIT',
          'Toast quand le niveau de préoccupation change',
          'Section « Notes internes » 🔒',
        ]}
      />
    </div>
  );
}
