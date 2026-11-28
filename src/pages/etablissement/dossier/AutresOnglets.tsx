// Onglets Synthèse, Rendez-vous, Rappels, Export — docs/frontend.md §7.3 c, f, g
import { AConstruire, Button, Card } from '../../../components/ui';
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
      <AConstruire reference="§7.3 c" items={['3 derniers faits', 'Actions en cours', 'Prochain RDV', 'Mini-courbe du score']} />
    </div>
  );
}

export function RendezVousOnglet() {
  return (
    <AConstruire
      reference="§7.3 f"
      items={[
        'Liste des RDV passés / à venir + « Planifier un RDV »',
        'Dossier de préparation généré (synthèse, chronologie à cocher, actions, quiz)',
        'Points à aborder éditables',
        'Compte rendu + case « Partager avec la famille »',
      ]}
    />
  );
}

export function RappelsOnglet() {
  return <AConstruire reference="§7.3 h" items={['Rappels de ce dossier', 'Ajouter un rappel / une relance']} />;
}

export function Export() {
  const { eleve } = useDossierCourant();
  return (
    <div className="space-y-4">
      <div className="no-print flex justify-end">
        <Button onClick={() => window.print()}>Exporter en PDF</Button>
      </div>
      <Card className="print-page mx-auto max-w-3xl">
        <p className="text-sm text-muted">Collège Les Tilleuls · Document confidentiel</p>
        <h1 className="mt-2 text-xl font-semibold">
          Dossier de suivi : {eleve.prenom} {eleve.nom} ({eleve.classe})
        </h1>
      </Card>
      <div className="no-print">
        <AConstruire reference="§7.3 g" items={['Cases à cocher des sections à inclure', 'Aperçu A4 complet (ExportPreview)']} />
      </div>
    </div>
  );
}
