// docs/frontend.md §7.4 a
import { Link } from 'react-router-dom';
import { AConstruire, Card, PageHeader } from '../../components/ui';
import { parentConnecteId, parents } from '../../data/etablissements';
import { libelleParent } from '../../domain/risque';
import { useDemo } from '../../store/DemoStore';
import { getDossierEnfant, getEnfantsParent } from '../../store/selectors';

export default function AccueilParent() {
  const { state } = useDemo();
  const parent = parents.find((p) => p.id === parentConnecteId)!;
  const enfants = getEnfantsParent(state, parentConnecteId);

  return (
    <>
      <PageHeader titre={`Bonjour ${parent.civilite} ${parent.nom}`} sousTitre="Nous sommes là pour vous accompagner." />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {enfants.map((e) => {
          const d = getDossierEnfant(state, e.id);
          return (
            <Link key={e.id} to={`/parent/enfant/${e.id}`}>
              <Card className="transition hover:border-secondary">
                <p className="text-lg font-semibold">{e.prenom}</p>
                <p className="text-sm text-muted">{e.classe}</p>
                {d && <p className="mt-2 text-sm text-secondary">{libelleParent(d.niveauRisque)}</p>}
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Link to={`/parent/enfant/${enfants[0]?.id}/signaler`} className="rounded-xl bg-secondary px-4 py-3 text-center font-medium text-white">
          Signaler un fait
        </Link>
        <Link to="/parent/quiz" className="rounded-xl bg-white px-4 py-3 text-center font-medium text-secondary shadow-sm">
          Faire le point avec le quiz
        </Link>
        <Link to="/parent/ressources" className="rounded-xl bg-white px-4 py-3 text-center font-medium text-secondary shadow-sm">
          Je m’inquiète : que faire ?
        </Link>
      </div>

      <AConstruire reference="§7.4 a" items={['Prochain RDV', 'Rappels visibles par la famille', 'Encart « Besoin d’aide immédiate ? 3018 »']} />
    </>
  );
}
