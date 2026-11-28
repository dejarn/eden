// Checklist des signaux (partagée entre portails) — docs/frontend.md §7.6
import { useState } from 'react';
import { CATEGORIES_CHECKLIST, checklist } from '../../data/checklist';
import type { SignalChecklist } from '../../domain/types';
import { AConstruire, Card, useCharte, type Charte } from '../ui';

const STYLE: Record<Charte, { onglet: string; actif: string; inactif: string; titre: string; case: string }> = {
  paulo: {
    onglet: 'min-h-11 rounded-full px-5 py-2 font-medium transition duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-bleu focus-visible:ring-offset-2 focus-visible:ring-offset-fond',
    actif: 'bg-bleu text-white',
    inactif: 'bg-surface text-bleu hover:bg-bleu-light',
    titre: 'mb-3 font-titre text-lg font-semibold text-bleu',
    case: 'mt-1 h-4 w-4 accent-bleu',
  },
  etablissement: {
    onglet: 'rounded-xl px-4 py-2 text-sm font-medium',
    actif: 'bg-slate-800 text-white',
    inactif: 'bg-white text-slate-600',
    titre: 'mb-2 font-semibold',
    case: 'mt-1',
  },
};

// Familles : langage courant. Établissement : vocabulaire du projet (élève ciblé, auteur présumé).
const LIBELLE_ONGLET: Record<Charte, Record<SignalChecklist['cote'], string>> = {
  paulo: { cible: 'Signes qu’un enfant peut être harcelé', auteur: 'Signes qu’un enfant peut harceler' },
  etablissement: { cible: 'Signes chez un élève ciblé', auteur: 'Signes chez un auteur présumé' },
};

export function Checklist() {
  const charte = useCharte();
  const style = STYLE[charte];
  const [cote, setCote] = useState<SignalChecklist['cote']>('cible');
  const signaux = checklist.filter((s) => s.cote === cote);
  const categories = Object.keys(CATEGORIES_CHECKLIST) as SignalChecklist['categorie'][];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist">
        {(['cible', 'auteur'] as const).map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={cote === c}
            onClick={() => setCote(c)}
            className={`${style.onglet} ${cote === c ? style.actif : style.inactif}`}
          >
            {LIBELLE_ONGLET[charte][c]}
          </button>
        ))}
      </div>

      {categories.map((cat) => {
        const items = signaux.filter((s) => s.categorie === cat);
        if (items.length === 0) return null;
        return (
          <Card key={cat}>
            <h2 className={style.titre}>{CATEGORIES_CHECKLIST[cat]}</h2>
            <ul className="space-y-2">
              {items.map((s) => (
                <li key={s.id}>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" className={style.case} /> {s.libelle}
                  </label>
                </li>
              ))}
            </ul>
          </Card>
        );
      })}

      <AConstruire reference="§7.6" items={['Accordéons par catégorie', 'CTA « Faites le point » / « Contactez l’établissement » selon le nombre de signaux cochés']} />
    </div>
  );
}
