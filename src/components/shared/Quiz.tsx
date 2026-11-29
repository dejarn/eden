// Questionnaire de repérage (« Faire le point » côté parents), partagé entre portails — docs/frontend.md §7.5
// 4 étapes : 3 étapes de questions (par domaine de signes), puis le contexte. Le résultat alimente le dossier.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardList, FolderOpen, MessageSquarePlus, Phone, RotateCcw, Search, Siren } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { checklist } from '../../data/checklist';
import { ECHELLE_REPONSES, ETAPES_QUIZ, LIBELLE_LIEU, OPTIONS_CHANGEMENT, OPTIONS_DUREE, quizQuestions } from '../../data/quiz';
import { parentConnecteId } from '../../data/etablissements';
import { analyserQuiz, LIBELLE_DOMAINE, LIBELLE_INTENSITE, type AnalyseQuiz } from '../../domain/reperage';
import type { ChangementSignes, ContexteQuiz, DureeSignes, Eleve, LieuSignes, NiveauRisque } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getEnfantsParent } from '../../store/selectors';
import { Button, Card, Encart, classesBouton, useCharte, type Charte } from '../ui';
import { RisqueBadge } from '../dossier/badges';

type Repondant = 'parent' | 'personnel';

const STYLE: Record<Charte, { titre: string; question: string; choix: string; actif: string; inactif: string; champ: string; segment: string; segmentVide: string }> = {
  paulo: {
    titre: 'font-titre text-lg font-bold text-bleu',
    question: 'font-bold text-encre',
    choix: 'flex min-h-11 cursor-pointer items-center rounded-full px-4 font-medium transition duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bleu',
    actif: 'bg-bleu text-white',
    inactif: 'bg-fond text-bleu hover:bg-bleu-light',
    champ: 'mt-1 w-full rounded-2xl border-2 border-bleu-light bg-surface px-4 py-2.5 focus:border-bleu focus:outline-none',
    segment: 'bg-bleu',
    segmentVide: 'bg-bleu-light',
  },
  etablissement: {
    titre: 'text-lg font-bold',
    question: 'font-medium',
    choix: 'flex cursor-pointer items-center rounded-xl border px-3 py-1.5 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary',
    actif: 'border-primary bg-primary text-white',
    inactif: 'border-slate-300 bg-white hover:bg-slate-50',
    champ: 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2',
    segment: 'bg-primary',
    segmentVide: 'bg-slate-200',
  },
};

/** Message adapté au niveau, côté famille (pas de score, ton bienveillant). */
const MESSAGE_PARENT: Record<NiveauRisque, string> = {
  faible: 'Peu de signes inquiétants pour le moment. Restez à l’écoute et n’hésitez pas à refaire le point dans quelques semaines.',
  modere: 'Plusieurs signes méritent votre attention. Parlez-en avec votre enfant et avec l’établissement.',
  eleve: 'Ce que vous observez est préoccupant. Nous vous conseillons de contacter rapidement l’établissement.',
};

const TITRES_CONTEXTE: Record<Repondant, { duree: string; changement: string; lieux: string }> = {
  parent: {
    duree: 'Depuis quand observez-vous ces changements ?',
    changement: 'Est-ce nouveau par rapport à d’habitude ?',
    lieux: 'Où ces difficultés semblent-elles se produire ? (plusieurs choix possibles)',
  },
  personnel: {
    duree: 'Depuis quand observez-vous ces signes ?',
    changement: 'Est-ce un changement par rapport au comportement habituel de l’élève ?',
    lieux: 'Où ces signes apparaissent-ils, à votre connaissance ? (plusieurs choix possibles)',
  },
};

const NB_ETAPES = ETAPES_QUIZ.length + 1;

export function Quiz({ repondant }: { repondant: Repondant }) {
  const charte = useCharte();
  const style = STYLE[charte];
  const { state, dispatch } = useDemo();
  const [params] = useSearchParams();
  const haut = useRef<HTMLDivElement>(null);

  // Élèves proposés : ses enfants (parent) ou les élèves suivis (personnel)
  const eleves = repondant === 'parent' ? getEnfantsParent(state, parentConnecteId) : state.dossiers.map((d) => state.eleves.find((e) => e.id === d.eleveId)!);
  const preselection = params.get('eleve');
  const [eleveId, setEleveId] = useState(eleves.length === 1 ? eleves[0].id : eleves.some((e) => e.id === preselection) ? preselection! : '');
  const [etape, setEtape] = useState(0);
  const [reponses, setReponses] = useState<Record<string, number>>({});
  const [duree, setDuree] = useState<DureeSignes | null>(null);
  const [changement, setChangement] = useState<ChangementSignes | null>(null);
  const [lieux, setLieux] = useState<LieuSignes[]>([]);
  const [resultat, setResultat] = useState<AnalyseQuiz | null>(null);

  // On remonte en haut du questionnaire à chaque étape (pas à l'ouverture de la page)
  const vue = `${etape}-${resultat ? 'resultat' : 'form'}`;
  const vuePrecedente = useRef(vue);
  useEffect(() => {
    if (vuePrecedente.current === vue) return;
    vuePrecedente.current = vue;
    haut.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, [vue]);

  const eleve = eleves.find((e) => e.id === eleveId);
  const contexte = etape === ETAPES_QUIZ.length;
  const questionsEtape = contexte ? [] : quizQuestions.filter((q) => ETAPES_QUIZ[etape].domaines.includes(q.domaine));
  const etapeComplete = contexte ? duree !== null && changement !== null : questionsEtape.every((q) => reponses[q.id] !== undefined) && (etape > 0 || !!eleveId);

  const recommencer = () => {
    setReponses({});
    setDuree(null);
    setChangement(null);
    setLieux([]);
    setEtape(0);
    setResultat(null);
  };

  const suivant = (e: FormEvent) => {
    e.preventDefault();
    if (!etapeComplete) return;
    if (!contexte) return setEtape(etape + 1);
    const ctx: ContexteQuiz = { duree: duree!, changement: changement!, lieux };
    const analyse = analyserQuiz(reponses, ctx);
    dispatch({
      type: 'AJOUTER_QUIZ',
      reponse: { id: `qr-${Date.now()}`, eleveId, repondant, date: new Date().toISOString(), reponses, contexte: ctx, score: analyse.score, niveau: analyse.niveau },
    });
    setResultat(analyse);
  };

  if (resultat && eleve) {
    return (
      <div className="max-w-3xl space-y-6">
        <div ref={haut} className="scroll-mt-24" />
        <Resultat analyse={resultat} reponses={reponses} eleve={eleve} repondant={repondant} charte={charte} />
        <button type="button" onClick={recommencer} className={classesBouton(charte, 'ghost')}>
          <RotateCcw size={18} aria-hidden /> Refaire le questionnaire
        </button>
        <p className="text-sm text-muted">Ce questionnaire est une aide au repérage, pas un diagnostic.</p>
      </div>
    );
  }

  const titreEtape = contexte ? 'Le contexte' : ETAPES_QUIZ[etape].titre;

  return (
    <form onSubmit={suivant} className="max-w-3xl space-y-6">
      <div ref={haut} className="scroll-mt-24" />
      {/* Progression */}
      <div>
        <p className="text-sm font-bold text-muted" aria-live="polite">
          Étape {etape + 1} sur {NB_ETAPES} · <span className="text-encre">{titreEtape}</span>
        </p>
        <div className="mt-2 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${NB_ETAPES}, 1fr)` }} aria-hidden>
          {Array.from({ length: NB_ETAPES }, (_, i) => (
            <span key={i} className={`h-1.5 rounded-full ${i <= etape ? style.segment : style.segmentVide}`} />
          ))}
        </div>
      </div>

      {etape === 0 && (
        <Card>
          <label className="block">
            <span className={style.titre}>{repondant === 'parent' ? 'Pour quel enfant ?' : 'Pour quel élève ?'}</span>
            <select required value={eleveId} onChange={(e) => setEleveId(e.target.value)} className={style.champ}>
              <option value="">Choisir…</option>
              {eleves.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.prenom} {repondant === 'personnel' ? `${e.nom} (${e.classe})` : ''}
                </option>
              ))}
            </select>
          </label>
          <p className="mt-3 text-sm text-muted">
            {repondant === 'parent'
              ? 'Répondez selon ce que vous avez remarqué ces dernières semaines. Il n’y a pas de bonne ou de mauvaise réponse.'
              : 'Répondez selon ce que vous avez observé vous-même ou appris de collègues ces dernières semaines.'}
          </p>
        </Card>
      )}

      {questionsEtape.map((q, i) => (
        <Card key={q.id}>
          <fieldset>
            <legend className={style.question}>
              {i + 1}. {q[repondant]}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {ECHELLE_REPONSES.map((libelle, valeur) => (
                <label key={libelle} className={`${style.choix} ${reponses[q.id] === valeur ? style.actif : style.inactif}`}>
                  <input type="radio" name={q.id} className="sr-only" checked={reponses[q.id] === valeur} onChange={() => setReponses({ ...reponses, [q.id]: valeur })} />
                  {libelle}
                </label>
              ))}
            </div>
          </fieldset>
        </Card>
      ))}

      {contexte && (
        <>
          <Card>
            <fieldset>
              <legend className={style.question}>{TITRES_CONTEXTE[repondant].duree}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS_DUREE.map((o) => (
                  <label key={o.valeur} className={`${style.choix} ${duree === o.valeur ? style.actif : style.inactif}`}>
                    <input type="radio" name="duree" className="sr-only" checked={duree === o.valeur} onChange={() => setDuree(o.valeur)} />
                    {o.libelle}
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>
          <Card>
            <fieldset>
              <legend className={style.question}>{TITRES_CONTEXTE[repondant].changement}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {OPTIONS_CHANGEMENT.map((o) => (
                  <label key={o.valeur} className={`${style.choix} ${changement === o.valeur ? style.actif : style.inactif}`}>
                    <input type="radio" name="changement" className="sr-only" checked={changement === o.valeur} onChange={() => setChangement(o.valeur)} />
                    {o.libelle}
                  </label>
                ))}
              </div>
            </fieldset>
          </Card>
          <Card>
            <fieldset>
              <legend className={style.question}>{TITRES_CONTEXTE[repondant].lieux}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(LIBELLE_LIEU) as LieuSignes[]).map((l) => {
                  const coche = lieux.includes(l);
                  return (
                    <label key={l} className={`${style.choix} ${coche ? style.actif : style.inactif}`}>
                      <input type="checkbox" className="sr-only" checked={coche} onChange={() => setLieux(coche ? lieux.filter((x) => x !== l) : [...lieux, l])} />
                      {LIBELLE_LIEU[l]}
                    </label>
                  );
                })}
              </div>
              <p className="mt-2 text-sm text-muted">Vous ne savez pas ? Laissez vide.</p>
            </fieldset>
          </Card>
        </>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {etape > 0 && (
          <Button type="button" variant="secondary" onClick={() => setEtape(etape - 1)}>
            <ArrowLeft size={18} aria-hidden /> Précédent
          </Button>
        )}
        <Button type="submit" disabled={!etapeComplete}>
          {contexte ? 'Voir le résultat' : 'Suivant'} {!contexte && <ArrowRight size={18} aria-hidden />}
        </Button>
        <p className="text-sm text-muted">Une aide au repérage, pas un diagnostic.</p>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------- Résultat

const CARTE_ALERTE = 'border-alerte/30 bg-alerte-light';

function Resultat({ analyse, reponses, eleve, repondant, charte }: { analyse: AnalyseQuiz; reponses: Record<string, number>; eleve: Eleve; repondant: Repondant; charte: Charte }) {
  const style = STYLE[charte];
  const domainesReleves = analyse.domaines.filter((d) => d.intensite !== 'aucun').sort((a, b) => b.score - a.score);
  const proposMort = analyse.alertes.some((q) => q.id === 'q13');
  const blessures = analyse.alertes.some((q) => q.id === 'q11');
  // Signes de la checklist reliés aux questions qui ont obtenu « Souvent » ou plus : les 6 plus nets (réponse × poids)
  const force = (questionId?: string) => {
    const q = analyse.signesNets.find((x) => x.id === questionId);
    return q ? (reponses[q.id] ?? 0) * q.poids : 0;
  };
  const aSuivre = checklist
    .filter((s) => force(s.questionId) > 0)
    .sort((a, b) => force(b.questionId) - force(a.questionId))
    .slice(0, 6);

  if (repondant === 'personnel') {
    return (
      <>
        <Card>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className={style.titre}>
              Résultat pour {eleve.prenom} {eleve.nom}
            </h2>
            <RisqueBadge niveau={analyse.niveau} />
          </div>
          <p className="mt-2 text-sm text-muted">
            Score indicatif : {analyse.score} / 100. Le résultat a été ajouté au dossier et le niveau de préoccupation recalculé.
          </p>
          {analyse.raisons.length > 0 && (
            <>
              <p className="mt-4 font-bold">Ce qui oriente le résultat</p>
              <ul className="mt-1 list-inside list-disc text-sm">
                {analyse.raisons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </>
          )}
        </Card>

        {analyse.alertes.length > 0 && (
          <Card className={CARTE_ALERTE}>
            <p className="flex items-center gap-2 font-bold">
              <Siren size={18} aria-hidden /> Signal d’alerte : agir sans attendre
            </p>
            <ul className="mt-2 list-inside list-disc text-sm">
              <li>Informez aujourd’hui le chef d’établissement et l’infirmière ou le psychologue de l’établissement.</li>
              {blessures && <li>Faites examiner l’élève par l’infirmière et consignez les marques observées dans le journal.</li>}
              {proposMort && <li>Ne laissez pas l’élève seul avec ces pensées : un adulte l’oriente vers l’infirmière ou le psychologue, et la famille est prévenue. Ligne d’écoute : 3114.</li>}
              <li>En cas de danger immédiat : 15 (SAMU) ou 17 (police).</li>
            </ul>
          </Card>
        )}

        <Card>
          <h2 className={style.titre}>Profil par domaine</h2>
          <ul className="mt-3 space-y-3">
            {analyse.domaines.map((d) => (
              <li key={d.domaine} className="grid grid-cols-[9rem_1fr] items-center gap-x-3 gap-y-1 sm:grid-cols-[11rem_1fr_9rem]">
                <span className="font-medium">{LIBELLE_DOMAINE[d.domaine]}</span>
                <span className="h-2.5 overflow-hidden rounded-full bg-slate-100" aria-hidden>
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${Math.max(d.score, 2)}%` }} />
                </span>
                <span className="col-start-2 text-sm text-muted sm:col-start-3">{LIBELLE_INTENSITE[d.intensite]}</span>
              </li>
            ))}
          </ul>
        </Card>

        {analyse.signesNets.length > 0 && (
          <Card>
            <h2 className={style.titre}>Signes relevés « souvent » ou plus</h2>
            <ul className="mt-2 list-inside list-disc">
              {analyse.signesNets.map((q) => (
                <li key={q.id}>{q.theme}</li>
              ))}
            </ul>
          </Card>
        )}

        <div className="flex flex-wrap gap-3">
          <Link to={`/etablissement/dossiers/${eleve.id}/actions`} className={classesBouton(charte, 'primary')}>
            <CheckCircle2 size={18} aria-hidden /> Voir les actions recommandées
          </Link>
          <Link to={`/etablissement/dossiers/${eleve.id}`} className={classesBouton(charte, 'secondary')}>
            <FolderOpen size={18} aria-hidden /> Ouvrir le dossier
          </Link>
        </div>
      </>
    );
  }

  // Côté famille : aucun chiffre, des libellés et des repères concrets
  return (
    <>
      <Encart ton={analyse.niveau === 'faible' ? 'positif' : 'info'} icone={ClipboardList} titre={`Résultat pour ${eleve.prenom}`}>
        <p>{MESSAGE_PARENT[analyse.niveau]}</p>
      </Encart>

      {analyse.alertes.length > 0 && (
        <Card className={CARTE_ALERTE}>
          <p className="flex items-center gap-2 font-titre text-lg font-bold">
            <Siren size={20} aria-hidden /> N’attendez pas
          </p>
          {proposMort && (
            <p className="mt-2">
              Votre enfant a parlé de disparaître ou de se faire du mal : prenez-le au sérieux, même si cela semble dit en passant. Le 3114 vous écoute et vous conseille,
              gratuitement, 24 h/24.
            </p>
          )}
          {blessures && <p className="mt-2">Des marques inexpliquées doivent être vues par un médecin. Prévenez aussi l’établissement sans attendre.</p>}
          <p className="mt-2 text-sm">En cas de danger immédiat : 15 (SAMU) ou 17 (police).</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {proposMort && (
              <a href="tel:3114" className={classesBouton(charte, 'navy')}>
                <Phone size={20} aria-hidden /> Appeler le 3114
              </a>
            )}
            <a href="tel:15" className={classesBouton(charte, 'secondary')}>
              <Phone size={20} aria-hidden /> Appeler le 15
            </a>
          </div>
        </Card>
      )}

      {domainesReleves.length > 0 && (
        <Card>
          <h2 className={style.titre}>Ce qui ressort de vos réponses</h2>
          <ul className="mt-3 divide-y divide-ligne">
            {domainesReleves.map((d) => (
              <li key={d.domaine} className="flex flex-wrap justify-between gap-2 py-2 first:pt-0">
                <span className="font-medium">{LIBELLE_DOMAINE[d.domaine]}</span>
                <span className="text-muted">{LIBELLE_INTENSITE[d.intensite]}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {aSuivre.length > 0 && (
        <Card>
          <h2 className={style.titre}>Les signes à suivre de près</h2>
          <p className="mt-1 text-sm text-muted">Notez ce que vous observez (dates, propos, messages) : ces éléments aideront l’établissement.</p>
          <ul className="mt-3 space-y-3">
            {aSuivre.map((s) => (
              <li key={s.id}>
                <p className="font-medium text-encre">{s.libelle}</p>
                {s.exemple && <p className="text-sm text-muted">{s.exemple}</p>}
              </li>
            ))}
          </ul>
          <Link to="/parent/ressources/signaux" className="mt-4 inline-block font-bold text-lien underline">
            Revoir tous les signaux
          </Link>
        </Card>
      )}

      <div className="flex flex-wrap gap-3">
        <Link to={`/parent/enfants/${eleve.id}/signaler`} className={classesBouton(charte, 'primary')}>
          <MessageSquarePlus size={20} aria-hidden /> Signaler un fait à l’établissement
        </Link>
        <Link to="/parent/ressources/reagir" className={classesBouton(charte, 'secondary')}>
          <Search size={20} aria-hidden /> Comment réagir
        </Link>
        <a href="tel:3018" className={classesBouton(charte, 'ghost')}>
          <Phone size={20} aria-hidden /> Appeler le 3018
        </a>
      </div>
    </>
  );
}
