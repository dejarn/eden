// Synthèse de l'alerte + plan d'action ⭐ vue de démo — docs/frontend.md §7.3 f
import { useState } from 'react';
import { addDays, format, parseISO } from 'date-fns';
import { Check, Plus, ShieldAlert, Trash2 } from 'lucide-react';
import { RisqueBadge } from '../../../components/dossier/badges';
import { Badge, Button, Card, EmptyState } from '../../../components/ui';
import { CHAMP_ETAB, Modale } from '../../../components/ui/Overlay';
import { actionsCatalogue } from '../../../data/actions';
import { dans } from '../../../data/dates';
import { utilisateurEtablissement } from '../../../data/etablissements';
import { LIBELLE_STATUT_ACTION } from '../../../domain/libelles';
import { getRecommandations, LIBELLE_CATEGORIE, ORDRE_CATEGORIES } from '../../../domain/recommandations';
import type { ActionCatalogue, ActionPlan, Rappel } from '../../../domain/types';
import { useDemo } from '../../../store/DemoStore';
import { getDossiersSituation, getEleve, getSituation } from '../../../store/selectors';
import { useDossierCourant } from './DossierLayout';

const MOI = `${utilisateurEtablissement.civilite} ${utilisateurEtablissement.nom}`;
const RESPONSABLES = [MOI, 'Vie scolaire', 'Professeur principal', 'Infirmière scolaire', 'Direction'];

export default function Actions() {
  const { dossier, eleve, notifier } = useDossierCourant();
  const { state, dispatch } = useDemo();
  const [modaleAlerte, setModaleAlerte] = useState(false);
  const [modaleCloture, setModaleCloture] = useState(false);

  const situation = getSituation(state, dossier.situationId);
  const plan = state.actions.filter((a) => a.dossierId === dossier.id && a.statut !== 'suggeree');
  const dansLePlan = new Set(plan.map((a) => a.catalogueId));
  const recommandations = getRecommandations(dossier.role, dossier.niveauRisque, actionsCatalogue);
  const parCategorie = ORDRE_CATEGORIES.map((c) => ({ categorie: c, actions: recommandations.filter((a) => a.categorie === c) })).filter((g) => g.actions.length > 0);

  const ajouterAuPlan = (a: ActionCatalogue) => {
    dispatch({
      type: 'AJOUTER_ACTION_PLAN',
      action: { id: `ap-${Date.now()}`, dossierId: dossier.id, catalogueId: a.id, libelle: a.libelle, statut: 'a_faire', responsable: MOI, echeance: dans(7), partageFamille: false },
    });
    notifier(`« ${a.libelle} » ajoutée au plan d’action.`);
  };

  return (
    <div className="space-y-8">
      {/* Synthèse de l'alerte */}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-titre text-xl font-bold md:text-2xl">Niveau de préoccupation</h2>
          <RisqueBadge niveau={dossier.niveauRisque} />
        </div>
        <Jauge score={dossier.scoreRisque} />
        <p className="mt-2 text-sm text-muted">Score indicatif : {dossier.scoreRisque} / 100. C’est une aide à la décision, pas une décision.</p>
        {dossier.raisonsRisque.length > 0 && (
          <>
            <h3 className="mt-4 font-medium">Ce qui explique ce niveau</h3>
            <ul className="mt-1 list-inside list-disc space-y-1">
              {dossier.raisonsRisque.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setModaleAlerte(true)}>
            <ShieldAlert size={18} aria-hidden /> {dossier.alerteManuelle ? 'Modifier l’alerte manuelle' : 'Lever une alerte manuellement'}
          </Button>
        </div>
      </Card>

      {/* Actions recommandées */}
      <section>
        <h2 className="font-titre text-xl font-bold md:text-2xl">Actions recommandées</h2>
        <p className="mb-4 text-sm text-muted">
          Selon le rôle ({dossier.role === 'cible' ? 'élève ciblé' : dossier.role === 'auteur_presume' ? 'auteur présumé' : 'témoin'}) et le niveau de préoccupation, d’après le protocole pHARe.
        </p>
        <div className="space-y-6">
          {parCategorie.map(({ categorie, actions }) => (
            <div key={categorie}>
              <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-muted">{LIBELLE_CATEGORIE[categorie]}</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {actions.map((a) => (
                  <Card key={a.id} className="flex flex-col py-4">
                    <p className="font-medium">{a.libelle}</p>
                    <p className="mt-1 text-sm text-slate-600">{a.description}</p>
                    <div className="mt-auto pt-3">
                      {dansLePlan.has(a.id) ? (
                        <Badge className="bg-ok-light text-ok">
                          <Check size={14} aria-hidden /> Dans le plan d’action
                        </Badge>
                      ) : (
                        <Button variant="outline" onClick={() => ajouterAuPlan(a)}>
                          <Plus size={16} aria-hidden /> Ajouter au plan d’action
                        </Button>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Plan d'action */}
      <section>
        <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Plan d’action de {eleve.prenom}</h2>
        {plan.length === 0 ? (
          <EmptyState message="Aucune action pour l’instant. Ajoutez des actions recommandées ci-dessus." />
        ) : (
          <div className="space-y-3">
            {plan.map((a) => (
              <ActionItem key={a.id} action={a} />
            ))}
          </div>
        )}
      </section>

      {/* Clôture et anti-rechute */}
      {situation && (
        <Card className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-bold">Situation : {situation.titre}</h2>
            <p className="text-sm text-muted">
              {situation.statut === 'cloturee' ? 'Situation clôturée. Les points de contrôle sont dans l’agenda.' : 'Une fois la situation apaisée, clôturez-la et planifiez les points de contrôle anti-rechute.'}
            </p>
          </div>
          {situation.statut === 'cloturee' ? (
            <Badge className="bg-slate-100 text-slate-700">Clôturée</Badge>
          ) : (
            <Button variant="outline" onClick={() => setModaleCloture(true)}>
              Clôturer la situation
            </Button>
          )}
        </Card>
      )}

      <ModaleAlerte key={dossier.id} ouvert={modaleAlerte} onClose={() => setModaleAlerte(false)} />
      {situation && <ModaleCloture key={situation.id} ouvert={modaleCloture} onClose={() => setModaleCloture(false)} situationId={situation.id} titre={situation.titre} />}
    </div>
  );
}

// ---------------------------------------------------------------- Jauge

function Jauge({ score }: { score: number }) {
  // Zones colorées (seuils 35 et 65, docs/frontend.md §5) et repère à la position du score
  return (
    <div className="mt-4" aria-hidden>
      <div className="relative pt-3">
        <div className="flex h-3 overflow-hidden rounded-full">
          <div className="w-[35%] bg-ok/50" />
          <div className="w-[30%] bg-niveau-modere/50" />
          <div className="w-[35%] bg-alerte/50" />
        </div>
        <div className="absolute top-0 h-6 w-1 -translate-x-1/2 rounded-full bg-slate-800" style={{ left: `${Math.min(Math.max(score, 1), 99)}%` }} />
      </div>
      <div className="mt-1 flex text-xs text-muted">
        <span className="w-[35%]">Faible</span>
        <span className="w-[30%]">Modéré (dès 35)</span>
        <span className="w-[35%] text-right">Élevé (dès 65)</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Plan d'action

function ActionItem({ action }: { action: ActionPlan }) {
  const { dispatch } = useDemo();
  const { notifier } = useDossierCourant();
  const modifier = (modifs: Partial<ActionPlan>) => dispatch({ type: 'MODIFIER_ACTION_PLAN', id: action.id, modifs });
  const idBase = `action-${action.id}`;

  return (
    <Card className="py-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className={`font-medium ${action.statut === 'faite' ? 'text-muted line-through' : ''}`}>{action.libelle}</p>
        <button
          onClick={() => {
            dispatch({ type: 'RETIRER_ACTION_PLAN', id: action.id });
            notifier(`« ${action.libelle} » retirée du plan.`);
          }}
          aria-label={`Retirer « ${action.libelle} » du plan`}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-alerte focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Trash2 size={18} aria-hidden />
        </button>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="text-sm">
          <span className="font-medium text-slate-600">Statut</span>
          <select value={action.statut} onChange={(e) => modifier({ statut: e.target.value as ActionPlan['statut'] })} className={`${CHAMP_ETAB} py-1.5`}>
            {(['a_faire', 'en_cours', 'faite'] as const).map((s) => (
              <option key={s} value={s}>
                {LIBELLE_STATUT_ACTION[s]}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="font-medium text-slate-600">Responsable</span>
          <select value={action.responsable} onChange={(e) => modifier({ responsable: e.target.value })} className={`${CHAMP_ETAB} py-1.5`}>
            {[...new Set([action.responsable, ...RESPONSABLES])].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">
          <span className="font-medium text-slate-600">Échéance</span>
          <input
            type="date"
            value={format(parseISO(action.echeance), 'yyyy-MM-dd')}
            onChange={(e) => e.target.value && modifier({ echeance: new Date(`${e.target.value}T10:00`).toISOString() })}
            className={`${CHAMP_ETAB} py-1.5`}
          />
        </label>
        <div className="text-sm">
          <span id={`${idBase}-partage`} className="font-medium text-slate-600">
            Partager avec la famille
          </span>
          <button
            role="switch"
            aria-checked={action.partageFamille}
            aria-labelledby={`${idBase}-partage`}
            onClick={() => modifier({ partageFamille: !action.partageFamille })}
            className="mt-1 flex items-center gap-2 rounded-full py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className={`relative h-6 w-11 rounded-full transition ${action.partageFamille ? 'bg-primary' : 'bg-slate-300'}`}>
              <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${action.partageFamille ? 'left-[1.375rem]' : 'left-0.5'}`} />
            </span>
            <span>{action.partageFamille ? 'Oui' : 'Non'}</span>
          </button>
        </div>
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------- Modales

function ModaleAlerte({ ouvert, onClose }: { ouvert: boolean; onClose: () => void }) {
  const { dossier, notifier } = useDossierCourant();
  const { dispatch } = useDemo();
  const [motif, setMotif] = useState(dossier.alerteManuelle?.motif ?? '');

  const enregistrer = () => {
    dispatch({ type: 'DEFINIR_ALERTE_MANUELLE', dossierId: dossier.id, alerte: { par: MOI, date: new Date().toISOString(), motif: motif.trim() } });
    notifier('Alerte manuelle enregistrée.');
    onClose();
  };
  const retirer = () => {
    dispatch({ type: 'DEFINIR_ALERTE_MANUELLE', dossierId: dossier.id, alerte: undefined });
    setMotif('');
    notifier('Alerte manuelle retirée.');
    onClose();
  };

  return (
    <Modale ouvert={ouvert} titre={dossier.alerteManuelle ? 'Modifier l’alerte manuelle' : 'Lever une alerte manuellement'} onClose={onClose}>
      <p className="text-sm text-muted">Le niveau passe au minimum à « Élevé ». Le motif est visible par l’équipe, jamais par la famille.</p>
      <label className="mt-4 block">
        <span className="font-medium">Motif (obligatoire)</span>
        <textarea rows={3} value={motif} onChange={(e) => setMotif(e.target.value)} className={CHAMP_ETAB} placeholder="Ce qui vous inquiète et n’apparaît pas dans le journal" />
      </label>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        {dossier.alerteManuelle && (
          <Button variant="ghost" onClick={retirer}>
            Retirer l’alerte manuelle
          </Button>
        )}
        <Button disabled={!motif.trim()} onClick={enregistrer}>
          Enregistrer
        </Button>
      </div>
    </Modale>
  );
}

const CONTROLES = [15, 30, 90];

function ModaleCloture({ ouvert, onClose, situationId, titre }: { ouvert: boolean; onClose: () => void; situationId: string; titre: string }) {
  const { state, dispatch } = useDemo();
  const { notifier } = useDossierCourant();
  const [choisis, setChoisis] = useState<number[]>(CONTROLES);
  const dossiers = getDossiersSituation(state, situationId).filter((d) => d.role !== 'temoin');

  const cloturer = () => {
    const pointsDeControle: Rappel[] = dossiers.flatMap((d) =>
      choisis.map((j) => ({
        id: `r-${d.id}-j${j}-${Date.now()}`,
        dossierId: d.id,
        date: addDays(new Date(), j).toISOString(),
        titre: `Contrôle anti-rechute J+${j} (${getEleve(state, d.eleveId)?.prenom})`,
        type: 'controle_rechute' as const,
        fait: false,
        visibleFamille: false,
      })),
    );
    dispatch({ type: 'CLOTURER_SITUATION', situationId, pointsDeControle });
    notifier(`Situation clôturée. ${pointsDeControle.length} points de contrôle ajoutés à l’agenda.`);
    onClose();
  };

  return (
    <Modale ouvert={ouvert} titre="Clôturer la situation" onClose={onClose}>
      <p>
        Clôturer « {titre} » ? Planifiez des points de contrôle pour vérifier dans la durée que la situation ne reprend pas.
      </p>
      <fieldset className="mt-4">
        <legend className="font-medium">Points de contrôle anti-rechute</legend>
        <div className="mt-2 flex flex-wrap gap-4">
          {CONTROLES.map((j) => (
            <label key={j} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={choisis.includes(j)}
                onChange={(e) => setChoisis(e.target.checked ? [...choisis, j].sort((a, b) => a - b) : choisis.filter((x) => x !== j))}
                className="accent-primary"
              />
              J+{j} ({format(addDays(new Date(), j), 'dd/MM')})
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">
          Pour chaque élève concerné : {dossiers.map((d) => getEleve(state, d.eleveId)?.prenom).join(', ')}.
        </p>
      </fieldset>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>
          Annuler
        </Button>
        <Button onClick={cloturer}>Clôturer la situation</Button>
      </div>
    </Modale>
  );
}
