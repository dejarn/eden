// Pages « outils » du portail établissement : quiz, ressources, annuaire
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { AConstruire, PageHeader } from '../../components/ui';

export function QuizEtablissement() {
  return (
    <>
      <PageHeader titre="Quiz de détection" sousTitre="À remplir à propos d’un élève que vous observez" />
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
        <AConstruire reference="§5.1 vision" items={['Fiche protocole pHARe (étapes de traitement)', 'Fiches « Que faire si… »']} />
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
