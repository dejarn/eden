// Signaler un fait — docs/frontend.md §7.4 d
// Deux entrées : /parent/enfants/:id/signaler (enfant connu) et /parent/signaler (étape 0 : choix de l'enfant).
// Version maquette : un formulaire court sur une seule page.
// Écran sensible : charte Paulo sobre, sans formes décoratives ni animation (design.md §1).
import { useState, type FormEvent } from 'react';
import { format } from 'date-fns';
import { Backpack, CircleHelp, Hand, HeartHandshake, MessageCircle, Smartphone, UserX, type LucideIcon } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ChoixEnfant } from '../../components/parent';
import { Button, Card, Encart, PageHeader, classesBouton } from '../../components/ui';
import { parentConnecteId, parents } from '../../data/etablissements';
import type { NatureFait } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEnfantsParent } from '../../store/selectors';

const NATURES: { id: NatureFait; libelle: string; icone: LucideIcon }[] = [
  { id: 'verbal', libelle: 'Moqueries, insultes', icone: MessageCircle },
  { id: 'cyber', libelle: 'En ligne, messages', icone: Smartphone },
  { id: 'exclusion', libelle: 'Mise à l’écart', icone: UserX },
  { id: 'physique', libelle: 'Coups, bousculades', icone: Hand },
  { id: 'materiel', libelle: 'Affaires abîmées', icone: Backpack },
  { id: 'autre', libelle: 'Autre', icone: CircleHelp },
];

const CHAMP = 'mt-1 w-full rounded-2xl border-2 border-bleu-light bg-surface px-4 py-2.5 text-encre focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/30';

export default function SignalerFait() {
  const { id: idRoute } = useParams();
  const { state, dispatch } = useDemo();
  const enfants = getEnfantsParent(state, parentConnecteId);
  const [idChoisi, setIdChoisi] = useState<string | undefined>(enfants.length === 1 ? enfants[0].id : undefined);
  const [etapeEnfantValidee, setEtapeEnfantValidee] = useState(false);
  const [envoye, setEnvoye] = useState(false);

  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [lieu, setLieu] = useState('');
  const [nature, setNature] = useState<NatureFait>();
  const [description, setDescription] = useState('');
  const [pieceJointe, setPieceJointe] = useState(false);

  const id = idRoute ?? (etapeEnfantValidee ? idChoisi : undefined);
  const eleve = enfants.find((e) => e.id === id);
  const dossier = id ? getDossierEnfant(state, id) : undefined;
  const parent = parents.find((p) => p.id === parentConnecteId)!;

  // Enfant sans dossier : envoi simulé, rien n'est créé côté établissement (hors démo, §7.4 d).
  const envoyer = (e: FormEvent) => {
    e.preventDefault();
    if (!nature) return;
    if (dossier) {
      dispatch({
        type: 'AJOUTER_FAIT',
        fait: {
          id: `f-${Date.now()}`,
          dossierId: dossier.id,
          date: new Date(`${date}T${format(new Date(), 'HH:mm')}`).toISOString(),
          lieu: lieu.trim() || 'Non précisé',
          nature,
          gravite: 2,
          description: description.trim(),
          source: 'famille',
          piecesJointes: pieceJointe ? [{ nom: 'captures.pdf', type: 'pdf' }] : undefined,
          visibilite: 'partage',
          statut: 'a_valider',
          auteurSaisie: `${parent.civilite} ${parent.nom}`,
        },
      });
    }
    setEnvoye(true);
  };

  if (envoye && eleve) {
    return (
      <div className="mx-auto max-w-lg">
        <Encart ton="positif" icone={HeartHandshake} titre="Merci.">
          <p>L’équipe de l’établissement a été informée et reviendra vers vous.</p>
          <Link to={`/parent/enfants/${eleve.id}`} className={`mt-4 ${classesBouton('paulo', 'secondary')}`}>
            Retour à la fiche de {eleve.prenom}
          </Link>
        </Encart>
      </div>
    );
  }

  // Étape 0 : pour quel enfant ?
  if (!eleve) {
    return (
      <>
        <PageHeader surtitre="Signaler" mascotte="prise" titre="Signaler un fait" sousTitre="Pour quel enfant souhaitez-vous signaler un fait ?" />
        <div className="max-w-2xl space-y-6">
          <ChoixEnfant enfants={enfants} valeur={idChoisi} onChange={setIdChoisi} />
          <Button disabled={!idChoisi} onClick={() => setEtapeEnfantValidee(true)}>
            Continuer
          </Button>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader surtitre="Signaler" mascotte="prise" titre={`Signaler un fait concernant ${eleve.prenom}`} sousTitre="Décrivez ce qui s’est passé, avec vos mots. L’établissement sera prévenu." />
      <form onSubmit={envoyer} className="max-w-3xl space-y-6">
        <Card className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="font-titre text-lg font-bold text-bleu">Quand ?</span>
            <input type="date" required value={date} max={format(new Date(), 'yyyy-MM-dd')} onChange={(e) => setDate(e.target.value)} className={CHAMP} />
          </label>
          <label className="block">
            <span className="font-titre text-lg font-bold text-bleu">Où ?</span>
            <input value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Cour, trajet, en ligne…" className={CHAMP} />
          </label>
        </Card>

        <Card>
          <fieldset>
            <legend className="font-titre text-lg font-bold text-bleu">Que s’est-il passé ?</legend>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {NATURES.map(({ id: n, libelle, icone: Icone }) => (
                <label
                  key={n}
                  className={`flex min-h-11 cursor-pointer flex-col items-center gap-2 rounded-2xl md:rounded-carte border-2 px-3 py-4 text-center font-medium transition duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bleu ${
                    nature === n ? 'border-bleu bg-bleu-light text-bleu' : 'border-transparent bg-fond text-encre hover:border-bleu-light'
                  }`}
                >
                  <input type="radio" name="nature" className="sr-only" checked={nature === n} onChange={() => setNature(n)} />
                  <Icone size={26} aria-hidden className="text-bleu" />
                  {libelle}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block">
            <span className="font-bold">Description</span>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={CHAMP}
              placeholder={`Par exemple : « Ce matin, ${eleve.prenom} m’a raconté que des élèves de sa classe se moquaient de son physique dans un groupe de discussion. »`}
            />
          </label>
          <label className="mt-4 flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={pieceJointe} onChange={(e) => setPieceJointe(e.target.checked)} className="h-5 w-5 accent-bleu" />
            Joindre des captures d’écran ou des photos (simulé)
          </label>
        </Card>

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={!nature || !description.trim()}>
            Envoyer à l’établissement
          </Button>
          <p className="text-sm text-muted">En cas de danger immédiat, appelez le 17. Pour parler, le 3018.</p>
        </div>
      </form>
    </>
  );
}
