// Signaler un fait — docs/frontend.md §7.4 c
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AConstruire, Button, Card, PageHeader } from '../../components/ui';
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
      <Card className="mx-auto max-w-lg text-center">
        <p className="text-lg font-medium">Merci.</p>
        <p className="mt-1 text-slate-600">L’équipe de l’établissement a été informée et reviendra vers vous.</p>
        <Link to={`/parent/enfant/${id}`} className="mt-4 inline-block font-medium text-secondary underline">
          Retour au suivi
        </Link>
      </Card>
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
        <Button variant="secondary" onClick={simulerSignalement}>
          Envoyer un signalement d’exemple (squelette)
        </Button>
      </div>
    </>
  );
}
