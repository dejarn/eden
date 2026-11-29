// Mes enfants — docs/frontend.md §7.4 b
import { CarteEnfant, heure } from '../../components/parent';
import { PageHeader } from '../../components/ui';
import { parentConnecteId } from '../../data/etablissements';
import { useDemo } from '../../store/DemoStore';
import { getEnfantsParent, getProchainRdvParent } from '../../store/selectors';
import { format, parseISO } from 'date-fns';

export default function MesEnfants() {
  const { state } = useDemo();
  const enfants = getEnfantsParent(state, parentConnecteId);

  return (
    <>
      <PageHeader surtitre="Espace parents" mascotte="communaute" titre="Mes enfants" sousTitre="Retrouvez le suivi de chacun de vos enfants." />
      <div className="grid gap-4 sm:grid-cols-2">
        {enfants.map((e) => {
          const rdv = getProchainRdvParent(state, parentConnecteId, e.id);
          return (
            <CarteEnfant
              key={e.id}
              eleve={e}
              extra={
                rdv && (
                  <p className="mt-1 text-sm text-muted">
                    Prochain rendez-vous : {format(parseISO(rdv.date), 'dd/MM/yyyy')} à {heure(rdv.date)}
                  </p>
                )
              }
            />
          );
        })}
      </div>
    </>
  );
}
