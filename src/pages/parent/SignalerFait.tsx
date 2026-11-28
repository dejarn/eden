// Signaler un fait — docs/frontend.md §7.4 d
// Deux entrées : /parent/enfants/:id/signaler (enfant connu) et /parent/signaler (étape 0 : choix de l'enfant).
// Écran sensible : charte Paulo sobre, sans formes décoratives ni animation (design.md §1).
import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ChoixEnfant } from '../../components/parent';
import { AConstruire, Button, Encart, PageHeader, classesBouton } from '../../components/ui';
import { parentConnecteId, parents } from '../../data/etablissements';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEnfantsParent } from '../../store/selectors';

export default function SignalerFait() {
  const { id: idRoute } = useParams();
  const { state, dispatch } = useDemo();
  const enfants = getEnfantsParent(state, parentConnecteId);
  const [idChoisi, setIdChoisi] = useState<string | undefined>(enfants.length === 1 ? enfants[0].id : undefined);
  const [etapeEnfantValidee, setEtapeEnfantValidee] = useState(false);
  const [envoye, setEnvoye] = useState(false);

  const id = idRoute ?? (etapeEnfantValidee ? idChoisi : undefined);
  const eleve = enfants.find((e) => e.id === id);
  const dossier = id ? getDossierEnfant(state, id) : undefined;
  const parent = parents.find((p) => p.id === parentConnecteId)!;

  // Squelette : envoie un signalement d'exemple pour tester le flux parent → établissement.
  // Enfant sans dossier : envoi simulé, rien n'est créé côté établissement (hors démo, §7.4 d).
  const simulerSignalement = () => {
    if (dossier) {
      dispatch({
        type: 'AJOUTER_FAIT',
        fait: {
          id: `f-${Date.now()}`,
          dossierId: dossier.id,
          date: new Date().toISOString(),
          lieu: 'Trajet du retour',
          nature: 'verbal',
          gravite: 2,
          description: 'Insultes à la sortie du collège, rapportées par mon enfant.',
          source: 'famille',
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
        <PageHeader titre="Signaler un fait" sousTitre="Pour quel enfant souhaitez-vous signaler un fait ?" />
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
      <PageHeader titre={`Signaler un fait concernant ${eleve.prenom}`} sousTitre="Décrivez ce qui s’est passé, avec vos mots." />
      <div className="space-y-4">
        <AConstruire
          reference="§7.4 d"
          items={['Étape 1 : Quand et où ?', 'Étape 2 : Que s’est-il passé ? (nature avec pictos, description avec exemples)', 'Étape 3 : Pièces jointes et confirmation']}
        />
        <Button onClick={simulerSignalement}>Envoyer un signalement d’exemple (squelette)</Button>
      </div>
    </>
  );
}
