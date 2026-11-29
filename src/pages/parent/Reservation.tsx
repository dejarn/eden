// Réservation d'un créneau — docs/frontend.md §7.4 g
// 1. Créneau (vue semaine) → 2. Pour qui et pourquoi → 3. Récapitulatif → 4. Confirmation
import { useState } from 'react';
import { addDays, format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';
import { CalendarCheck, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { BadgeTarif, ChoixEnfant, FOCUS, ICONE_PARTENAIRE, heure } from '../../components/parent';
import { Button, Card, Encart, EmptyState, Mascotte, PageHeader, Pastille, classesBouton } from '../../components/ui';
import { parentConnecteId } from '../../data/etablissements';
import { LIBELLE_TYPE_PARTENAIRE, getPartenaire } from '../../data/partenaires';
import { creneauxDisponibles } from '../../domain/creneaux';
import { useDemo } from '../../store/DemoStore';
import { getCreneauxPris, getEnfantsParent } from '../../store/selectors';

const MOTIFS = ['Première consultation', 'Suivi', 'Conseil aux parents', 'Urgence ressentie'];
const ETAPES = ['Créneau', 'Pour qui', 'Récapitulatif'];
const NB_FENETRES = 5; // environ 5 semaines de réservation

/** Les 6 jours ouvrés (dimanche exclu) d’une fenêtre de 7 jours à partir d’aujourd’hui. */
const joursFenetre = (index: number) =>
  Array.from({ length: 7 }, (_, i) => addDays(new Date(), index * 7 + i)).filter((j) => j.getDay() !== 0);

export default function Reservation() {
  const { partenaireId = '' } = useParams();
  const [params] = useSearchParams();
  const { state, dispatch } = useDemo();
  const pro = getPartenaire(partenaireId);
  const enfants = getEnfantsParent(state, parentConnecteId);

  const [etape, setEtape] = useState(1);
  const [creneau, setCreneau] = useState<string>();
  const [jourChoisi, setJourChoisi] = useState<number>();
  const [enfantId, setEnfantId] = useState<string | undefined>(params.get('enfant') ?? (enfants.length === 1 ? enfants[0].id : undefined));
  const [motif, setMotif] = useState(MOTIFS[0]);
  const [note, setNote] = useState('');

  // On ouvre l’agenda sur la première fenêtre qui a des créneaux libres
  const [semaine, setSemaine] = useState(() => {
    if (!pro) return 0;
    const pris = getCreneauxPris(state, pro.id);
    for (let i = 0; i < NB_FENETRES; i++) {
      if (joursFenetre(i).some((j) => creneauxDisponibles(pro.id, j, pris).length > 0)) return i;
    }
    return 0;
  });

  if (!pro || !pro.rdvEnLigne) return <EmptyState message="Ce professionnel ne propose pas de rendez-vous en ligne." />;

  const Icone = ICONE_PARTENAIRE[pro.type];
  const enfant = enfants.find((e) => e.id === enfantId);
  const pris = getCreneauxPris(state, pro.id);
  const jours = joursFenetre(semaine);
  const libresParJour = jours.map((j) => creneauxDisponibles(pro.id, j, pris));
  // Mobile : jour choisi, sinon le premier jour qui a des créneaux
  const jourMobile = jourChoisi !== undefined && libresParJour[jourChoisi]?.length ? jourChoisi : libresParJour.findIndex((l) => l.length > 0);

  const boutonCreneau = (c: string) => {
    const choisi = creneau === c;
    return (
      <button
        key={c}
        onClick={() => setCreneau(c)}
        aria-pressed={choisi}
        aria-label={`${format(parseISO(c), 'EEEE d MMMM', { locale: fr })} à ${heure(c)}`}
        className={`min-h-11 rounded-full px-2 font-bold transition duration-150 ${FOCUS} ${
          choisi ? 'bg-sky text-encre ring-2 ring-inset ring-encre' : 'bg-white text-encre ring-[1.5px] ring-inset ring-slate-400 hover:bg-pale'
        }`}
      >
        {heure(c)}
      </button>
    );
  };

  const confirmer = () => {
    if (!creneau || !enfantId) return;
    dispatch({
      type: 'PRENDRE_RDV_PRO',
      rdv: { id: `rp-${Date.now()}`, parentId: parentConnecteId, eleveId: enfantId, partenaireId: pro.id, date: creneau, motif, note: note || undefined, statut: 'confirme' },
    });
    setEtape(4);
  };

  const enTete = (
    <Card className="flex flex-wrap items-center gap-4">
      <Pastille icone={Icone} ton="bleu" taille="lg" />
      <div className="min-w-0 flex-1">
        <p className="font-titre text-xl font-bold text-bleu">{pro.nom}</p>
        <p className="text-muted">
          {LIBELLE_TYPE_PARTENAIRE[pro.type]} · {pro.zone}
        </p>
        <p className="mt-1">{pro.description}</p>
        {pro.adresse && (
          <p className="mt-1 flex items-center gap-1 text-muted">
            <MapPin size={16} aria-hidden /> {pro.adresse}
          </p>
        )}
      </div>
      <BadgeTarif gratuit={pro.gratuit} />
    </Card>
  );

  // 4. Confirmation
  if (etape === 4 && creneau && enfant) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <Mascotte pose="reussite" taille={120} className="mx-auto" />
        <Encart ton="positif" icone={CalendarCheck} titre="Votre rendez-vous est confirmé">
          <p>
            {pro.nom}, le {format(parseISO(creneau), 'EEEE d MMMM', { locale: fr })} à {heure(creneau)}, pour {enfant.prenom}.
          </p>
          {pro.adresse && <p className="text-muted">{pro.adresse}</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <Link to="/parent/rendez-vous" className={classesBouton('paulo', 'secondary')}>
              Voir mes rendez-vous
            </Link>
            <Link to={`/parent/enfants/${enfant.id}`} className={classesBouton('paulo', 'ghost')}>
              Fiche de {enfant.prenom}
            </Link>
          </div>
        </Encart>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader surtitre="Rendez-vous" mascotte="tablette" titre="Prendre rendez-vous" />
      {enTete}

      {/* Progression */}
      <ol className="flex flex-wrap gap-2" aria-label="Étapes">
        {ETAPES.map((libelle, i) => {
          const n = i + 1;
          const etat = n < etape ? 'fait' : n === etape ? 'actif' : 'avenir';
          return (
            <li
              key={libelle}
              aria-current={etat === 'actif' ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium ${
                etat === 'actif' ? 'bg-bleu text-white' : etat === 'fait' ? 'bg-bleu-light text-bleu' : 'bg-surface text-muted'
              }`}
            >
              <span className="font-titre">{n}</span> {libelle}
            </li>
          );
        })}
      </ol>

      {/* 1. Créneau */}
      {etape === 1 && (
        <Card>
          <div className="mb-4 flex items-center justify-between gap-2">
            <button
              onClick={() => {
                setSemaine(semaine - 1);
                setJourChoisi(undefined);
              }}
              disabled={semaine === 0}
              aria-label="Jours précédents"
              className={`flex h-11 w-11 items-center justify-center rounded-full text-bleu hover:bg-bleu-light disabled:opacity-30 ${FOCUS}`}
            >
              <ChevronLeft aria-hidden />
            </button>
            <p className="font-titre text-lg font-bold text-bleu">
              Du {format(jours[0], 'd MMMM', { locale: fr })} au {format(jours[jours.length - 1], 'd MMMM', { locale: fr })}
            </p>
            <button
              onClick={() => {
                setSemaine(semaine + 1);
                setJourChoisi(undefined);
              }}
              disabled={semaine >= NB_FENETRES - 1}
              aria-label="Jours suivants"
              className={`flex h-11 w-11 items-center justify-center rounded-full text-bleu hover:bg-bleu-light disabled:opacity-30 ${FOCUS}`}
            >
              <ChevronRight aria-hidden />
            </button>
          </div>

          {/* Ordinateur : jours en colonnes */}
          <div className="hidden grid-cols-6 gap-2 md:grid">
            {jours.map((jour, i) => (
              <div key={jour.toISOString()} className="flex flex-col gap-2">
                <div className={`rounded-2xl px-2 py-2 text-center ${libresParJour[i].length ? 'bg-bleu-light text-bleu' : 'bg-fond text-muted'}`}>
                  <p className="text-sm font-medium capitalize">{format(jour, 'EEE', { locale: fr })}</p>
                  <p className="font-titre font-bold">{format(jour, 'd MMM', { locale: fr })}</p>
                </div>
                {libresParJour[i].length === 0 ? (
                  <p className="py-2 text-center text-sm text-muted">Aucun créneau</p>
                ) : (
                  libresParJour[i].map((c) => boutonCreneau(c))
                )}
              </div>
            ))}
          </div>

          {/* Mobile : choix du jour, puis créneaux du jour */}
          <div className="md:hidden">
            <div className="grid grid-cols-6 gap-1" role="radiogroup" aria-label="Jour">
              {jours.map((jour, i) => {
                const actif = i === jourMobile;
                const vide = libresParJour[i].length === 0;
                return (
                  <button
                    key={jour.toISOString()}
                    role="radio"
                    aria-checked={actif}
                    disabled={vide}
                    onClick={() => setJourChoisi(i)}
                    className={`flex min-h-14 flex-col items-center justify-center rounded-2xl text-center transition duration-150 disabled:opacity-40 ${FOCUS} ${
                      actif ? 'bg-bleu text-white' : vide ? 'bg-fond text-muted' : 'bg-bleu-light text-bleu'
                    }`}
                  >
                    <span className="text-xs font-medium capitalize">{format(jour, 'EEE', { locale: fr })}</span>
                    <span className="font-titre text-lg font-bold leading-tight">{format(jour, 'd')}</span>
                  </button>
                );
              })}
            </div>
            {jourMobile >= 0 ? (
              <>
                <p className="mb-2 mt-4 font-bold capitalize">{format(jours[jourMobile], 'EEEE d MMMM', { locale: fr })}</p>
                <div className="grid grid-cols-3 gap-2">{libresParJour[jourMobile].map((c) => boutonCreneau(c))}</div>
              </>
            ) : (
              <p className="mt-4 text-center text-muted">Aucun créneau sur ces jours. Essayez les jours suivants.</p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-muted">
              {creneau ? (
                <>
                  Créneau choisi :{' '}
                  <span className="font-bold text-encre">
                    {format(parseISO(creneau), 'EEEE d MMMM', { locale: fr })} à {heure(creneau)}
                  </span>
                </>
              ) : (
                'Choisissez un créneau.'
              )}
            </p>
            <Button disabled={!creneau} onClick={() => setEtape(2)}>
              Continuer
            </Button>
          </div>
        </Card>
      )}

      {/* 2. Pour qui et pourquoi */}
      {etape === 2 && (
        <Card className="space-y-6">
          <fieldset>
            <legend className="mb-3 font-titre text-lg font-bold text-bleu">Pour quel enfant ?</legend>
            <ChoixEnfant enfants={enfants} valeur={enfantId} onChange={setEnfantId} />
          </fieldset>
          <fieldset>
            <legend className="mb-3 font-titre text-lg font-bold text-bleu">Motif du rendez-vous</legend>
            <div className="flex flex-wrap gap-2">
              {MOTIFS.map((m) => (
                <label
                  key={m}
                  className={`flex min-h-11 cursor-pointer items-center rounded-full px-5 font-medium transition duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-bleu ${
                    motif === m ? 'bg-bleu text-white' : 'bg-fond text-bleu hover:bg-bleu-light'
                  }`}
                >
                  <input type="radio" name="motif" value={m} checked={motif === m} onChange={() => setMotif(m)} className="sr-only" />
                  {m}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block">
            <span className="font-titre text-lg font-bold text-bleu">Note pour le professionnel (facultatif)</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-2 w-full rounded-2xl border-2 border-bleu-light bg-surface px-4 py-3 text-encre focus:border-bleu focus:outline-none focus:ring-2 focus:ring-bleu/30"
              placeholder="Ce que vous souhaitez lui dire avant le rendez-vous"
            />
          </label>
          <div className="flex flex-wrap justify-between gap-3">
            <Button variant="ghost" onClick={() => setEtape(1)}>
              <ChevronLeft size={18} aria-hidden /> Retour
            </Button>
            <Button disabled={!enfantId} onClick={() => setEtape(3)}>
              Continuer
            </Button>
          </div>
        </Card>
      )}

      {/* 3. Récapitulatif */}
      {etape === 3 && creneau && enfant && (
        <Card className="space-y-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            {[
              ['Professionnel', `${pro.nom} (${LIBELLE_TYPE_PARTENAIRE[pro.type]})`],
              ['Adresse', pro.adresse ?? pro.zone],
              ['Date et heure', `${format(parseISO(creneau), 'EEEE d MMMM yyyy', { locale: fr })} à ${heure(creneau)}`],
              ['Pour', `${enfant.prenom} (${enfant.classe})`],
              ['Motif', motif],
              ...(note ? [['Note', note]] : []),
            ].map(([titre, valeur]) => (
              <div key={titre} className="rounded-2xl bg-fond/60 px-4 py-3">
                <dt className="text-sm text-muted">{titre}</dt>
                <dd className="font-bold first-letter:uppercase">{valeur}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap justify-between gap-3">
            <Button variant="ghost" onClick={() => setEtape(2)}>
              <ChevronLeft size={18} aria-hidden /> Retour
            </Button>
            <Button onClick={confirmer}>
              <CalendarCheck size={20} aria-hidden /> Confirmer le rendez-vous
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
