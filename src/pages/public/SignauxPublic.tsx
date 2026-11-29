import { ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Checklist } from '../../components/shared/Checklist';
import { Encart, Encart3018, PageHeader, classesBouton } from '../../components/ui';

export default function SignauxPublic() {
  return (
    <div className="space-y-6">
      <PageHeader surtitre="Ressources" mascotte="recherche" titre="Reconnaître les signaux" sousTitre="Ces signes ne prouvent rien à eux seuls, mais plusieurs signes réunis doivent alerter." />
      <Checklist />
      <Encart icone={ClipboardList} titre="Vous reconnaissez plusieurs de ces signes ?">
        <p>Dans l’espace parents, faites le point en quelques questions et signalez un fait à l’établissement de votre enfant.</p>
        <Link to="/parent/connexion" className={`mt-4 ${classesBouton('paulo', 'primary')}`}>
          Accéder à l’espace parents
        </Link>
      </Encart>
      <Encart3018 />
    </div>
  );
}
