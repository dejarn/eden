// Mes rendez-vous — docs/frontend.md §7.4 e
import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CarteRdv, Onglets } from '../../components/parent';
import { Button, EmptyState, PageHeader, classesBouton } from '../../components/ui';
import { parentConnecteId } from '../../data/etablissements';
import { useDemo } from '../../store/DemoStore';
import { getRdvParent, type RdvParent } from '../../store/selectors';

type Onglet = 'avenir' | 'passes' | 'annules';

const ONGLETS: { id: Onglet; label: string }[] = [
  { id: 'avenir', label: 'À venir' },
  { id: 'passes', label: 'Passés' },
  { id: 'annules', label: 'Annulés' },
];

const MESSAGE_VIDE: Record<Onglet, string> = {
  avenir: 'Aucun rendez-vous à venir.',
  passes: 'Aucun rendez-vous passé.',
  annules: 'Aucun rendez-vous annulé.',
};

export default function MesRendezVous() {
  const { state, dispatch } = useDemo();
  const [onglet, setOnglet] = useState<Onglet>('avenir');
  const [aAnnuler, setAAnnuler] = useState<string | null>(null);

  const maintenant = new Date().toISOString();
  const tous = getRdvParent(state, parentConnecteId);
  const filtres: Record<Onglet, RdvParent[]> = {
    avenir: tous.filter((r) => !r.annule && r.date >= maintenant),
    passes: tous.filter((r) => !r.annule && r.date < maintenant).reverse(),
    annules: tous.filter((r) => r.annule),
  };
  const liste = filtres[onglet];

  const actionsRdv = (r: RdvParent) => {
    if (onglet !== 'avenir' || r.origine !== 'professionnel') return undefined;
    if (aAnnuler === r.id) {
      return (
        <>
          <span className="flex items-center font-medium">Annuler ce rendez-vous ?</span>
          <Button
            variant="secondary"
            onClick={() => {
              dispatch({ type: 'ANNULER_RDV_PRO', id: r.id });
              setAAnnuler(null);
            }}
          >
            Oui, annuler
          </Button>
          <Button variant="ghost" onClick={() => setAAnnuler(null)}>
            Non, le garder
          </Button>
        </>
      );
    }
    return (
      <Button variant="ghost" onClick={() => setAAnnuler(r.id)}>
        Annuler le rendez-vous
      </Button>
    );
  };

  return (
    <>
      <PageHeader
        surtitre="Rendez-vous"
        mascotte="calendrier"
        titre="Mes rendez-vous"
        sousTitre="Avec l’établissement et avec les professionnels."
        actions={
          <Link to="/parent/rendez-vous/prendre" className={classesBouton('paulo', 'primary')}>
            <CalendarPlus size={20} aria-hidden /> Prendre rendez-vous
          </Link>
        }
      />
      <div className="space-y-6">
        <Onglets
          label="Filtrer les rendez-vous"
          onglets={ONGLETS.map((o) => ({ ...o, label: `${o.label} (${filtres[o.id].length})` }))}
          actif={onglet}
          onChange={setOnglet}
        />
        <div className="space-y-4" role="tabpanel">
          {liste.length === 0 ? <EmptyState message={MESSAGE_VIDE[onglet]} /> : liste.map((r) => <CarteRdv key={r.id} rdv={r} actions={actionsRdv(r)} />)}
        </div>
      </div>
    </>
  );
}
