// Pages « outils » du portail parents : quiz, ressources, annuaire
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { AConstruire, PageHeader } from '../../components/ui';

export function QuizParent() {
  return (
    <>
      <PageHeader titre="Faire le point" sousTitre="Quelques questions pour vous aider à y voir plus clair." />
      <Quiz repondant="parent" />
    </>
  );
}

export function RessourcesParent() {
  return (
    <>
      <PageHeader titre="Ressources" sousTitre="Reconnaître les signaux et savoir quoi faire" />
      <div className="space-y-6">
        <Checklist />
        <AConstruire reference="§5.1 vision" items={['Fiche « Je m’inquiète : que faire ? »', 'Comment parler avec son enfant']} />
      </div>
    </>
  );
}

export function AnnuaireParent() {
  return (
    <>
      <PageHeader titre="Contacts utiles" sousTitre="Des professionnels pour vous accompagner" />
      <Annuaire portail="parent" />
    </>
  );
}
