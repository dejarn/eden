// Onglets Synthèse et Rendez-vous de la fiche élève — docs/frontend.md §7.3 d et g
import { AConstruire, Card } from '../../../components/ui';
import { useDossierCourant } from './DossierLayout';

export function Synthese() {
  const { dossier } = useDossierCourant();
  return (
    <div className="space-y-4">
      {dossier.niveauRisque !== 'faible' && (
        <Card className="border-risk-high/30 bg-risk-high-light">
          <p className="font-medium">Alerte en cours</p>
          <p className="text-sm">{dossier.raisonsRisque.join(' · ')}</p>
        </Card>
      )}
      <AConstruire reference="§7.3 d" items={['3 derniers faits', 'Actions en cours', 'Prochain rendez-vous', 'Mini-courbe du score']} />
    </div>
  );
}

export function RendezVousOnglet() {
  return (
    <AConstruire
      reference="§7.3 g"
      items={[
        'Rendez-vous prévus / passés + points de contrôle de l’élève + « Planifier un rendez-vous »',
        'Préparation générée (synthèse, chronologie, actions, questionnaires récents)',
        'Points à aborder éditables',
        'Compte rendu + case « Partager avec la famille »',
        'Invitation par e-mail simulée (« Invitation envoyée à … »)',
      ]}
    />
  );
}
