// Connexions simulées — docs/frontend.md §7.2
import type { FormEvent } from 'react';
import { HeartHandshake, School } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button, Card, Mascotte, Pastille } from '../../components/ui';
import { CHAMP_ETAB as CHAMP } from '../../components/ui/Overlay';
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
    <>
    <Mascotte pose="encouragement" taille={110} className="mx-auto mb-2" />
    <Card className="mx-auto max-w-md">
      <Pastille icone={estEtab ? School : HeartHandshake} ton={estEtab ? 'bleu' : 'vert'} taille="lg" />
      <h1 className="mt-4 font-titre text-[28px] font-bold text-encre">{estEtab ? 'Espace établissement' : 'Espace parents'}</h1>
      <p className="mt-1 text-muted">Connexion de démonstration : aucun identifiant n’est vérifié.</p>
      <form onSubmit={seConnecter} className="mt-6 space-y-4">
        {estEtab && (
          <label className="block">
            <span className="text-sm font-bold">Établissement</span>
            <select className={CHAMP}>
              {etablissements.map((e) => (
                <option key={e.id}>{e.nom}</option>
              ))}
            </select>
          </label>
        )}
        <label className="block">
          <span className="text-sm font-bold">Identifiant</span>
          <input
            className={CHAMP}
            defaultValue={estEtab ? 'c.martin' : 'p.durand'}
          />
        </label>
        <label className="block">
          <span className="text-sm font-bold">Mot de passe</span>
          <input type="password" className={CHAMP} defaultValue="demo" />
        </label>
        <Button type="submit" className="w-full">
          Se connecter (démo)
        </Button>
      </form>
    </Card>
    </>
  );
}
