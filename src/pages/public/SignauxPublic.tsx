import { Checklist } from '../../components/shared/Checklist';
import { PageHeader } from '../../components/ui';

export default function SignauxPublic() {
  return (
    <>
      <PageHeader surtitre="Ressources" mascotte="recherche" titre="Reconnaître les signaux" sousTitre="Ces signes ne prouvent rien à eux seuls, mais plusieurs signes réunis doivent alerter." />
      <Checklist />
    </>
  );
}
