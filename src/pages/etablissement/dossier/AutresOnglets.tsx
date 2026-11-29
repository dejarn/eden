// Onglets Synthèse et Rendez-vous de la fiche élève — docs/frontend.md §7.3 d et g
import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Mail, Plus, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RisqueBadge, VisibiliteTag } from '../../../components/dossier/badges';
import { Badge, Button, Card, EmptyState } from '../../../components/ui';
import { CHAMP_ETAB } from '../../../components/ui/Overlay';
import { utilisateurEtablissement } from '../../../data/etablissements';
import { LIBELLE_NATURE, LIBELLE_STATUT_ACTION } from '../../../domain/libelles';
import type { RendezVous } from '../../../domain/types';
import { useDemo } from '../../../store/DemoStore';
import { getFaitsDossier } from '../../../store/selectors';
import { useDossierCourant } from './DossierLayout';

const maintenant = () => new Date().toISOString();
const MOI = `${utilisateurEtablissement.civilite} ${utilisateurEtablissement.nom}`;
const dateHeure = (iso: string) => format(parseISO(iso), "EEEE d MMMM 'à' HH'h'mm", { locale: fr });

// ---------------------------------------------------------------- Synthèse (§7.3 d)

export function Synthese() {
  const { dossier, eleve } = useDossierCourant();
  const { state } = useDemo();
  const faits = getFaitsDossier(state, dossier.id).slice(0, 3);
  const actions = state.actions.filter((a) => a.dossierId === dossier.id && (a.statut === 'a_faire' || a.statut === 'en_cours'));
  const prochainRdv = state.rendezVous
    .filter((r) => r.dossierId === dossier.id && !r.annule && r.date >= maintenant())
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <div className="space-y-6">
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

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 font-bold">Derniers faits</h2>
          {faits.length === 0 ? (
            <p className="text-sm text-muted">Aucun fait enregistré.</p>
          ) : (
            <ul className="space-y-3">
              {faits.map((f) => (
                <li key={f.id} className="text-sm">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">{format(parseISO(f.date), 'dd/MM/yyyy')}</span>
                    <Badge className="bg-slate-100 text-slate-700">{LIBELLE_NATURE[f.nature]}</Badge>
                    {f.statut === 'a_valider' && <Badge className="border-2 border-encre bg-transparent py-0 text-encre">À valider</Badge>}
                  </p>
                  <p className="mt-0.5 text-slate-600">{f.description}</p>
                </li>
              ))}
            </ul>
          )}
          <Link to="journal" className="mt-3 inline-block text-sm font-medium text-primary underline">
            Ouvrir le journal
          </Link>
        </Card>

        <div className="space-y-6">
          <Card>
            <h2 className="mb-3 font-bold">Actions en cours</h2>
            {actions.length === 0 ? (
              <p className="text-sm text-muted">Aucune action en cours.</p>
            ) : (
              <ul className="space-y-2 text-sm">
                {actions.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center justify-between gap-2">
                    <span>{a.libelle}</span>
                    <Badge className="bg-slate-100 text-slate-700">{LIBELLE_STATUT_ACTION[a.statut]}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <h2 className="mb-2 font-bold">Prochain rendez-vous</h2>
            {prochainRdv ? (
              <p className="text-sm">
                <span className="font-medium first-letter:uppercase">{dateHeure(prochainRdv.date)}</span> · {prochainRdv.participants.join(', ')}
              </p>
            ) : (
              <p className="text-sm text-muted">Aucun rendez-vous prévu pour {eleve.prenom}.</p>
            )}
          </Card>
        </div>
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
