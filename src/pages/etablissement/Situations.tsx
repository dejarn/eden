// docs/frontend.md §7.3 c
import { format, parseISO } from 'date-fns';
import { Link } from 'react-router-dom';
import { RisqueBadge, RoleBadge } from '../../components/dossier/badges';
import { Badge, Card, PageHeader } from '../../components/ui';
import type { Situation } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getDossiersSituation, getEleve } from '../../store/selectors';

const LIBELLE_STATUT: Record<Situation['statut'], string> = {
  ouverte: 'Ouverte',
  en_suivi: 'En suivi',
  cloturee: 'Clôturée',
};

export default function Situations() {
  const { state } = useDemo();

  return (
    <>
      <PageHeader surtitre="Espace établissement" titre="Situations" sousTitre="Chaque situation relie les dossiers des élèves concernés" />
      <div className="space-y-4">
        {state.situations.map((s) => (
          <Card key={s.id}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-titre text-xl font-bold md:text-2xl">{s.titre}</h2>
              <div className="flex items-center gap-2 text-sm text-muted">
                Ouverte le {format(parseISO(s.dateOuverture), 'dd/MM/yyyy')}
                <Badge className="bg-slate-100 text-slate-700">{LIBELLE_STATUT[s.statut]}</Badge>
              </div>
            </div>
            <ul className="mt-3 divide-y divide-ligne">
              {getDossiersSituation(state, s.id).map((d) => {
                const e = getEleve(state, d.eleveId)!;
                return (
                  <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 py-2">
                    <Link to={`/etablissement/dossiers/${d.id}`} className="font-medium hover:text-primary">
                      {e.prenom} {e.nom} · {e.classe}
                    </Link>
                    <div className="flex gap-2">
                      <RoleBadge role={d.role} />
                      <RisqueBadge niveau={d.niveauRisque} />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
