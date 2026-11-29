// docs/frontend.md §7.3 b : alertes en tableau, la plus préoccupante en premier
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../components/dossier/badges';
import { EmptyState, FOCUS_VISIBLE, PageHeader } from '../../components/ui';
import { Cellule, FiltresPastilles, LigneCliquable, LigneVide, Tableau } from '../../components/ui/Tableau';
import { useDemo } from '../../store/DemoStore';
import { getAlertes, getEleve } from '../../store/selectors';

type Filtre = 'toutes' | 'eleve' | 'modere';
const COLONNES = ['Élève', 'Classe', 'Rôle', 'Préoccupation', 'Pourquoi', ''];

export default function Alertes() {
  const { state } = useDemo();
  const navigate = useNavigate();
  const [filtre, setFiltre] = useState<Filtre>('toutes');
  const alertes = getAlertes(state);
  const visibles = alertes.filter((d) => filtre === 'toutes' || d.niveauRisque === filtre);

  return (
    <>
      <PageHeader surtitre="Espace établissement" titre="Alertes de risque" sousTitre="Dossiers dont le niveau de préoccupation est modéré ou élevé" />
      {alertes.length === 0 ? (
        <EmptyState message="Aucune alerte en cours. Bonne nouvelle !" />
      ) : (
        <>
          <div className="mb-4">
            <FiltresPastilles
              label="Filtrer les alertes"
              actif={filtre}
              onChange={setFiltre}
              options={[
                { id: 'toutes', label: 'Toutes', compte: alertes.length },
                { id: 'eleve', label: 'Préoccupation élevée', compte: alertes.filter((d) => d.niveauRisque === 'eleve').length },
                { id: 'modere', label: 'Préoccupation modérée', compte: alertes.filter((d) => d.niveauRisque === 'modere').length },
              ]}
            />
          </div>
          <Tableau label="Alertes de risque" colonnes={COLONNES}>
            {visibles.length === 0 ? (
              <LigneVide colonnes={COLONNES.length} message="Aucune alerte de ce niveau." />
            ) : (
              visibles.map((d) => {
                const e = getEleve(state, d.eleveId)!;
                const lien = `/etablissement/dossiers/${d.id}/actions`;
                return (
                  <LigneCliquable key={d.id} onOuvrir={() => navigate(lien)}>
                    <Cellule>
                      <Link to={lien} onClick={(ev) => ev.stopPropagation()} className={`whitespace-nowrap rounded font-bold hover:text-lien hover:underline ${FOCUS_VISIBLE}`}>
                        {e.prenom} {e.nom}
                      </Link>
                    </Cellule>
                    <Cellule>{e.classe}</Cellule>
                    <Cellule>
                      <RoleBadge role={d.role} />
                    </Cellule>
                    <Cellule>
                      <RisqueBadge niveau={d.niveauRisque} />
                    </Cellule>
                    <Cellule className="text-sm">
                      <ul className="list-inside list-disc">
                        {d.raisonsRisque.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </Cellule>
                    <Cellule className="whitespace-nowrap text-sm font-bold text-lien">Actions recommandées →</Cellule>
                  </LigneCliquable>
                );
              })
            )}
          </Tableau>
        </>
      )}
    </>
  );
}
