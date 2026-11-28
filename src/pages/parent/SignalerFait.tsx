// Signaler un fait — docs/frontend.md §7.4 c
// Écran sensible : charte Paulo sobre, sans formes décoratives ni animation (design.md §1).
import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AConstruire, Button, Encart, PageHeader, classesBouton } from '../../components/ui';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant } from '../../store/selectors';

export default function SignalerFait() {
  const { id = '' } = useParams();
  const { state, dispatch } = useDemo();
  const dossier = getDossierEnfant(state, id);
  const [envoye, setEnvoye] = useState(false);

  // Squelette : envoie un signalement d'exemple pour tester le flux parent → établissement
  const simulerSignalement = () => {
    if (!dossier) return;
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
        auteurSaisie: 'M. Durand',
      },
    });
    setEnvoye(true);
  };

  if (envoye) {
    return (
      <div className="mx-auto max-w-lg">
        <Encart ton="positif" icone={HeartHandshake} titre="Merci.">
          <p>L’équipe de l’établissement a été informée et reviendra vers vous.</p>
          <Link to={`/parent/enfant/${id}`} className={`mt-4 ${classesBouton('paulo', 'secondary')}`}>
            Retour au suivi
          </Link>
        </Encart>
      </div>
    );
  }

  return (
    <>
      <PageHeader titre="Signaler un fait" sousTitre="Décrivez ce qui s’est passé, avec vos mots." />
      <div className="space-y-4">
        <AConstruire
          reference="§7.4 c"
          items={['Étape 1 : Quand et où ?', 'Étape 2 : Que s’est-il passé ? (nature avec pictos, description avec exemples)', 'Étape 3 : Pièces jointes et confirmation']}
        />
        <Button onClick={simulerSignalement}>
          Envoyer un signalement d’exemple (squelette)
        </Button>
      </div>
    </>
  );
}
