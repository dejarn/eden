// Pages « outils » du portail établissement : questionnaire, ressources, annuaire — docs/frontend.md §7.3 i à k
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { AConstruire, PageHeader } from '../../components/ui';

export function QuizEtablissement() {
  return (
    <>
      <PageHeader titre="Questionnaire de repérage" sousTitre="À remplir à propos d’un élève que vous observez" />
      <Quiz repondant="personnel" />
    </>
  );
}

export function RessourcesEtablissement() {
  return (
    <>
      <PageHeader titre="Ressources" sousTitre="Signaux d’alerte et protocole pHARe" />
      <div className="space-y-6">
        <Checklist />
        <AConstruire reference="§7.3 j" items={['Fiche protocole pHARe (étapes de traitement)']} />
      </div>
    </>
  );
}

export function AnnuaireEtablissement() {
  return (
    <>
      <PageHeader titre="Annuaire des partenaires" />
      <Annuaire portail="etablissement" />
    </>
  );
}
