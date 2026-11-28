// Annuaire des partenaires (partagé entre portails) — docs/frontend.md §7.7
// Côté parents : seulement les numéros et associations (Contacts utiles, §7.4 i).
import { Mail, Phone } from 'lucide-react';
import { LIBELLE_TYPE_PARTENAIRE, partenaires } from '../../data/partenaires';
import type { Partenaire } from '../../domain/types';
import { AConstruire, Badge, Card, useCharte, type Charte } from '../ui';

const STYLE: Record<Charte, { national: string; titre: string; gratuit: string; payant: string; bouton: string }> = {
  paulo: {
    national: 'ring-2 ring-bleu/30',
    titre: 'font-titre text-lg font-semibold text-bleu',
    gratuit: 'bg-vert-light text-encre',
    payant: 'bg-fond text-muted',
    bouton:
      'inline-flex min-h-11 items-center gap-2 rounded-full bg-bleu-light px-4 font-semibold text-bleu hover:bg-bleu hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-2',
  },
  etablissement: {
    national: 'border-primary/30',
    titre: 'font-semibold',
    gratuit: 'bg-risk-low-light text-risk-low',
    payant: 'bg-slate-100 text-slate-600',
    bouton: 'inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline',
  },
};

export function Annuaire({ portail, types }: { portail: 'etablissement' | 'parent'; types?: Partenaire['type'][] }) {
  const style = STYLE[useCharte()];
  // Numéros nationaux épinglés en premier
  const tries = partenaires
    .filter((p) => !types || types.includes(p.type))
    .sort((a, b) => Number(b.type === 'national') - Number(a.type === 'national'));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tries.map((p) => (
          <Card key={p.id} className={`flex flex-col ${p.type === 'national' ? style.national : ''}`}>
            <div className="flex items-start justify-between gap-2">
              <h2 className={style.titre}>{p.nom}</h2>
              <Badge className={p.gratuit ? style.gratuit : style.payant}>{p.gratuit ? 'Gratuit' : 'Payant'}</Badge>
            </div>
            <p className="mt-1 text-sm text-muted">
              {LIBELLE_TYPE_PARTENAIRE[p.type]} · {p.zone}
            </p>
            <p className="mt-2 text-sm">{p.description}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-4">
              <a href={`tel:${p.telephone.replace(/\s/g, '')}`} className={style.bouton}>
                <Phone size={16} aria-hidden /> Appeler le {p.telephone}
              </a>
              {p.email && (
                <a href={`mailto:${p.email}`} className={style.bouton}>
                  <Mail size={16} aria-hidden /> Écrire
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
      {portail === 'etablissement' && (
        <AConstruire
          reference="§7.3 k"
          items={['Numéros d’urgence épinglés (3018, 119, 17)', 'Filtres par type + recherche par zone', 'Bouton « Orienter la famille » (crée une action et une recommandation)', 'Bouton « Prendre rendez-vous » : réservation directe d’un créneau (§7.3 k)']}
        />
      )}
    </div>
  );
}
