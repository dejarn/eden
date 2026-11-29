// Fiche de lecture des signaux (partagée entre portails) — docs/frontend.md §7.6
// Volontairement sans cases à cocher : l'évaluation se fait dans le questionnaire (Quiz).
import { BookOpen, HeartPulse, Siren, Smartphone, Smile, Users, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { CATEGORIES_CHECKLIST, REPERES_LECTURE, checklist } from '../../data/checklist';
import type { SignalChecklist } from '../../domain/types';
import { Badge, CHIP, CHIP_ACTIF, CHIP_INACTIF, Card, Pastille, TAG, useCharte, type Charte } from '../ui';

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

// Conduite à tenir face à un signe d'urgence, selon le lecteur
const CONSIGNE_URGENCE: Record<Charte, string> = {
  paulo:
    'Parlez-en tout de suite avec votre enfant et prévenez l’établissement. S’il parle de se faire du mal : 3114, gratuit, 24 h/24. En cas de danger immédiat : 15 ou 17.',
  etablissement:
    'Informez le jour même le chef d’établissement et l’infirmière ou le psychologue, puis la famille. Ligne de prévention du suicide : 3114. Danger immédiat : 15 ou 17.',
};

export function Checklist() {
  const charte = useCharte();
  const style = STYLE[charte];
  const [cote, setCote] = useState<SignalChecklist['cote']>('cible');
  const signaux = checklist.filter((s) => s.cote === cote);
  const urgents = signaux.filter((s) => s.urgent);
  const categories = Object.keys(CATEGORIES_CHECKLIST) as SignalChecklist['categorie'][];

  return (
    <div className="space-y-4">
      {/* Comment lire ces signes : durée, cumul, changement */}
      <Card>
        <h2 className={style.titre}>Comment lire ces signes</h2>
        <p className="text-sm text-muted">Un signe isolé ne prouve rien. Trois repères aident à faire la part des choses.</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {REPERES_LECTURE.map((r) => (
            <li key={r.titre} className="rounded-xl bg-fond px-4 py-3">
              <p className="font-bold text-encre">{r.titre}</p>
              <p className="text-sm text-muted">{r.texte}</p>
            </li>
          ))}
        </ul>
      </Card>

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

      <div className="space-y-4" role="tabpanel">
        {urgents.length > 0 && (
          <Card className="border-alerte/30 bg-alerte-light">
            <p className="flex items-center gap-2 font-titre text-lg font-bold">
              <Siren size={20} aria-hidden /> Les signes qui demandent d’agir sans attendre
            </p>
            <ul className="mt-2 list-inside list-disc font-medium">
              {urgents.map((s) => (
                <li key={s.id}>{s.libelle}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm">{CONSIGNE_URGENCE[charte]}</p>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2">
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
                        <p className="font-medium text-encre">
                          {s.libelle}
                          {s.urgent && (
                            <Badge className={`ml-2 align-middle ${TAG.alerte}`}>
                              <Siren size={12} aria-hidden /> Urgent
                            </Badge>
                          )}
                        </p>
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
    </div>
  );
}
