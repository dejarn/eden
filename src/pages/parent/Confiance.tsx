// Parcours « Reprendre confiance » — docs/frontend.md §7.4 j
// La progression reste privée à la famille : rien de ce qui se fait ici n'est visible côté établissement.
import { format, parseISO } from 'date-fns';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  HeartHandshake,
  Lightbulb,
  Lock,
  type LucideIcon,
  PartyPopper,
  PenLine,
  RotateCcw,
  Shield,
  Smartphone,
  Smile,
  Sparkles,
  Star,
  Target,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ChoixEnfant, FOCUS, Onglets, TitreSection } from '../../components/parent';
import { Badge, Button, CARTE_CLIQUABLE, CHIP, CHIP_ACTIF, CHIP_INACTIF, Card, Encart, Encart3018, EmptyState, PageHeader, Pastille, TAG, classesBouton } from '../../components/ui';
import { LIBELLE_FORMAT, LIBELLE_PUBLIC, getModuleConfiance, modulesConfiance } from '../../data/confiance';
import { parentConnecteId } from '../../data/etablissements';
import type { EtapeModule, ModuleConfiance, ProgressionModule } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEnfantsParent, getProgressionsConfianceParent, getRecommandationsModulesParent } from '../../store/selectors';

const ICONE_THEME: Record<ModuleConfiance['theme'], LucideIcon> = {
  emotions: Smile,
  affirmation: Shield,
  liens: Users,
  numerique: Smartphone,
  reussites: Star,
  parent: HeartHandshake,
};

const ICONE_FORMAT: Record<EtapeModule['format'], LucideIcon> = {
  lire: BookOpen,
  exercice: PenLine,
  defi: Target,
};

const dureeTotale = (m: ModuleConfiance) => m.etapes.reduce((t, e) => t + e.dureeMin, 0);

/** Enfant choisi via `?enfant=` ; par défaut, le premier enfant avec un parcours recommandé. */
function useEnfantChoisi() {
  const { state } = useDemo();
  const [params, setParams] = useSearchParams();
  const enfants = getEnfantsParent(state, parentConnecteId);
  const recos = getRecommandationsModulesParent(state, parentConnecteId);
  const parDefaut = enfants.find((e) => recos.some((r) => getDossierEnfant(state, e.id)?.id === r.dossierId)) ?? enfants[0];
  const eleve = enfants.find((e) => e.id === params.get('enfant')) ?? parDefaut;
  const choisir = (id: string) => setParams({ enfant: id }, { replace: true });
  return { enfants, eleve, choisir };
}

function BarreProgression({ faites, total }: { faites: number; total: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={faites} aria-label="Progression">
        <div className="h-full rounded-full bg-bleu transition-all duration-300" style={{ width: `${(faites / total) * 100}%` }} />
      </div>
      <span className="shrink-0 text-sm text-muted">
        {faites} / {total} étapes
      </span>
    </div>
  );
}

function StatutModule({ module, progression }: { module: ModuleConfiance; progression?: ProgressionModule }) {
  const faites = progression?.etapesFaites.length ?? 0;
  if (faites >= module.etapes.length)
    return (
      <Badge className={TAG.ok}>
        <CheckCircle2 size={14} aria-hidden /> Terminé
      </Badge>
    );
  if (faites > 0)
    return (
      <Badge className={TAG.pale}>
        <Clock size={14} aria-hidden /> En cours
      </Badge>
    );
  return null;
}

// ---------------------------------------------------------------- Accueil de l'onglet

type FiltrePublic = 'tous' | ModuleConfiance['public'];

/** Accueil de l'onglet : choix de l'enfant, recommandation, parcours en cours, catalogue (§7.4 j). */
export function ConfianceParent() {
  const { state } = useDemo();
  const { enfants, eleve, choisir } = useEnfantChoisi();
  const [filtre, setFiltre] = useState<FiltrePublic>('tous');

  if (!eleve) return <EmptyState message="Aucun enfant rattaché à votre compte." />;

  const progressions = getProgressionsConfianceParent(state, parentConnecteId, eleve.id);
  const progressionDe = (moduleId: string) => progressions.find((p) => p.moduleId === moduleId);
  const dossier = getDossierEnfant(state, eleve.id);
  const recos = getRecommandationsModulesParent(state, parentConnecteId).filter((r) => r.dossierId === dossier?.id);
  const enCours = modulesConfiance.filter((m) => {
    const n = progressionDe(m.id)?.etapesFaites.length ?? 0;
    return n > 0 && n < m.etapes.length;
  });
  const catalogue = modulesConfiance.filter((m) => filtre === 'tous' || m.public === filtre);
  const lien = (moduleId: string) => `/parent/confiance/${moduleId}?enfant=${eleve.id}`;

  return (
    <div className="space-y-10">
      <PageHeader
        surtitre="Confiance"
        mascotte="encouragement"
        titre="Reprendre confiance"
        sousTitre="Des petits parcours de quelques minutes, à faire avec votre enfant, à son rythme."
      />

      {enfants.length > 1 && (
        <section>
          <h2 className="mb-3 font-bold text-muted">Pour quel enfant ?</h2>
          <ChoixEnfant enfants={enfants} valeur={eleve.id} onChange={choisir} />
        </section>
      )}

      {recos.map((r) => {
        const m = getModuleConfiance(r.moduleId);
        if (!m) return null;
        const faites = progressionDe(m.id)?.etapesFaites.length ?? 0;
        return (
          <section key={r.id}>
            <TitreSection icone={Lightbulb}>Suggéré par l’établissement</TitreSection>
            <Card className="flex flex-wrap items-start gap-4">
              <Pastille icone={ICONE_THEME[m.theme]} ton="orange" taille="lg" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-titre text-lg font-bold text-bleu">{m.titre}</p>
                  <StatutModule module={m} progression={progressionDe(m.id)} />
                </div>
                <p className="text-muted">
                  {LIBELLE_PUBLIC[m.public]} · {m.etapes.length} étapes · environ {dureeTotale(m)} min
                </p>
                {r.message && (
                  <blockquote className="mt-3 rounded-2xl bg-fond/60 px-4 py-3">
                    « {r.message} »<span className="mt-1 block text-sm text-muted">{r.par}, le {format(parseISO(r.date), 'dd/MM/yyyy')}</span>
                  </blockquote>
                )}
              </div>
              <Link to={lien(m.id)} className={classesBouton('paulo', 'primary')}>
                <Sparkles size={20} aria-hidden /> {faites === 0 ? 'Commencer' : faites >= m.etapes.length ? 'Revoir' : 'Continuer'}
              </Link>
            </Card>
          </section>
        );
      })}

      {enCours.length > 0 && (
        <section>
          <TitreSection icone={Clock}>En cours avec {eleve.prenom}</TitreSection>
          <div className="grid gap-4 md:grid-cols-2">
            {enCours.map((m) => {
              const p = progressionDe(m.id)!;
              return (
                <Link key={m.id} to={lien(m.id)} className={`group rounded-2xl md:rounded-carte ${FOCUS}`}>
                  <Card className={`h-full space-y-3 ${CARTE_CLIQUABLE.paulo}`}>
                    <div className="flex items-center gap-3">
                      <Pastille icone={ICONE_THEME[m.theme]} ton="bleu" />
                      <p className="min-w-0 flex-1 font-titre text-lg font-bold text-bleu">{m.titre}</p>
                    </div>
                    <BarreProgression faites={p.etapesFaites.length} total={m.etapes.length} />
                    <span className="inline-flex items-center gap-1 font-bold text-bleu">
                      Continuer <ArrowRight size={18} className="transition group-hover:translate-x-1" aria-hidden />
                    </span>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <TitreSection icone={Sparkles}>Tous les parcours</TitreSection>
        <div className="mb-5">
          <Onglets
            label="Filtrer les parcours"
            actif={filtre}
            onChange={setFiltre}
            onglets={[
              { id: 'tous', label: 'Tous' },
              { id: 'ensemble', label: LIBELLE_PUBLIC.ensemble },
              { id: 'enfant', label: LIBELLE_PUBLIC.enfant },
              { id: 'parent', label: LIBELLE_PUBLIC.parent },
            ]}
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {catalogue.map((m) => (
            <Link key={m.id} to={lien(m.id)} className={`group rounded-2xl md:rounded-carte ${FOCUS}`}>
              <Card className={`flex h-full flex-col ${CARTE_CLIQUABLE.paulo}`}>
                <div className="flex items-start justify-between gap-3">
                  <Pastille icone={ICONE_THEME[m.theme]} ton="vert" taille="lg" />
                  <StatutModule module={m} progression={progressionDe(m.id)} />
                </div>
                <h3 className="mt-4 font-titre text-lg font-bold text-bleu">{m.titre}</h3>
                <p className="mt-1 flex-1 text-muted">{m.resume}</p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Badge className={TAG.neutre}>{LIBELLE_PUBLIC[m.public]}</Badge>
                  <span className="text-sm text-muted">
                    {m.etapes.length} étapes · {dureeTotale(m)} min
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Encart icone={Lock} titre="Cet espace vous appartient">
        <p>La progression de {eleve.prenom} reste entre vous : l’établissement ne la voit pas. Avancez à votre rythme, sans obligation.</p>
      </Encart>
    </div>
  );
}

// ---------------------------------------------------------------- Lecteur de parcours

/** Un parcours, étape par étape (§7.4 j). La clé remet le lecteur à zéro quand on change de parcours ou d'enfant. */
export function ModuleConfiancePage() {
  const { moduleId = '' } = useParams();
  const { eleve } = useEnfantChoisi();
  return <LecteurModule key={`${moduleId}-${eleve?.id}`} moduleId={moduleId} />;
}

function LecteurModule({ moduleId }: { moduleId: string }) {
  const { state, dispatch } = useDemo();
  const { eleve } = useEnfantChoisi();
  const module = getModuleConfiance(moduleId);
  const progression = eleve ? getProgressionsConfianceParent(state, parentConnecteId, eleve.id).find((p) => p.moduleId === moduleId) : undefined;
  const faites = progression?.etapesFaites ?? [];
  const premiereAFaire = module?.etapes.find((e) => !faites.includes(e.id))?.id;
  const [ouverte, setOuverte] = useState<string | undefined>(premiereAFaire);

  if (!module || !eleve) return <EmptyState message="Parcours introuvable." />;

  const termine = faites.length >= module.etapes.length;
  const retour = `/parent/confiance?enfant=${eleve.id}`;

  const valider = (etape: EtapeModule) => {
    dispatch({ type: 'VALIDER_ETAPE_MODULE', eleveId: eleve.id, moduleId: module.id, etapeId: etape.id, date: new Date().toISOString() });
    const suivante = module.etapes.find((e) => e.id !== etape.id && !faites.includes(e.id));
    setOuverte(suivante?.id);
  };

  const recommencer = () => {
    dispatch({ type: 'RECOMMENCER_MODULE', eleveId: eleve.id, moduleId: module.id });
    setOuverte(module.etapes[0].id);
  };

  return (
    <div className="space-y-8">
      <Link to={retour} className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-medium text-bleu hover:bg-pale ${FOCUS}`}>
        <ArrowLeft size={18} aria-hidden /> Tous les parcours
      </Link>

      <PageHeader
        surtitre={`Reprendre confiance · avec ${eleve.prenom}`}
        mascotte={termine ? 'reussite' : 'encouragement'}
        titre={module.titre}
        sousTitre={module.resume}
      />

      <Card className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className={TAG.neutre}>{LIBELLE_PUBLIC[module.public]}</Badge>
          <span className="text-sm text-muted">Environ {dureeTotale(module)} min au total, en plusieurs fois</span>
        </div>
        <BarreProgression faites={faites.length} total={module.etapes.length} />
      </Card>

      {termine && (
        <Encart ton="positif" icone={PartyPopper} titre={`Bravo ! Parcours terminé avec ${eleve.prenom}`}>
          <p>Chaque étape compte. Vous pouvez revoir ce parcours quand vous le souhaitez, ou en découvrir un autre.</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link to={retour} className={classesBouton('paulo', 'primary')}>
              <Sparkles size={20} aria-hidden /> Découvrir un autre parcours
            </Link>
            <Button variant="secondary" onClick={recommencer}>
              <RotateCcw size={20} aria-hidden /> Recommencer
            </Button>
          </div>
        </Encart>
      )}

      <ol className="space-y-3">
        {module.etapes.map((etape, i) => (
          <li key={etape.id}>
            <Etape
              etape={etape}
              numero={i + 1}
              faite={faites.includes(etape.id)}
              ouverte={ouverte === etape.id}
              onBasculer={() => setOuverte(ouverte === etape.id ? undefined : etape.id)}
              onValider={() => valider(etape)}
            />
          </li>
        ))}
      </ol>

      <Encart3018 />
    </div>
  );
}

function Etape({
  etape,
  numero,
  faite,
  ouverte,
  onBasculer,
  onValider,
}: {
  etape: EtapeModule;
  numero: number;
  faite: boolean;
  ouverte: boolean;
  onBasculer: () => void;
  onValider: () => void;
}) {
  const [choisis, setChoisis] = useState<string[]>([]);
  const IconeFormat = ICONE_FORMAT[etape.format];
  const basculerChoix = (o: string) => setChoisis(choisis.includes(o) ? choisis.filter((x) => x !== o) : [...choisis, o]);

  return (
    <Card className={`p-0 ${ouverte ? 'ring-2 ring-bleu/30' : ''}`}>
      <button
        onClick={onBasculer}
        aria-expanded={ouverte}
        className={`flex min-h-11 w-full items-center gap-4 rounded-2xl px-5 py-4 text-left md:rounded-carte ${FOCUS}`}
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-titre text-lg font-bold ${faite ? 'bg-ok-light text-ok' : 'bg-sky text-encre'}`}
        >
          {faite ? <CheckCircle2 size={22} aria-label="Étape terminée" /> : numero}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-titre text-lg font-bold text-bleu">{etape.titre}</span>
          <span className="inline-flex items-center gap-1.5 text-sm text-muted">
            <IconeFormat size={16} aria-hidden /> {LIBELLE_FORMAT[etape.format]} · {etape.dureeMin} min
          </span>
        </span>
      </button>

      {ouverte && (
        <div className="space-y-4 px-5 pb-5">
          {etape.texte.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {etape.points && (
            <ul className="space-y-2">
              {etape.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <Circle size={10} className="mt-2 shrink-0 fill-bleu text-bleu" aria-hidden /> {pt}
                </li>
              ))}
            </ul>
          )}
          {etape.choix && (
            <fieldset className="rounded-2xl bg-fond/60 p-4">
              <legend className="sr-only">{etape.choix.consigne}</legend>
              <p className="mb-3 font-bold" aria-hidden>
                {etape.choix.consigne}
              </p>
              <div className="flex flex-wrap gap-2">
                {etape.choix.options.map((o) => (
                  <button key={o} type="button" aria-pressed={choisis.includes(o)} onClick={() => basculerChoix(o)} className={`${CHIP} ${choisis.includes(o) ? CHIP_ACTIF : CHIP_INACTIF}`}>
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          {faite ? (
            <p className="inline-flex items-center gap-2 font-bold text-ok">
              <CheckCircle2 size={20} aria-hidden /> Étape terminée
            </p>
          ) : (
            <Button onClick={onValider}>
              <CheckCircle2 size={20} aria-hidden /> C’est fait !
            </Button>
          )}
        </div>
      )}
    </Card>
  );
}
