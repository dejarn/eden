// Connexions simulées — docs/frontend.md §7.2
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../../components/ui';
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
      <h1 className="text-xl font-semibold">{estEtab ? 'Espace établissement' : 'Espace parents'}</h1>
      <p className="mt-1 text-sm text-muted">Connexion de démonstration : aucun identifiant n’est vérifié.</p>
      <form onSubmit={seConnecter} className="mt-6 space-y-4">
        {estEtab && (
          <label className="block">
            <span className="text-sm font-medium">Établissement</span>
            <select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2">
              {etablissements.map((e) => (
                <option key={e.id}>{e.nom}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="text-sm font-medium">Identifiant</span>
          <input
            className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2"
            defaultValue={estEtab ? 'c.martin' : 'p.durand'}
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Mot de passe</span>
          <input type="password" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2" defaultValue="demo" />
        </label>
        <Button type="submit" variant={estEtab ? 'primary' : 'secondary'} className="w-full">
          Se connecter (démo)
        </Button>
      </form>
    </Card>
  );
}
