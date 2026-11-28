// Annuaire des partenaires (partagé entre portails) — docs/frontend.md §7.7
import { Phone } from 'lucide-react';
import { partenaires } from '../../data/partenaires';
import { AConstruire, Badge, Card } from '../ui';

export function Annuaire({ portail }: { portail: 'etablissement' | 'parent' }) {
  // Numéros nationaux épinglés en premier
  const tries = [...partenaires].sort((a, b) => Number(b.type === 'national') - Number(a.type === 'national'));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tries.map((p) => (
          <Card key={p.id} className={p.type === 'national' ? 'border-primary/30' : ''}>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-semibold">{p.nom}</h2>
              <Badge className={p.gratuit ? 'bg-risk-low-light text-risk-low' : 'bg-slate-100 text-slate-600'}>
                {p.gratuit ? 'Gratuit' : 'Payant'}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted">
              {p.type} · {p.zone}
            </p>
            <p className="mt-2 text-sm">{p.description}</p>
            <a href={`tel:${p.telephone}`} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
              <Phone size={14} aria-hidden /> {p.telephone}
            </a>
          </Card>
        ))}
      </div>
      <AConstruire
        reference="§7.7"
        items={[
          'Filtres par type + recherche par zone',
          'Boutons « Appeler » / « Écrire »',
          ...(portail === 'etablissement' ? ['Bouton « Orienter la famille vers ce partenaire » (crée une action)'] : []),
        ]}
      />
    </div>
  );
}
