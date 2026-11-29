// Questionnaire de repérage (« Faire le point » côté parents), partagé entre portails — docs/frontend.md §7.5
// Version maquette : 5 questions sur une seule page, puis le résultat. Le résultat alimente le dossier.
import { useState, type FormEvent } from 'react';
import { CheckCircle2, ClipboardList, MessageSquarePlus, Phone, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ECHELLE_REPONSES, quizQuestions } from '../../data/quiz';
import { parentConnecteId } from '../../data/etablissements';
import { niveauDepuisScore, scoreQuiz } from '../../domain/risque';
import type { NiveauRisque } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getEnfantsParent } from '../../store/selectors';
import { Button, Card, Encart, classesBouton, useCharte, type Charte } from '../ui';
import { RisqueBadge } from '../dossier/badges';

/** Les 5 questions retenues pour la démo (humeur, école, isolement, numérique, corps). */
const QUESTIONS = ['q1', 'q2', 'q5', 'q6', 'q8'].map((id) => quizQuestions.find((q) => q.id === id)!);

const STYLE: Record<Charte, { titre: string; question: string; choix: string; actif: string; inactif: string; champ: string }> = {
  paulo: {
    titre: 'font-titre text-lg font-bold text-bleu',
    question: 'font-bold text-encre',
    choix: 'flex min-h-11 cursor-pointer items-center rounded-full px-4 font-medium transition duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bleu',
    actif: 'bg-bleu text-white',
    inactif: 'bg-fond text-bleu hover:bg-bleu-light',
    champ: 'mt-1 w-full rounded-2xl border-2 border-bleu-light bg-surface px-4 py-2.5 focus:border-bleu focus:outline-none',
  },
  etablissement: {
    titre: 'text-lg font-bold',
    question: 'font-medium',
    choix: 'flex cursor-pointer items-center rounded-xl border px-3 py-1.5 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary',
    actif: 'border-primary bg-primary text-white',
    inactif: 'border-slate-300 bg-white hover:bg-slate-50',
    champ: 'mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2',
  },
};

/** Message adapté au niveau, côté famille (pas de score, ton bienveillant). */
const MESSAGE_PARENT: Record<NiveauRisque, string> = {
  faible: 'Peu de signes inquiétants pour le moment. Restez à l’écoute et n’hésitez pas à refaire le point.',
  modere: 'Plusieurs signes méritent votre attention. Parlez-en avec votre enfant et avec l’établissement.',
  eleve: 'Ce que vous observez est préoccupant. Nous vous conseillons de contacter rapidement l’établissement.',
};

export function Quiz({ repondant }: { repondant: 'parent' | 'personnel' }) {
  const charte = useCharte();
  const style = STYLE[charte];
  const { state, dispatch } = useDemo();

  // Élèves proposés : ses enfants (parent) ou les élèves suivis (personnel)
  const eleves = repondant === 'parent' ? getEnfantsParent(state, parentConnecteId) : state.dossiers.map((d) => state.eleves.find((e) => e.id === d.eleveId)!);
  const [eleveId, setEleveId] = useState(eleves.length === 1 ? eleves[0].id : '');
  const [reponses, setReponses] = useState<Record<string, number>>({});
  const [resultat, setResultat] = useState<{ niveau: NiveauRisque; signaux: string[] } | null>(null);

  const complet = eleveId && QUESTIONS.every((q) => reponses[q.id] !== undefined);
  const eleve = eleves.find((e) => e.id === eleveId);

  const valider = (e: FormEvent) => {
    e.preventDefault();
    if (!complet) return;
    const score = scoreQuiz(reponses, QUESTIONS.length);
    const niveau = niveauDepuisScore(score);
    dispatch({ type: 'AJOUTER_QUIZ', reponse: { id: `qr-${Date.now()}`, eleveId, repondant, date: new Date().toISOString(), reponses, score, niveau } });
    setResultat({ niveau, signaux: QUESTIONS.filter((q) => reponses[q.id] >= 2).map((q) => q.theme) });
  };

  if (resultat && eleve) {
    return (
      <div className="max-w-3xl space-y-6">
        {repondant === 'parent' ? (
          <Encart ton={resultat.niveau === 'faible' ? 'positif' : 'info'} icone={ClipboardList} titre={`Résultat pour ${eleve.prenom}`}>
            <p>{MESSAGE_PARENT[resultat.niveau]}</p>
          </Encart>
        ) : (
          <Card>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className={style.titre}>
                Résultat pour {eleve.prenom} {eleve.nom}
              </h2>
              <RisqueBadge niveau={resultat.niveau} />
            </div>
            <p className="mt-2 text-sm text-muted">Le résultat a été ajouté au dossier et le niveau de préoccupation recalculé.</p>
          </Card>
        )}

        {resultat.signaux.length > 0 && (
          <Card>
            <h2 className={style.titre}>Signes relevés</h2>
            <ul className="mt-2 list-inside list-disc">
              {resultat.signaux.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </Card>
        )}

        <div className="flex flex-wrap gap-3">
          {repondant === 'parent' ? (
            <>
              <Link to={`/parent/enfants/${eleve.id}/signaler`} className={classesBouton(charte, 'primary')}>
                <MessageSquarePlus size={20} aria-hidden /> Signaler un fait à l’établissement
              </Link>
              <Link to="/parent/ressources/reagir" className={classesBouton(charte, 'secondary')}>
                <Search size={20} aria-hidden /> Comment réagir
              </Link>
              <a href="tel:3018" className={classesBouton(charte, 'ghost')}>
                <Phone size={20} aria-hidden /> Appeler le 3018
              </a>
            </>
          ) : (
            <Link to={`/etablissement/dossiers/${eleve.id}/actions`} className={classesBouton(charte, 'primary')}>
              <CheckCircle2 size={18} aria-hidden /> Voir les actions recommandées
            </Link>
          )}
        </div>
        <p className="text-sm text-muted">Ce questionnaire est une aide au repérage, pas un diagnostic.</p>
      </div>
    );
  }

  return (
    <form onSubmit={valider} className="max-w-3xl space-y-6">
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
      </Card>

      {QUESTIONS.map((q, i) => (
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

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={!complet}>
          Voir le résultat
        </Button>
        <p className="text-sm text-muted">Une aide au repérage, pas un diagnostic.</p>
      </div>
    </form>
  );
}
