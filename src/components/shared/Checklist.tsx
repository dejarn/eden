// Checklist des signaux (partagée entre portails) — docs/frontend.md §7.6
import { useState } from 'react';
import { CATEGORIES_CHECKLIST, checklist } from '../../data/checklist';
import type { SignalChecklist } from '../../domain/types';
import { AConstruire, Card } from '../ui';

export function Checklist() {
  const [cote, setCote] = useState<SignalChecklist['cote']>('cible');
  const signaux = checklist.filter((s) => s.cote === cote);
  const categories = Object.keys(CATEGORIES_CHECKLIST) as SignalChecklist['categorie'][];

  return (
    <div className="space-y-4">
      <div className="flex gap-2" role="tablist">
        {(['cible', 'auteur'] as const).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cote === c}
            onClick={() => setCote(c)}
            className={`rounded-xl px-4 py-2 text-sm font-medium ${cote === c ? 'bg-slate-800 text-white' : 'bg-white text-slate-600'}`}
          >
            {c === 'cible' ? 'Signes qu’un enfant peut être harcelé' : 'Signes qu’un enfant peut harceler'}
          </button>
        ))}
      </div>

      {categories.map((cat) => {
        const items = signaux.filter((s) => s.categorie === cat);
        if (items.length === 0) return null;
        return (
          <Card key={cat}>
            <h2 className="mb-2 font-semibold">{CATEGORIES_CHECKLIST[cat]}</h2>
            <ul className="space-y-2">
              {items.map((s) => (
                <li key={s.id}>
                  <label className="flex items-start gap-2">
                    <input type="checkbox" className="mt-1" /> {s.libelle}
                  </label>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}

      <AConstruire reference="§7.6" items={['Accordéons par catégorie', 'CTA « Faites le quiz » / « Contactez l’établissement » selon le nombre de signaux cochés']} />
    </div>
  );
}
