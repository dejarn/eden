// Fiche de lecture des signaux (partagée entre portails) — docs/frontend.md §7.6
// Volontairement sans cases à cocher : l'évaluation se fait dans le questionnaire (Quiz).
import { BookOpen, HeartPulse, Smartphone, Smile, Users, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES_CHECKLIST, checklist } from '../../data/checklist';
import type { SignalChecklist } from '../../domain/types';
import { CHIP, CHIP_ACTIF, CHIP_INACTIF, Card, Pastille, useCharte, type Charte } from '../ui';

const ICONE_CATEGORIE: Record<SignalChecklist['categorie'], LucideIcon> = {
  physique: HeartPulse,
  scolaire: BookOpen,
  emotionnel: Smile,
  social: Users,
  numerique: Smartphone,
};

const STYLE: Record<Charte, { titre: string; puce: string }> = {
  paulo: { titre: 'font-titre text-lg font-bold text-bleu', puce: 'bg-bleu' },
  etablissement: { titre: 'font-titre text-lg font-bold', puce: 'bg-primary' },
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
            className={`${CHIP} ${cote === c ? CHIP_ACTIF : CHIP_INACTIF}`}
          >
            {LIBELLE_ONGLET[charte][c]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2" role="tabpanel">
        {categories.map((cat) => {
          const items = signaux.filter((s) => s.categorie === cat);
          if (items.length === 0) return null;
          return (
            <Card key={cat}>
              <div className="mb-3 flex items-center gap-3">
                <Pastille icone={ICONE_CATEGORIE[cat]} ton="bleu" />
                <h2 className={style.titre}>{CATEGORIES_CHECKLIST[cat]}</h2>
              </div>
              <ul className="space-y-3">
                {items.map((s) => (
                  <li key={s.id} className="flex items-start gap-3">
                    <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${style.puce}`} aria-hidden />
                    <div>
                      <p className="font-medium text-encre">{s.libelle}</p>
                      {s.exemple && <p className="text-sm text-muted">{s.exemple}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
