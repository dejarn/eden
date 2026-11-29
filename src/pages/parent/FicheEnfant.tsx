// Fiche d'un enfant (vue partielle) ⭐ vue de démo — docs/frontend.md §7.4 c
// Règle : jamais de notes internes, de faits internes, de score ni d'autres élèves.
// Écran sensible : charte Paulo sobre, sans formes décoratives ni animation (design.md §1).
import { format, parseISO } from 'date-fns';
import { CalendarDays, CheckCircle2, Clock, HeartHandshake, Lightbulb, ListChecks, MessageSquarePlus, MessagesSquare, Search, Sparkles } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BadgeTarif, CarteRdv, ICONE_PARTENAIRE, TitreSection } from '../../components/parent';
import { Badge, Card, Encart, EmptyState, PageHeader, Pastille, classesBouton } from '../../components/ui';
import { getModuleConfiance } from '../../data/confiance';
import { parentConnecteId, utilisateurEtablissement } from '../../data/etablissements';
import { LIBELLE_TYPE_PARTENAIRE, getPartenaire } from '../../data/partenaires';
import { libelleParent } from '../../domain/risque';
import type { ActionPlan } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import {
  getActionsVisiblesParent,
  getDossierEnfant,
  getEleve,
  getEnfantsParent,
  getFaitsVisiblesParent,
  getProgressionsConfianceParent,
  getRdvParent,
  getRecommandationsParent,
} from '../../store/selectors';

const STATUT_ACTION: Record<Exclude<ActionPlan['statut'], 'suggeree'>, { libelle: string; style: string; icone: typeof Clock }> = {
  a_faire: { libelle: 'Prévue', style: 'bg-fond text-encre', icone: Clock },
  en_cours: { libelle: 'En cours', style: 'bg-bleu-light text-bleu', icone: Clock },
  faite: { libelle: 'Réalisée', style: 'bg-ok-light text-ok', icone: CheckCircle2 },
};

export default function FicheEnfant() {
  const { id = '' } = useParams();
  const { state } = useDemo();
  const eleve = getEleve(state, id);

  // Le parent ne voit que ses propres enfants
  if (!eleve || !getEnfantsParent(state, parentConnecteId).some((e) => e.id === id)) {
    return <EmptyState message="Enfant introuvable." />;
  }

  const dossier = getDossierEnfant(state, id);
  const etab = state.etablissements.find((x) => x.id === eleve.etablissementId);
  const maintenant = new Date().toISOString();
  const rdvs = getRdvParent(state, parentConnecteId).filter((r) => r.eleveId === id && !r.annule);
  const aVenir = rdvs.filter((r) => r.date >= maintenant);
  const passes = rdvs.filter((r) => r.date < maintenant).reverse();

  // Une seule action principale : la prise de rendez-vous recommandée si elle existe, sinon le signalement
  const rdvRecommande =
    !!dossier &&
    getRecommandationsParent(state, parentConnecteId).some((r) => r.dossierId === dossier.id && getPartenaire(r.partenaireId)?.rdvEnLigne);
  const boutonSignaler = (
    <Link to={`/parent/enfants/${id}/signaler`} className={classesBouton('paulo', rdvRecommande ? 'secondary' : 'primary')}>
      <MessageSquarePlus size={20} aria-hidden /> Signaler un nouveau fait
    </Link>
  );

  return (
    <div className="space-y-10">
      <PageHeader surtitre="Suivi de votre enfant" mascotte="protection" titre={eleve.prenom} sousTitre={`${eleve.classe}${etab ? ` · ${etab.nom}` : ''}`} actions={boutonSignaler} />

      {dossier ? (
        <SuiviEnCours dossierId={dossier.id} />
      ) : (
        <Encart ton="positif" icone={HeartHandshake} titre={`Aucune situation signalée pour ${eleve.prenom}`}>
          <p>Si quelque chose vous inquiète, vous pouvez signaler un fait à l’établissement ou consulter les signes à observer.</p>
          <Link to="/parent/ressources/signaux" className={`mt-4 ${classesBouton('paulo', 'secondary')}`}>
            <Search size={20} aria-hidden /> Connaître les signaux
          </Link>
        </Encart>
      )}

      <ParcoursConfiance eleveId={eleve.id} prenom={eleve.prenom} />

      <section>
        <TitreSection icone={CalendarDays}>Rendez-vous</TitreSection>
        {rdvs.length === 0 ? (
          <EmptyState message={`Aucun rendez-vous pour ${eleve.prenom}.`} />
        ) : (
          <div className="space-y-6">
            {aVenir.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-muted">À venir</h3>
                {aVenir.map((r) => (
                  <CarteRdv key={r.id} rdv={r} />
                ))}
              </div>
            )}
            {passes.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-bold text-muted">Passés</h3>
                {passes.map((r) => (
                  <CarteRdv key={r.id} rdv={r} />
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

/** Bloc affiché quand l'enfant a un dossier : état, actions, faits, recommandations. */
function SuiviEnCours({ dossierId }: { dossierId: string }) {
  const { state } = useDemo();
  const dossier = state.dossiers.find((d) => d.id === dossierId)!;
  const actions = getActionsVisiblesParent(state, dossierId).filter((a) => a.statut !== 'suggeree');
  const faits = getFaitsVisiblesParent(state, dossierId);
  const recos = getRecommandationsParent(state, parentConnecteId).filter((r) => r.dossierId === dossierId);
  const referent = dossier.referentId === utilisateurEtablissement.id ? utilisateurEtablissement : undefined;

  return (
    <>
      <Card className="flex flex-wrap items-center gap-4">
        <Pastille icone={HeartHandshake} ton="vert" taille="lg" />
        <div className="min-w-0 flex-1">
          <p className="text-muted">État du suivi</p>
          <p className="font-titre text-xl font-bold text-bleu">{libelleParent(dossier.niveauRisque)}</p>
        </div>
        {referent && (
          <div className="min-w-0">
            <p className="text-muted">Votre contact dans l’établissement</p>
            <p className="font-bold">
              {referent.civilite} {referent.prenom} {referent.nom}
            </p>
            {referent.fonction && <p className="text-sm text-muted">{referent.fonction}</p>}
          </div>
        )}
      </Card>

      {recos.length > 0 && (
        <section>
          <TitreSection icone={Lightbulb}>Recommandé par l’établissement</TitreSection>
          <div className="space-y-4">
            {recos.map((r) => {
              const pro = getPartenaire(r.partenaireId);
              if (!pro) return null;
              const Icone = ICONE_PARTENAIRE[pro.type];
              return (
                <Card key={r.id} className="flex flex-wrap items-start gap-4">
                  <Pastille icone={Icone} ton="bleu" taille="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-titre text-lg font-bold text-bleu">{pro.nom}</p>
                      <BadgeTarif gratuit={pro.gratuit} />
                    </div>
                    <p className="text-muted">
                      {LIBELLE_TYPE_PARTENAIRE[pro.type]} · {pro.zone}
                    </p>
                    {r.message && (
                      <blockquote className="mt-3 rounded-2xl bg-fond/60 px-4 py-3">
                        « {r.message} »<span className="mt-1 block text-sm text-muted">{r.par}, le {format(parseISO(r.date), 'dd/MM/yyyy')}</span>
                      </blockquote>
                    )}
                  </div>
                  {pro.rdvEnLigne && (
                    <Link to={`/parent/rendez-vous/prendre/${pro.id}?enfant=${dossier.eleveId}`} className={classesBouton('paulo', 'primary')}>
                      <CalendarDays size={20} aria-hidden /> Prendre rendez-vous
                    </Link>
                  )}
                </Card>
              );
            })}
          </div>
        </section>
      )}

      <div className="grid gap-10 lg:grid-cols-2">
        <section>
          <TitreSection icone={ListChecks}>Actions mises en place</TitreSection>
          {actions.length === 0 ? (
            <EmptyState message="L’établissement n’a pas encore partagé d’action." />
          ) : (
            <Card>
              <ul className="space-y-3">
                {actions.map((a) => {
                  const s = STATUT_ACTION[a.statut as keyof typeof STATUT_ACTION];
                  return (
                    <li key={a.id} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-fond/60 px-4 py-3">
                      <span className="font-medium">{a.libelle}</span>
                      <Badge className={s.style}>
                        <s.icone size={14} aria-hidden /> {s.libelle}
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
        </section>

        <section>
          <TitreSection icone={MessagesSquare}>Faits partagés et signalements</TitreSection>
          {faits.length === 0 ? (
            <EmptyState message="Aucun fait partagé." />
          ) : (
            <Card>
              <ul className="space-y-3">
                {faits.map((f) => (
                  <li key={f.id} className="rounded-2xl bg-fond/60 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-medium">{format(parseISO(f.date), 'dd/MM/yyyy')}</span>
                      {f.source === 'famille' &&
                        (f.statut === 'valide' ? (
                          <Badge className="bg-ok-light text-ok">
                            <CheckCircle2 size={14} aria-hidden /> Pris en compte
                          </Badge>
                        ) : (
                          <Badge className="bg-bleu-light text-bleu">
                            <Clock size={14} aria-hidden /> En attente de lecture
                          </Badge>
                        ))}
                    </div>
                    <p className="mt-1">{f.description}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </section>
      </div>
    </>
  );
}

/** Raccourci vers l'onglet « Confiance » (§7.4 j) : parcours commencés de l'enfant. */
function ParcoursConfiance({ eleveId, prenom }: { eleveId: string; prenom: string }) {
  const { state } = useDemo();
  const progressions = getProgressionsConfianceParent(state, parentConnecteId, eleveId);
  return (
    <section>
      <TitreSection icone={Sparkles}>Reprendre confiance</TitreSection>
      <Card className="flex flex-wrap items-center gap-4">
        <div className="min-w-0 flex-1">
          {progressions.length === 0 ? (
            <p>Des petits parcours à faire avec {prenom} pour prendre soin de sa confiance en soi.</p>
          ) : (
            <ul className="space-y-1">
              {progressions.map((p) => {
                const m = getModuleConfiance(p.moduleId);
                if (!m) return null;
                return (
                  <li key={p.id}>
                    <span className="font-medium">{m.titre}</span>
                    <span className="text-muted"> · {p.etapesFaites.length >= m.etapes.length ? 'terminé' : `${p.etapesFaites.length} / ${m.etapes.length} étapes`}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        <Link to={`/parent/confiance?enfant=${eleveId}`} className={classesBouton('paulo', 'secondary')}>
          <Sparkles size={20} aria-hidden /> {progressions.length === 0 ? 'Découvrir les parcours' : 'Voir les parcours'}
        </Link>
      </Card>
    </section>
  );
}
