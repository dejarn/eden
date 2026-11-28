// Connexions simulées — docs/frontend.md §7.2
import type { FormEvent } from 'react';
import { HeartHandshake, School } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Pastille } from '../../components/ui';

// Charte Paulo — design.md §7 (champ de formulaire)
const CHAMP =
  'mt-1 w-full rounded-2xl border-2 border-bleu-light bg-surface px-4 py-2.5 text-encre focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/30';
import { etablissements } from '../../data/etablissements';
import type { Portail } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';

export default function Connexion({ portail }: { portail: Portail }) {
  const { dispatch } = useDemo();
  const navigate = useNavigate();
  const estEtab = portail === 'etablissement';

  const seConnecter = (e: FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'CONNEXION', portail });
    navigate(`/${portail}`);
  };

  return (
    <Card className="mx-auto max-w-md">
      <Pastille icone={estEtab ? School : HeartHandshake} ton={estEtab ? 'bleu' : 'vert'} taille="lg" />
      <h1 className="mt-4 font-titre text-2xl font-semibold text-bleu">{estEtab ? 'Espace établissement' : 'Espace parents'}</h1>
      <p className="mt-1 text-muted">Connexion de démonstration : aucun identifiant n’est vérifié.</p>
      <form onSubmit={seConnecter} className="mt-6 space-y-4">
        {estEtab && (
          <label className="block">
            <span className="font-medium">Établissement</span>
            <select className={CHAMP}>
              {etablissements.map((e) => (
                <option key={e.id}>{e.nom}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="font-medium">Identifiant</span>
          <input
            className={CHAMP}
            defaultValue={estEtab ? 'c.martin' : 'p.durand'}
          />
        </label>
        <label className="block">
          <span className="font-medium">Mot de passe</span>
          <input type="password" className={CHAMP} defaultValue="demo" />
        </label>
        <Button type="submit" className="w-full">
          Se connecter (démo)
        </Button>
      </form>
    </Card>
  );
}
