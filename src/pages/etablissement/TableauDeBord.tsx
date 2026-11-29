// docs/frontend.md §7.3 a : tableau de bord en registre « administratif »
// Hiérarchie des actions : un bandeau « À traiter » (une seule action principale), puis le tableau des dossiers (navigation).
import { useState } from 'react';
import { format, isSameWeek, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { CheckCircle2, ChevronRight, MessageSquareWarning } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../components/dossier/badges';
import { Badge, CARTE_NAVY, CARTE_PALE, CarteChiffre, classesBouton, Encart, FOCUS_VISIBLE, PageHeader, TAG, useCharte } from '../../components/ui';
import { Cellule, FiltresPastilles, LigneCliquable, LigneVide, Recherche, Tableau } from '../../components/ui/Tableau';
import { etablissements } from '../../data/etablissements';
import { LIBELLE_NATURE } from '../../domain/libelles';
import type { Dossier, Situation } from '../../domain/types';
import { useDemo, type DemoState } from '../../store/DemoStore';
import { getAlertes, getEleve, getFaitsAValider, getFaitsDossier, getSituation } from '../../store/selectors';

type Filtre = 'tous' | Situation['statut'];

const LIBELLE_STATUT: Record<Situation['statut'], string> = { ouverte: 'Ouverte', en_suivi: 'En suivi', cloturee: 'Clôturée' };
const STYLE_STATUT: Record<Situation['statut'], string> = { ouverte: TAG.navy, en_suivi: TAG.pale, cloturee: TAG.neutre };

const COLONNES = ['Élève', 'Classe', 'Rôle', 'Préoccupation', 'Dernier fait', 'Signalements', 'Prochain rendez-vous', 'Statut'];

/** Une ligne du tableau : le dossier et ce qu'on en affiche. */
function ligneDossier(state: DemoState, d: Dossier) {
  const maintenant = new Date().toISOString();
  const faits = getFaitsDossier(state, d.id);
  return {
    dossier: d,
    eleve: getEleve(state, d.eleveId)!,
    statut: getSituation(state, d.situationId)?.statut ?? 'ouverte',
    dernierFait: faits.find((f) => f.date <= maintenant),
    aValider: faits.filter((f) => f.statut === 'a_valider').length,
    prochainRdv: state.rendezVous.filter((r) => r.dossierId === d.id && !r.annule && r.date >= maintenant).sort((a, b) => a.date.localeCompare(b.date))[0],
  };
}

const RANG_RISQUE = { eleve: 0, modere: 1, faible: 2 } as const;

/** Bandeau « À traiter » : l'alerte prioritaire (seule action principale de la page) et les signalements des familles. */
function ATraiter({ state }: { state: DemoState }) {
  const charte = useCharte();
  const alertes = getAlertes(state);
  const aValider = getFaitsAValider(state);
  const alerte = alertes.find((d) => getSituation(state, d.situationId)?.statut !== 'cloturee');
  const eleveAlerte = alerte && getEleve(state, alerte.eleveId);

  if (!alerte && aValider.length === 0) {
    return (
      <section id="a-traiter" aria-label="À traiter" className="mb-6 scroll-mt-6">
        <Encart ton="positif" icone={CheckCircle2} titre="Rien à traiter en priorité">
          Aucune alerte ouverte ni signalement en attente.
        </Encart>
      </section>
    );
  }

  return (
    <section id="a-traiter" aria-labelledby="titre-a-traiter" className="mb-8 scroll-mt-6">
      <h2 id="titre-a-traiter" className="mb-3 font-titre text-xl font-bold md:text-2xl">
        À traiter
      </h2>
      <div className="grid gap-4 lg:grid-cols-2">
        {alerte && eleveAlerte && (
          <article className={`flex flex-col gap-3 ${CARTE_NAVY}`} aria-labelledby="alerte-prioritaire">
            <p className="text-[12.5px] font-bold uppercase tracking-[0.1em] text-sky">Alerte prioritaire</p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 id="alerte-prioritaire" className="font-titre text-xl font-bold md:text-2xl">
                {eleveAlerte.prenom} {eleveAlerte.nom} · {eleveAlerte.classe}
              </h3>
              <RisqueBadge niveau={alerte.niveauRisque} />
            </div>
            <ul className="list-inside list-disc text-sm text-[#C9D3EC]">
              {alerte.raisonsRisque.slice(0, 3).map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-1">
              <Link to={`/etablissement/dossiers/${alerte.id}/actions`} className={classesBouton(charte, 'primary')}>
                Voir les actions recommandées
              </Link>
              {alertes.length > 1 && (
                <Link to="/etablissement/alertes" className={`rounded text-sm font-bold text-sky hover:underline ${FOCUS_VISIBLE}`}>
                  Toutes les alertes ({alertes.length})
                </Link>
              )}
            </div>
          </article>
        )}

        <article className={CARTE_PALE} aria-labelledby="signalements-a-valider">
          <h3 id="signalements-a-valider" className="mb-3 flex items-center gap-2 font-titre text-lg font-bold">
            <MessageSquareWarning size={20} aria-hidden /> Signalements à valider
            <Badge className={TAG.contour}>{aValider.length}</Badge>
          </h3>
          {aValider.length === 0 ? (
            <p className="text-sm text-muted">Aucun signalement en attente.</p>
          ) : (
            <ul className="divide-y divide-ligne">
              {aValider.map((f) => {
                const eleve = getEleve(state, f.dossierId);
                return (
                  <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="font-bold">
                        {eleve?.prenom} {eleve?.nom} · {LIBELLE_NATURE[f.nature]}
                      </p>
                      <p className="text-sm text-muted">
                        Signalé par {f.auteurSaisie} le {format(parseISO(f.date), 'dd/MM/yyyy')}
                      </p>
                    </div>
                    <Link to={`/etablissement/dossiers/${f.dossierId}/journal`} className={classesBouton(charte, 'secondary')}>
                      Ouvrir le journal
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </article>
      </div>
    </section>
  );
}

export default function TableauDeBord() {
  const { state } = useDemo();
  const navigate = useNavigate();
  const [filtre, setFiltre] = useState<Filtre>('tous');
  const [recherche, setRecherche] = useState('');

  const alertes = getAlertes(state);
  const aValider = getFaitsAValider(state);

  // Signalements à valider d'abord, puis par niveau de préoccupation
  const lignes = state.dossiers
    .map((d) => ligneDossier(state, d))
    .sort((a, b) => Number(b.aValider > 0) - Number(a.aValider > 0) || RANG_RISQUE[a.dossier.niveauRisque] - RANG_RISQUE[b.dossier.niveauRisque] || b.dossier.scoreRisque - a.dossier.scoreRisque);

  const q = recherche.trim().toLowerCase();
  const visibles = lignes
    .filter((l) => filtre === 'tous' || l.statut === filtre)
    .filter((l) => !q || `${l.eleve.prenom} ${l.eleve.nom} ${l.eleve.classe}`.toLowerCase().includes(q));

  const compte = (f: Situation['statut']) => lignes.filter((l) => l.statut === f).length;
  const filtres: { id: Filtre; label: string; compte?: number }[] = [
    { id: 'tous', label: 'Tous', compte: lignes.length },
    { id: 'ouverte', label: 'Ouverts', compte: compte('ouverte') },
    { id: 'en_suivi', label: 'En suivi', compte: compte('en_suivi') },
    { id: 'cloturee', label: 'Clôturés', compte: compte('cloturee') },
  ];

  // Chaque tuile mène à la liste correspondante (frontend.md §7.3 a)
  const kpis = [
    { label: 'Situations en cours', valeur: state.situations.filter((s) => s.statut !== 'cloturee').length, detail: `${state.dossiers.length} dossiers d’élèves`, to: '/etablissement/situations' },
    { label: 'Alertes élevées', valeur: alertes.filter((d) => d.niveauRisque === 'eleve').length, detail: `${alertes.length} au total, modérées comprises`, to: '/etablissement/alertes' },
    { label: 'Faits à valider', valeur: aValider.length, detail: 'signalés par les familles', to: '#a-traiter' },
    {
      label: 'Rendez-vous',
      valeur: state.rendezVous.filter((r) => !r.annule && isSameWeek(parseISO(r.date), new Date(), { weekStartsOn: 1 })).length,
      detail: 'cette semaine',
      to: '/etablissement/agenda',
    },
  ];

  return (
    <>
      <PageHeader surtitre={etablissements[0].nom} titre="Tableau de bord" sousTitre="Ce qui demande votre attention, puis tous les dossiers d’élèves de l’établissement" />

      <div className="mb-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <CarteChiffre key={k.label} libelle={k.label} valeur={k.valeur} detail={k.detail} rang={i} to={k.to} />
        ))}
      </div>

      <ATraiter state={state} />

      <h2 id="titre-dossiers" className="mb-3 font-titre text-xl font-bold md:text-2xl">
        Dossiers en cours
      </h2>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <FiltresPastilles label="Filtrer les dossiers" options={filtres} actif={filtre} onChange={setFiltre} />
        <div className="w-full sm:ml-auto sm:w-auto">
          <Recherche valeur={recherche} onChange={setRecherche} placeholder="Rechercher un élève ou une classe" />
        </div>
      </div>

      {/* Desktop et tablette : tableau. Une seule action par ligne : ouvrir le dossier. */}
      <div className="hidden md:block">
        <Tableau label="Dossiers des élèves" colonnes={COLONNES}>
          {visibles.length === 0 ? (
            <LigneVide colonnes={COLONNES.length} message="Aucun dossier ne correspond." />
          ) : (
            visibles.map(({ dossier: d, eleve: e, statut, dernierFait, aValider: n, prochainRdv }) => (
              <LigneCliquable key={d.id} onOuvrir={() => navigate(`/etablissement/dossiers/${d.id}`)}>
                <Cellule>
                  <Link to={`/etablissement/dossiers/${d.id}`} onClick={(ev) => ev.stopPropagation()} className={`whitespace-nowrap rounded font-bold hover:text-lien hover:underline ${FOCUS_VISIBLE}`}>
                    {e.prenom} {e.nom}
                  </Link>
                </Cellule>
                <Cellule>{e.classe}</Cellule>
                <Cellule>
                  <RoleBadge role={d.role} />
                </Cellule>
                <Cellule>
                  <RisqueBadge niveau={d.niveauRisque} />
                </Cellule>
                <Cellule>
                  {dernierFait ? (
                    <>
                      {format(parseISO(dernierFait.date), 'dd/MM/yyyy')}
                      <span className="block text-sm text-muted">{LIBELLE_NATURE[dernierFait.nature]}</span>
                    </>
                  ) : (
                    <span className="text-muted">Aucun</span>
                  )}
                </Cellule>
                <Cellule>{n > 0 ? <Badge className={TAG.contour}>{n} à valider</Badge> : <span className="text-muted">-</span>}</Cellule>
                <Cellule>
                  {prochainRdv ? (
                    <span className="first-letter:uppercase">{format(parseISO(prochainRdv.date), "EEE d MMM, HH'h'mm", { locale: fr })}</span>
                  ) : (
                    <span className="text-muted">{statut === 'cloturee' ? 'Aucun' : 'À planifier'}</span>
                  )}
                </Cellule>
                <Cellule>
                  <Badge className={STYLE_STATUT[statut]}>{LIBELLE_STATUT[statut]}</Badge>
                </Cellule>
              </LigneCliquable>
            ))
          )}
        </Tableau>
      </div>

      {/* Mobile : une carte par dossier */}
      <ul className="space-y-3 md:hidden">
        {visibles.length === 0 && <li className="rounded-2xl border border-ligne bg-surface p-5 text-center text-muted">Aucun dossier ne correspond.</li>}
        {visibles.map(({ dossier: d, eleve: e, statut, aValider: n }) => (
          <li key={d.id}>
            <Link to={`/etablissement/dossiers/${d.id}`} className={`flex items-center gap-3 rounded-2xl border border-ligne bg-surface p-4 ${FOCUS_VISIBLE}`}>
              <div className="min-w-0 flex-1">
                <p className="font-bold">
                  {e.prenom} {e.nom} · {e.classe}
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <RisqueBadge niveau={d.niveauRisque} />
                  <RoleBadge role={d.role} />
                  <Badge className={STYLE_STATUT[statut]}>{LIBELLE_STATUT[statut]}</Badge>
                  {n > 0 && <Badge className={TAG.contour}>{n} à valider</Badge>}
                </div>
              </div>
              <ChevronRight size={18} aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
