// Prendre rendez-vous : professionnels — docs/frontend.md §7.4 f
import { useState, type ReactNode } from 'react';
import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { CalendarDays, Lightbulb, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BadgeTarif, FOCUS, ICONE_PARTENAIRE, Onglets, TitreSection, heure } from '../../components/parent';
import { Badge, Card, EmptyState, PageHeader, Pastille, classesBouton } from '../../components/ui';
import { parentConnecteId } from '../../data/etablissements';
import { LIBELLE_TYPE_PARTENAIRE, getPartenaire, partenaires } from '../../data/partenaires';
import { prochaineDisponibilite } from '../../domain/creneaux';
import type { Partenaire } from '../../domain/types';
import { useDemo } from '../../store/DemoStore';
import { getCreneauxPris, getDossier, getEleve, getRecommandationsParent } from '../../store/selectors';

type Filtre = 'tous' | Partenaire['type'];

const FILTRES: { id: Filtre; label: string }[] = [
  { id: 'tous', label: 'Tous' },
  { id: 'psychologue', label: 'Psychologue' },
  { id: 'mediateur', label: 'Médiateur' },
  { id: 'avocat', label: 'Avocat' },
  { id: 'medical', label: 'Médecin' },
];

export default function PrendreRdv() {
  const { state } = useDemo();
  const [type, setType] = useState<Filtre>('tous');
  const [zone, setZone] = useState('');
  const [gratuit, setGratuit] = useState(false);

  const recos = getRecommandationsParent(state, parentConnecteId);
  const reservables = partenaires.filter((p) => p.rdvEnLigne);
  const zones = [...new Set(reservables.map((p) => p.zone))];
  const liste = reservables.filter((p) => (type === 'tous' || p.type === type) && (!zone || p.zone === zone) && (!gratuit || p.gratuit));

  return (
    <div className="space-y-10">
      <PageHeader surtitre="Rendez-vous" mascotte="dialogue" titre="Prendre rendez-vous" sousTitre="Des professionnels pour accompagner votre enfant et votre famille." />

      {recos.length > 0 && (
        <section>
          <TitreSection icone={Lightbulb}>Recommandé par l’établissement</TitreSection>
          <div className="grid gap-4 md:grid-cols-2">
            {recos.map((r) => {
              const pro = getPartenaire(r.partenaireId);
              const eleve = getEleve(state, getDossier(state, r.dossierId)?.eleveId ?? '');
              if (!pro || !eleve) return null;
              return (
                <CarteProfessionnel
                  key={r.id}
                  pro={pro}
                  enfantId={eleve.id}
                  badge={
                    <Badge className="bg-pale text-lien">
                      <Lightbulb size={14} aria-hidden /> Recommandé pour {eleve.prenom}
                    </Badge>
                  }
                  message={r.message}
                />
              );
            })}
          </div>
        </section>
      )}

      <section className="space-y-6">
        <TitreSection icone={CalendarDays}>Tous les professionnels</TitreSection>
        <div className="space-y-4">
          <Onglets label="Type de professionnel" onglets={FILTRES} actif={type} onChange={setType} />
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2">
              <MapPin size={18} className="text-bleu" aria-hidden />
              <span className="sr-only">Zone</span>
              <select
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="min-h-11 rounded-full border-2 border-bleu-light bg-surface px-4 text-encre focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/30"
              >
                <option value="">Toutes les zones</option>
                {zones.map((z) => (
                  <option key={z}>{z}</option>
                ))}
              </select>
            </label>
            <label className="flex min-h-11 cursor-pointer items-center gap-2 font-medium">
              <input type="checkbox" checked={gratuit} onChange={(e) => setGratuit(e.target.checked)} className="h-5 w-5 accent-bleu" />
              Gratuit uniquement
            </label>
          </div>
        </div>
        {liste.length === 0 ? (
          <EmptyState message="Aucun professionnel ne correspond à ces critères." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {liste.map((p) => (
              <CarteProfessionnel key={p.id} pro={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function CarteProfessionnel({ pro, enfantId, badge, message }: { pro: Partenaire; enfantId?: string; badge?: ReactNode; message?: string }) {
  const { state } = useDemo();
  const dispo = prochaineDisponibilite(pro.id, getCreneauxPris(state, pro.id));
  const Icone = ICONE_PARTENAIRE[pro.type];

  return (
    <Card className="flex h-full flex-col">
      <div className="flex items-start gap-4">
        <Pastille icone={Icone} ton="bleu" taille="lg" />
        <div className="min-w-0 flex-1">
          {badge && <div className="mb-1">{badge}</div>}
          <p className="font-titre text-lg font-bold text-bleu">{pro.nom}</p>
          <p className="text-muted">
            {LIBELLE_TYPE_PARTENAIRE[pro.type]} · {pro.zone}
          </p>
        </div>
        <BadgeTarif gratuit={pro.gratuit} />
      </div>
      <p className="mt-3">{pro.description}</p>
      {message && <p className="mt-3 rounded-2xl bg-fond/60 px-4 py-3 italic">« {message} »</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        <p className="text-sm">
          {dispo ? (
            <>
              <span className="text-muted">Prochaine disponibilité :</span>{' '}
              <span className="font-bold">
                {format(parseISO(dispo), 'EEEE d MMMM', { locale: fr })} à {heure(dispo)}
              </span>
            </>
          ) : (
            <span className="text-muted">Pas de disponibilité dans les 30 jours</span>
          )}
        </p>
        <Link to={`/parent/rendez-vous/prendre/${pro.id}${enfantId ? `?enfant=${enfantId}` : ''}`} className={`${classesBouton('paulo', 'primary')} ${FOCUS}`}>
          Prendre rendez-vous
        </Link>
      </div>
    </Card>
  );
}
