// docs/frontend.md §7.3 c : une situation relie les dossiers des élèves concernés ; un tableau par situation
import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Link, useNavigate } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../components/dossier/badges';
import { Badge, FOCUS_VISIBLE, PageHeader, TAG } from '../../components/ui';
import { Cellule, FiltresPastilles, LigneCliquable, Tableau } from '../../components/ui/Tableau';
import type { Situation } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getDossiersSituation, getEleve, getFaitsDossier } from '../../store/selectors';

const LIBELLE_STATUT: Record<Situation['statut'], string> = { ouverte: 'Ouverte', en_suivi: 'En suivi', cloturee: 'Clôturée' };
const STYLE_STATUT: Record<Situation['statut'], string> = { ouverte: TAG.navy, en_suivi: TAG.pale, cloturee: TAG.neutre };
const COLONNES = ['Élève', 'Classe', 'Rôle', 'Préoccupation', 'Faits consignés'];

type Filtre = 'toutes' | Situation['statut'];

export default function Situations() {
  const { state } = useDemo();
  const navigate = useNavigate();
  const [filtre, setFiltre] = useState<Filtre>('toutes');
  const compte = (s: Situation['statut']) => state.situations.filter((x) => x.statut === s).length;
  const visibles = state.situations.filter((s) => filtre === 'toutes' || s.statut === filtre);

  return (
    <>
      <PageHeader surtitre="Espace établissement" titre="Situations" sousTitre="Chaque situation relie les dossiers des élèves concernés" />
      <div className="mb-5">
        <FiltresPastilles
          label="Filtrer les situations"
          actif={filtre}
          onChange={setFiltre}
          options={[
            { id: 'toutes', label: 'Toutes', compte: state.situations.length },
            { id: 'ouverte', label: 'Ouvertes', compte: compte('ouverte') },
            { id: 'en_suivi', label: 'En suivi', compte: compte('en_suivi') },
            { id: 'cloturee', label: 'Clôturées', compte: compte('cloturee') },
          ]}
        />
      </div>
      <div className="space-y-8">
        {visibles.map((s) => (
          <section key={s.id} aria-labelledby={`sit-${s.id}`}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 id={`sit-${s.id}`} className="font-titre text-xl font-bold md:text-2xl">
                {s.titre}
              </h2>
              <div className="flex items-center gap-2 text-sm text-muted">
                Ouverte le {format(parseISO(s.dateOuverture), 'dd/MM/yyyy')}
                <Badge className={STYLE_STATUT[s.statut]}>{LIBELLE_STATUT[s.statut]}</Badge>
              </div>
            </div>
            <Tableau fixe label={`Élèves concernés : ${s.titre}`} colonnes={COLONNES}>
              {getDossiersSituation(state, s.id).map((d) => {
                const e = getEleve(state, d.eleveId)!;
                const lien = `/etablissement/dossiers/${d.id}`;
                const faits = getFaitsDossier(state, d.id);
                const aValider = faits.filter((f) => f.statut === 'a_valider').length;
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
                    <Cellule>
                      {faits.length}
                      {aValider > 0 && <span className="text-sm text-muted"> · dont {aValider} à valider</span>}
                    </Cellule>
                  </LigneCliquable>
                );
              })}
            </Tableau>
          </section>
        ))}
      </div>
    </>
  );
}
