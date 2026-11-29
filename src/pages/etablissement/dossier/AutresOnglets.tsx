// Onglets Synthèse et Rendez-vous de la fiche élève — docs/frontend.md §7.3 d et g
import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Eye, Lock, Mail, Plus, Siren, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RisqueBadge, VisibiliteTag } from '../../../components/dossier/badges';
import { Badge, Button, Card, CARTE_NAVY, CARTE_PALE, CarteChiffre, EmptyState, TAG } from '../../../components/ui';
import { CHAMP_ETAB } from '../../../components/ui/Overlay';
import { utilisateurEtablissement } from '../../../data/etablissements';
import { LIBELLE_NATURE, LIBELLE_STATUT_ACTION } from '../../../domain/libelles';
import { analyserQuiz, LIBELLE_DOMAINE } from '../../../domain/reperage';
import type { DureeSignes, RendezVous } from '../../../domain/types';

const LIBELLE_DUREE: Record<DureeSignes, string> = {
  recent: 'depuis moins de 2 semaines',
  semaines: 'depuis 2 semaines à 1 mois',
  mois: 'depuis plus d’un mois',
  inconnu: 'durée inconnue',
};
import { useDemo } from '../../../store/DemoStore';
import { getFaitsDossier, getSituation } from '../../../store/selectors';
import { useDossierCourant } from './DossierLayout';

const maintenant = () => new Date().toISOString();
const MOI = `${utilisateurEtablissement.civilite} ${utilisateurEtablissement.nom}`;
const dateHeure = (iso: string) => format(parseISO(iso), "EEEE d MMMM 'à' HH'h'mm", { locale: fr });

// ---------------------------------------------------------------- Synthèse (§7.3 d)

interface EtapeChrono {
  id: string;
  date: string;
  texte: string;
  partage: boolean;
}

export function Synthese() {
  const { dossier, eleve } = useDossierCourant();
  const { state } = useDemo();
  const tousFaits = getFaitsDossier(state, dossier.id);
  const aValider = tousFaits.filter((f) => f.statut === 'a_valider').length;
  const actionsDossier = state.actions.filter((a) => a.dossierId === dossier.id);
  const actions = actionsDossier.filter((a) => a.statut === 'a_faire' || a.statut === 'en_cours');
  const rdvs = state.rendezVous.filter((r) => r.dossierId === dossier.id && !r.annule);
  const prochainRdv = rdvs.filter((r) => r.date >= maintenant()).sort((a, b) => a.date.localeCompare(b.date))[0];
  const situation = getSituation(state, dossier.situationId);
  const notes = state.notes.filter((n) => n.dossierId === dossier.id).sort((a, b) => b.date.localeCompare(a.date));
  const quiz = state.quizReponses
    .filter((q) => q.eleveId === eleve.id)
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((q) => ({ q, analyse: analyserQuiz(q.reponses, q.contexte) }));

  // Chronologie : faits, rendez-vous et actions engagées, du plus ancien au plus récent
  const chrono: EtapeChrono[] = [
    ...tousFaits.map((f) => ({
      id: f.id,
      date: f.date,
      texte: `${LIBELLE_NATURE[f.nature]} : ${f.lieu.toLowerCase()}${f.statut === 'a_valider' ? ' (signalé par la famille, à valider)' : ''}`,
      partage: f.visibilite === 'partage',
    })),
    ...rdvs.map((r) => ({ id: r.id, date: r.date, texte: `Rendez-vous avec ${r.participants.filter((p) => p !== MOI).join(', ')}`, partage: r.partageFamille })),
    ...actionsDossier.filter((a) => a.statut !== 'suggeree').map((a) => ({ id: a.id, date: a.echeance, texte: a.libelle, partage: a.partageFamille })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  const partages = {
    faits: tousFaits.filter((f) => f.visibilite === 'partage' && f.statut === 'valide').length,
    actions: actionsDossier.filter((a) => a.partageFamille && a.statut !== 'suggeree').length,
    rdvs: rdvs.filter((r) => r.partageFamille).length,
  };

  // Les tuiles mènent à l'onglet correspondant (même principe que le tableau de bord)
  const kpis: { libelle: string; valeur: string | number; detail?: string; to?: string }[] = [
    { libelle: 'Ouvert le', valeur: situation ? format(parseISO(situation.dateOuverture), 'd MMM', { locale: fr }) : '-', detail: situation?.titre },
    { libelle: 'Faits consignés', valeur: tousFaits.length, detail: aValider ? `dont ${aValider} à valider` : 'tous validés', to: 'journal' },
    {
      libelle: 'Prochain rendez-vous',
      valeur: prochainRdv ? format(parseISO(prochainRdv.date), 'd MMM', { locale: fr }) : '-',
      detail: prochainRdv ? format(parseISO(prochainRdv.date), "EEEE 'à' HH'h'mm", { locale: fr }) : 'À planifier',
      to: 'rdv',
    },
    { libelle: 'Actions en cours', valeur: actions.length, detail: `${actionsDossier.filter((a) => a.statut === 'faite').length} terminée(s)`, to: 'actions' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <CarteChiffre key={k.libelle} libelle={k.libelle} valeur={k.valeur} detail={k.detail} rang={i} to={k.to} />
        ))}
      </div>

      {dossier.niveauRisque !== 'faible' && (
        <Card className="border-alerte/30 bg-alerte-light">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">Alerte en cours</p>
            <RisqueBadge niveau={dossier.niveauRisque} />
          </div>
          <ul className="mt-2 list-inside list-disc text-sm">
            {dossier.raisonsRisque.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <Link to="actions" className="mt-3 inline-block font-medium text-primary underline">
            Voir les actions recommandées
          </Link>
        </Card>
      )}

      <div className="grid gap-5 lg:grid-cols-2">
        {/* Chronologie (carte pâle) */}
        <section className={CARTE_PALE} aria-labelledby="chrono">
          <h2 id="chrono" className="mb-4 font-titre text-xl font-bold md:text-2xl">
            Chronologie
          </h2>
          {chrono.length === 0 ? (
            <p className="text-sm text-muted">Rien n’a encore été consigné pour {eleve.prenom}.</p>
          ) : (
            <ol>
              {chrono.map((c, i) => {
                const futur = c.date > maintenant();
                const dernier = i === chrono.length - 1;
                return (
                  <li key={c.id} className={`relative ml-[7px] border-l-2 pl-6 ${dernier ? 'border-transparent' : 'border-encre pb-4'}`}>
                    <span
                      className={`absolute -left-[8px] top-[3px] h-3.5 w-3.5 rounded-full ${futur ? 'border-2 border-encre bg-white' : 'bg-encre'}`}
                      aria-hidden
                    />
                    <p>
                      <span className="font-bold">{format(parseISO(c.date), 'dd/MM/yyyy')}</span>
                      {futur && <span className="text-sm font-bold text-lien"> · à venir</span>} · {c.texte}
                    </p>
                    <p className="flex items-center gap-1 text-sm text-muted">
                      {c.partage ? <Eye size={13} aria-hidden /> : <Lock size={13} aria-hidden />}
                      {c.partage ? 'Partagé avec la famille' : 'Interne'}
                    </p>
                  </li>
                );
              })}
            </ol>
          )}
          <Link to="journal" className="mt-4 inline-block font-bold text-lien underline">
            Ouvrir le journal complet
          </Link>
        </section>

        {/* Actions en cours */}
        <Card>
          <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Actions en cours</h2>
          {actions.length === 0 ? (
            <p className="text-sm text-muted">Aucune action engagée pour l’instant.</p>
          ) : (
            <ul className="divide-y divide-ligne">
              {actions.map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0">
                  <span>
                    <span className="block font-bold">{a.libelle}</span>
                    <span className="text-sm text-muted">
                      {a.responsable} · échéance {format(parseISO(a.echeance), 'dd/MM/yyyy')}
                    </span>
                  </span>
                  <Badge className={a.statut === 'en_cours' ? TAG.navy : TAG.contour}>{LIBELLE_STATUT_ACTION[a.statut]}</Badge>
                </li>
              ))}
            </ul>
          )}
          <Link to="actions" className="mt-4 inline-block font-bold text-lien underline">
            {actions.length ? 'Gérer le plan d’action' : 'Voir les actions recommandées'}
          </Link>
        </Card>

        {/* Questionnaires de repérage (famille et équipe) — §7.5 */}
        <Card>
          <h2 className="font-titre text-xl font-bold md:text-2xl">Questionnaires de repérage</h2>
          <p className="mb-3 text-sm text-muted">Le dernier de la famille et le dernier de l’équipe comptent dans le niveau (60 jours).</p>
          {quiz.length === 0 ? (
            <p className="text-sm text-muted">Aucun questionnaire rempli pour {eleve.prenom}.</p>
          ) : (
            <ul className="divide-y divide-ligne">
              {quiz.map(({ q, analyse }) => {
                const marques = analyse.domaines.filter((d) => d.intensite === 'marque' || d.intensite === 'fort');
                return (
                  <li key={q.id} className="py-2.5 first:pt-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold">
                        {format(parseISO(q.date), 'dd/MM/yyyy')} · {q.repondant === 'parent' ? 'Famille' : 'Équipe'}
                      </span>
                      <span className="flex flex-wrap gap-1.5">
                        {analyse.alertes.length > 0 && (
                          <Badge className={TAG.alerte}>
                            <Siren size={12} aria-hidden /> Signal d’alerte
                          </Badge>
                        )}
                        <RisqueBadge niveau={q.niveau} />
                      </span>
                    </div>
                    <p className="text-sm text-muted">
                      {marques.length > 0 ? `Signes marqués : ${marques.map((d) => LIBELLE_DOMAINE[d.domaine].toLowerCase()).join(', ')}` : 'Pas de domaine marqué'}
                      {' · '}
                      {LIBELLE_DUREE[q.contexte.duree]}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
          <Link to={`/etablissement/questionnaire?eleve=${eleve.id}`} className="mt-4 inline-block font-bold text-lien underline">
            Remplir un questionnaire
          </Link>
        </Card>

        {/* Notes internes */}
        <Card>
          <h2 className="flex items-center gap-2 font-titre text-xl font-bold md:text-2xl">
            <Lock size={18} aria-hidden /> Notes internes
          </h2>
          <p className="mb-3 text-sm text-muted">Jamais visibles par la famille.</p>
          {notes.length === 0 ? (
            <p className="text-sm text-muted">Aucune note pour l’instant.</p>
          ) : (
            <ul className="space-y-2">
              {notes.slice(0, 2).map((n) => (
                <li key={n.id} className="rounded-xl bg-fond px-4 py-3">
                  <p>{n.texte}</p>
                  <p className="mt-1 text-sm text-muted">
                    {n.auteur} · {format(parseISO(n.date), 'dd/MM/yyyy')}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <Link to="journal?note=1" className="mt-4 inline-block font-bold text-lien underline">
            Ajouter une note
          </Link>
        </Card>

        {/* Ce que voit la famille (carte navy) */}
        <section className={`flex flex-col gap-3 ${CARTE_NAVY}`} aria-labelledby="partage">
          <p className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-sky">Partage avec la famille</p>
          <h2 id="partage" className="font-titre text-xl font-bold md:text-2xl">
            Ce que voit la famille
          </h2>
          <p className="text-[#C9D3EC]">
            La famille voit uniquement les éléments marqués « Partagé ». Les notes internes, les faits internes et le niveau chiffré ne sont jamais
            affichés.
          </p>
          <ul className="grid grid-cols-3 gap-2 text-center">
            {[
              [partages.faits, 'faits'],
              [partages.actions, 'actions'],
              [partages.rdvs, 'rendez-vous'],
            ].map(([n, l]) => (
              <li key={l} className="rounded-xl bg-white/10 px-2 py-3">
                <b className="block font-titre text-3xl">{n}</b>
                <span className="text-sm text-[#C9D3EC]">{l}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Rendez-vous (§7.3 g)

export function RendezVousOnglet() {
  const { dossier, eleve } = useDossierCourant();
  const { state } = useDemo();
  const rdvs = state.rendezVous.filter((r) => r.dossierId === dossier.id && !r.annule).sort((a, b) => a.date.localeCompare(b.date));
  const aVenir = rdvs.filter((r) => r.date >= maintenant());
  const passes = rdvs.filter((r) => r.date < maintenant()).reverse();
  const controles = state.rappels.filter((r) => r.dossierId === dossier.id && r.type === 'controle_rechute' && !r.fait);

  return (
    <div className="space-y-8">
      <section>
        <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Rendez-vous à venir</h2>
        {aVenir.length === 0 ? (
          <EmptyState message={`Aucun rendez-vous prévu pour ${eleve.prenom}.`} />
        ) : (
          <div className="space-y-4">
            {aVenir.map((r, i) => (
              <Card key={r.id}>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-bold first-letter:uppercase">{dateHeure(r.date)}</p>
                  <VisibiliteTag visibilite={r.partageFamille ? 'partage' : 'interne'} />
                </div>
                <p className="text-sm text-muted">Avec {r.participants.join(', ')}</p>
                {i === 0 && <Preparation rdv={r} />}
              </Card>
            ))}
          </div>
        )}
      </section>

      {controles.length > 0 && (
        <section>
          <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Points de contrôle</h2>
          <Card className="py-3">
            <ul className="divide-y divide-ligne text-sm">
              {controles.map((c) => (
                <li key={c.id} className="flex justify-between gap-2 py-2">
                  <span>{c.titre}</span>
                  <span className="text-muted">{format(parseISO(c.date), 'dd/MM/yyyy')}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )}

      <section>
        <h2 className="mb-3 font-titre text-xl font-bold md:text-2xl">Rendez-vous passés</h2>
        {passes.length === 0 ? (
          <EmptyState message="Aucun rendez-vous passé." />
        ) : (
          <div className="space-y-3">
            {passes.map((r) => (
              <Card key={r.id} className="py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium first-letter:uppercase">{dateHeure(r.date)}</p>
                  <VisibiliteTag visibilite={r.partageFamille ? 'partage' : 'interne'} />
                </div>
                <p className="text-sm text-muted">Avec {r.participants.join(', ')}</p>
                {r.compteRendu && (
                  <p className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-sm">
                    <span className="font-medium">Compte rendu : </span>
                    {r.compteRendu}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/** Préparation du prochain rendez-vous : résumé du dossier, points à aborder, invitation. */
function Preparation({ rdv }: { rdv: RendezVous }) {
  const { dossier, notifier } = useDossierCourant();
  const { state } = useDemo();
  const [points, setPoints] = useState(rdv.pointsAAborder);
  const [nouveau, setNouveau] = useState('');
  const [invite, setInvite] = useState(false);

  const nbFaits = getFaitsDossier(state, dossier.id).filter((f) => f.statut === 'valide').length;
  const actions = state.actions.filter((a) => a.dossierId === dossier.id && a.statut !== 'suggeree');
  const invites = rdv.participants.filter((p) => p !== MOI);

  return (
    <div className="mt-4 space-y-4 border-t border-slate-200 pt-4">
      <h3 className="font-bold">Préparation</h3>
      <div className="grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-muted">Niveau</p>
          <RisqueBadge niveau={dossier.niveauRisque} />
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-muted">Faits au journal</p>
          <p className="font-bold">{nbFaits}</p>
        </div>
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-muted">Actions du plan</p>
          <p className="font-bold">{actions.length}</p>
        </div>
      </div>

      <div>
        <p className="font-medium">Points à aborder</p>
        <ul className="mt-2 space-y-1">
          {points.map((p) => (
            <li key={p} className="flex items-center justify-between gap-2 rounded-lg px-2 py-1 hover:bg-slate-50">
              <span>• {p}</span>
              <button onClick={() => setPoints(points.filter((x) => x !== p))} aria-label={`Retirer « ${p} »`} className="rounded p-1 text-slate-400 hover:text-slate-700">
                <X size={16} aria-hidden />
              </button>
            </li>
          ))}
        </ul>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (nouveau.trim() && !points.includes(nouveau.trim())) setPoints([...points, nouveau.trim()]);
            setNouveau('');
          }}
          className="mt-2 flex gap-2"
        >
          <label className="min-w-0 flex-1">
            <span className="sr-only">Nouveau point à aborder</span>
            <input value={nouveau} onChange={(e) => setNouveau(e.target.value)} placeholder="Ajouter un point…" className={`${CHAMP_ETAB} mt-0`} />
          </label>
          <Button type="submit" variant="outline" disabled={!nouveau.trim()} aria-label="Ajouter le point">
            <Plus size={18} aria-hidden />
          </Button>
        </form>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          disabled={invite}
          onClick={() => {
            setInvite(true);
            notifier(`Invitation envoyée à ${invites.join(', ')}.`);
          }}
        >
          <Mail size={18} aria-hidden /> {invite ? 'Invitation envoyée' : 'Envoyer l’invitation'}
        </Button>
        {invite && <span className="text-sm text-muted">Envoyée par e-mail à {invites.join(', ')}.</span>}
      </div>
    </div>
  );
}
