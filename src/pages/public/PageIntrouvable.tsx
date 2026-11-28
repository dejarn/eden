import { Link } from 'react-router-dom';
import { EmptyState } from '../../components/ui';

export default function PageIntrouvable() {
  return (
    <div className="mx-auto max-w-md space-y-4 py-16 text-center">
      <EmptyState message="Cette page n’existe pas (encore)." />
      <Link to="/" className="font-medium text-primary underline">
        Retour à l’accueil
      </Link>
    </div>
  );
}
