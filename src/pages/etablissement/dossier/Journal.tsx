// Journal ⭐ vue de démo — docs/frontend.md §7.3 e
// Frise des faits, rendez-vous et actions ; faits « À valider » en tête ; ajout d'un fait ; notes internes.
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { format, parseISO, subDays } from 'date-fns';
import { CalendarDays, ClipboardCheck, Lock, MessageSquareWarning, Paperclip, Plus } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { VisibiliteTag } from '../../../components/dossier/badges';
import { Badge, Button, Card, EmptyState } from '../../../components/ui';
import { CHAMP_ETAB, Tiroir } from '../../../components/ui/Overlay';
import { utilisateurEtablissement } from '../../../data/etablissements';
import { LIBELLE_GRAVITE, LIBELLE_NATURE, LIBELLE_SOURCE, LIBELLE_STATUT_ACTION } from '../../../domain/libelles';
import type { Fait, NatureFait, SourceFait, Visibilite } from '../../../domain/types';
import { useDemo } from '../../../store/DemoStore';
import { getFaitsDossier } from '../../../store/selectors';
import { useDossierCourant } from './DossierLayout';

const MOI = `${utilisateurEtablissement.civilite} ${utilisateurEtablissement.nom}`;

const STYLE_GRAVITE: Record<1 | 2 | 3, string> = {
  1: 'bg-slate-100 text-slate-700',
  2: 'bg-niveau-modere-light text-niveau-modere',
  3: 'bg-alerte-light text-alerte',
};

type TypeEntree = 'tout' | 'fait' | 'rdv' | 'action';
interface Filtres {
  type: TypeEntree;
  nature: NatureFait | '';
  gravite: '' | '1' | '2' | '3';
  source: SourceFait | '';
  visibilite: Visibilite | '';
  periode: '' | '7' | '30' | '90';
}
const FILTRES_VIDES: Filtres = { type: 'tout', nature: '', gravite: '', source: '', visibilite: '', periode: '' };

type Entree =
  | { genre: 'fait'; date: string; fait: Fait }
  | { genre: 'rdv'; date: string; id: string; titre: string; detail: string; partage: boolean }
  | { genre: 'action'; date: string; id: string; titre: string; detail: string; partage: boolean };

export default function Journal() {
  const { dossier, eleve, notifier } = useDossierCourant();
  const { state, dispatch } = useDemo();
  const [filtres, setFiltres] = useState<Filtres>(FILTRES_VIDES);
  // ?ajouter=1 ouvre le formulaire d'ajout de fait ; ?note=1 amène au champ de note interne (lien « Ajouter une note » de la synthèse)
  const [params, setParams] = useSearchParams();
  const formulaireOuvert = params.get('ajouter') === '1';
  const setFormulaireOuvert = (ouvert: boolean) => setParams(ouvert ? { ajouter: '1' } : {}, { replace: true });
  const allerALaNote = params.get('note') === '1';

  const faits = getFaitsDossier(state, dossier.id);
  const aValider = faits.filter((f) => f.statut === 'a_valider');
  const notes = state.notes.filter((n) => n.dossierId === dossier.id);

  // --- Frise : faits validés + rendez-vous + actions du plan
  const filtreFaitsActif = filtres.nature || filtres.gravite || filtres.source || filtres.visibilite;
  const limite = filtres.periode ? subDays(new Date(), Number(filtres.periode)).toISOString() : '';
  const entrees: Entree[] = [
    ...faits
      .filter((f) => f.statut === 'valide')
      .filter((f) => (!filtres.nature || f.nature === filtres.nature) && (!filtres.gravite || f.gravite === Number(filtres.gravite)))
      .filter((f) => (!filtres.source || f.source === filtres.source) && (!filtres.visibilite || f.visibilite === filtres.visibilite))
      .map((f): Entree => ({ genre: 'fait', date: f.date, fait: f })),
    ...(filtreFaitsActif
      ? []
      : state.rendezVous
          .filter((r) => r.dossierId === dossier.id)
          .map((r): Entree => ({ genre: 'rdv', date: r.date, id: r.id, titre: 'Rendez-vous', detail: r.participants.join(', '), partage: r.partageFamille }))),
    ...(filtreFaitsActif
      ? []
      : state.actions
          .filter((a) => a.dossierId === dossier.id && a.statut !== 'suggeree')
          .map((a): Entree => ({ genre: 'action', date: a.echeance, id: a.id, titre: a.libelle, detail: `${LIBELLE_STATUT_ACTION[a.statut]} · ${a.responsable}`, partage: a.partageFamille }))),
  ]
    .filter((e) => filtres.type === 'tout' || e.genre === filtres.type)
    .filter((e) => !limite || e.date >= limite)
    .sort((a, b) => b.date.localeCompare(a.date));

  const maj = <K extends keyof Filtres>(cle: K, valeur: Filtres[K]) => setFiltres((f) => ({ ...f, [cle]: valeur }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-titre text-xl font-bold md:text-2xl">Journal de {eleve.prenom}</h2>
        {/* Secondaire tant qu'il reste des signalements : l'action principale est alors « Valider » */}
        <Button variant={aValider.length ? 'secondary' : 'primary'} onClick={() => setFormulaireOuvert(true)}>
          <Plus size={18} aria-hidden /> Ajouter un fait
        </Button>
      </div>

      {/* Faits signalés par la famille, à valider */}
      {aValider.length > 0 && (
        <section aria-labelledby="a-valider">
          <h3 id="a-valider" className="mb-3 flex items-center gap-2 font-bold text-encre">
            <MessageSquareWarning size={18} aria-hidden /> À valider ({aValider.length})
          </h3>
          <div className="space-y-3">
            {aValider.map((f) => (
              <FaitCard key={f.id} fait={f} miseEnAvant>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    onClick={() => {
                      dispatch({ type: 'VALIDER_FAIT', id: f.id });
                      notifier('Fait validé : la famille le voit comme « Pris en compte ».');
                    }}
                  >
                    Valider
                  </Button>
                  <Button variant="outline" onClick={() => notifier(`Demande de précisions envoyée à ${f.auteurSaisie}.`)}>
                    Demander des précisions
                  </Button>
                </div>
              </FaitCard>
            ))}
          </div>
        </section>
      )}

      {/* Filtres */}
      <section aria-label="Filtres du journal" className="flex flex-wrap items-end gap-3">
        <Filtre label="Afficher" valeur={filtres.type} onChange={(v) => maj('type', v as TypeEntree)} options={[['tout', 'Tout'], ['fait', 'Faits'], ['rdv', 'Rendez-vous'], ['action', 'Actions']]} />
        <Filtre label="Nature" valeur={filtres.nature} onChange={(v) => maj('nature', v as NatureFait | '')} options={[['', 'Toutes'], ...Object.entries(LIBELLE_NATURE)]} />
        <Filtre label="Gravité" valeur={filtres.gravite} onChange={(v) => maj('gravite', v as Filtres['gravite'])} options={[['', 'Toutes'], ...([1, 2, 3] as const).map((g) => [String(g), LIBELLE_GRAVITE[g].libelle] as [string, string])]} />
        <Filtre label="Source" valeur={filtres.source} onChange={(v) => maj('source', v as SourceFait | '')} options={[['', 'Toutes'], ...Object.entries(LIBELLE_SOURCE)]} />
        <Filtre label="Visibilité" valeur={filtres.visibilite} onChange={(v) => maj('visibilite', v as Visibilite | '')} options={[['', 'Toutes'], ['interne', 'Interne'], ['partage', 'Partagé avec la famille']]} />
        <Filtre label="Période" valeur={filtres.periode} onChange={(v) => maj('periode', v as Filtres['periode'])} options={[['', 'Tout'], ['7', '7 derniers jours'], ['30', '30 derniers jours'], ['90', '90 derniers jours']]} />
        {JSON.stringify(filtres) !== JSON.stringify(FILTRES_VIDES) && (
          <Button variant="ghost" onClick={() => setFiltres(FILTRES_VIDES)}>
            Effacer les filtres
          </Button>
        )}
      </section>

      {/* Frise */}
      {entrees.length === 0 ? (
        <EmptyState message="Aucun élément ne correspond à ces filtres." />
      ) : (
        <ol className="relative space-y-4 border-l-2 border-slate-200 pl-6">
          {entrees.map((e) => (
            <li key={e.genre === 'fait' ? e.fait.id : e.id} className="relative">
              <span className="absolute -left-[2.15rem] top-4 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-slate-600">
                {e.genre === 'fait' ? <MessageSquareWarning size={14} aria-hidden /> : e.genre === 'rdv' ? <CalendarDays size={14} aria-hidden /> : <ClipboardCheck size={14} aria-hidden />}
              </span>
              {e.genre === 'fait' ? (
                <FaitCard fait={e.fait} />
              ) : (
                <Card className="py-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium">{format(parseISO(e.date), 'dd/MM/yyyy HH:mm')}</span>
                    <Badge className="bg-slate-100 text-slate-700">{e.genre === 'rdv' ? 'Rendez-vous' : 'Action du plan'}</Badge>
                    <VisibiliteTag visibilite={e.partage ? 'partage' : 'interne'} />
                    {e.date > new Date().toISOString() && <Badge className="bg-primary-light text-primary">À venir</Badge>}
                  </div>
                  <p className="mt-1 font-medium">{e.titre}</p>
                  <p className="text-sm text-muted">{e.detail}</p>
                </Card>
              )}
            </li>
          ))}
        </ol>
      )}

      <NotesInternes dossierId={dossier.id} notes={notes} focus={allerALaNote} onFocused={() => setParams({}, { replace: true })} />

      <Tiroir ouvert={formulaireOuvert} titre={`Ajouter un fait : ${eleve.prenom}`} onClose={() => setFormulaireOuvert(false)}>
        <FormulaireFait
          dossierId={dossier.id}
          onEnregistre={() => {
            setFormulaireOuvert(false);
            notifier('Fait ajouté au journal.');
          }}
        />
      </Tiroir>
    </div>
  );
}

// ---------------------------------------------------------------- Composants

function Filtre({ label, valeur, onChange, options }: { label: string; valeur: string; onChange: (v: string) => void; options: [string, string][] }) {
  return (
    <label className="text-sm">
      <span className="font-medium text-slate-600">{label}</span>
      <select value={valeur} onChange={(e) => onChange(e.target.value)} className={`${CHAMP_ETAB} py-1.5`}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

function FaitCard({ fait, miseEnAvant, children }: { fait: Fait; miseEnAvant?: boolean; children?: ReactNode }) {
  return (
    <Card className={miseEnAvant ? 'border-2 border-sky-dark bg-survol md:border-sky-dark' : 'py-4'}>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium">{format(parseISO(fait.date), 'dd/MM/yyyy HH:mm')}</span>
        <span className="text-muted">· {fait.lieu}</span>
        <Badge className="bg-slate-100 text-slate-700">{LIBELLE_NATURE[fait.nature]}</Badge>
        <Badge className={STYLE_GRAVITE[fait.gravite]}>Gravité : {LIBELLE_GRAVITE[fait.gravite].libelle.toLowerCase()}</Badge>
        <VisibiliteTag visibilite={fait.visibilite} />
        {fait.statut === 'a_valider' && <Badge className="border-2 border-encre bg-transparent py-0 text-encre">Signalé par la famille · à valider</Badge>}
      </div>
      <p className="mt-2">{fait.description}</p>
      <p className="mt-1 text-sm text-muted">
        Source : {LIBELLE_SOURCE[fait.source]} · Saisi par {fait.auteurSaisie}
        {fait.temoins?.length ? ` · Témoins : ${fait.temoins.join(', ')}` : ''}
      </p>
      {fait.piecesJointes?.map((p) => (
        <p key={p.nom} className="mt-1 flex items-center gap-1 text-sm text-primary">
          <Paperclip size={14} aria-hidden /> {p.nom}
        </p>
      ))}
      {children}
    </Card>
  );
}

function NotesInternes({
  dossierId,
  notes,
  focus,
  onFocused,
}: {
  dossierId: string;
  notes: { id: string; date: string; auteur: string; texte: string }[];
  focus?: boolean;
  onFocused?: () => void;
}) {
  const { dispatch } = useDemo();
  const [texte, setTexte] = useState('');
  const champ = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (!focus || !champ.current) return;
    champ.current.scrollIntoView({ block: 'center' });
    champ.current.focus({ preventScroll: true });
    onFocused?.();
  }, [focus]);
  const ajouter = (e: FormEvent) => {
    e.preventDefault();
    if (!texte.trim()) return;
    dispatch({ type: 'AJOUTER_NOTE', note: { id: `n-${Date.now()}`, dossierId, date: new Date().toISOString(), auteur: MOI, texte: texte.trim() } });
    setTexte('');
  };
  return (
    <section aria-labelledby="notes-internes" className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
      <h3 id="notes-internes" className="flex items-center gap-2 font-bold">
        <Lock size={18} aria-hidden /> Notes internes
      </h3>
      <p className="text-sm text-muted">Jamais partagées avec la famille.</p>
      <ul className="mt-3 space-y-2">
        {notes.map((n) => (
          <li key={n.id} className="rounded-xl bg-white px-4 py-3">
            <p>{n.texte}</p>
            <p className="mt-1 text-sm text-muted">
              {n.auteur} · {format(parseISO(n.date), 'dd/MM/yyyy')}
            </p>
          </li>
        ))}
      </ul>
      <form onSubmit={ajouter} className="mt-3 flex flex-wrap items-end gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Nouvelle note interne</span>
          <textarea ref={champ} value={texte} onChange={(e) => setTexte(e.target.value)} rows={2} placeholder="Ajouter une note interne…" className={CHAMP_ETAB} />
        </label>
        <Button type="submit" variant="outline" disabled={!texte.trim()}>
          Ajouter la note
        </Button>
      </form>
    </section>
  );
}

function FormulaireFait({ dossierId, onEnregistre }: { dossierId: string; onEnregistre: () => void }) {
  const { dispatch } = useDemo();
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd'T'HH:mm"));
  const [lieu, setLieu] = useState('');
  const [nature, setNature] = useState<NatureFait>('verbal');
  const [gravite, setGravite] = useState<1 | 2 | 3>(1);
  const [description, setDescription] = useState('');
  const [source, setSource] = useState<SourceFait>('personnel');
  const [temoins, setTemoins] = useState('');
  const [pieceJointe, setPieceJointe] = useState(false);
  const [visibilite, setVisibilite] = useState<Visibilite>('interne');

  const enregistrer = (e: FormEvent) => {
    e.preventDefault();
    dispatch({
      type: 'AJOUTER_FAIT',
      fait: {
        id: `f-${Date.now()}`,
        dossierId,
        date: new Date(date).toISOString(),
        lieu: lieu.trim(),
        nature,
        gravite,
        description: description.trim(),
        source,
        temoins: temoins.trim() ? temoins.split(',').map((t) => t.trim()).filter(Boolean) : undefined,
        piecesJointes: pieceJointe ? [{ nom: 'piece-jointe.pdf', type: 'pdf' }] : undefined,
        visibilite,
        statut: 'valide',
        auteurSaisie: MOI,
      },
    });
    onEnregistre();
  };

  return (
    <form onSubmit={enregistrer} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-medium">Date et heure</span>
          <input type="datetime-local" required value={date} onChange={(e) => setDate(e.target.value)} className={CHAMP_ETAB} />
        </label>
        <label className="block">
          <span className="font-medium">Lieu</span>
          <input required value={lieu} onChange={(e) => setLieu(e.target.value)} placeholder="Cour, cantine, en ligne…" className={CHAMP_ETAB} />
        </label>
      </div>

      <label className="block">
        <span className="font-medium">Nature</span>
        <select value={nature} onChange={(e) => setNature(e.target.value as NatureFait)} className={CHAMP_ETAB}>
          {Object.entries(LIBELLE_NATURE).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className="font-medium">Gravité</legend>
        <div className="mt-1 space-y-2">
          {([1, 2, 3] as const).map((g) => (
            <label key={g} className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 ${gravite === g ? 'border-primary bg-primary-light' : 'border-slate-200'}`}>
              <input type="radio" name="gravite" checked={gravite === g} onChange={() => setGravite(g)} className="mt-1 accent-primary" />
              <span>
                <span className="font-medium">{LIBELLE_GRAVITE[g].libelle}</span>
                <span className="block text-sm text-muted">{LIBELLE_GRAVITE[g].aide}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="font-medium">Description factuelle</span>
        <span className="block text-sm text-muted">Décrivez ce qui a été vu ou entendu, sans interprétation.</span>
        <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className={CHAMP_ETAB} />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="font-medium">Source</span>
          <select value={source} onChange={(e) => setSource(e.target.value as SourceFait)} className={CHAMP_ETAB}>
            {Object.entries(LIBELLE_SOURCE).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="font-medium">Témoins (facultatif)</span>
          <input value={temoins} onChange={(e) => setTemoins(e.target.value)} placeholder="Séparés par des virgules" className={CHAMP_ETAB} />
        </label>
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" checked={pieceJointe} onChange={(e) => setPieceJointe(e.target.checked)} className="accent-primary" />
        Joindre une pièce (simulé)
      </label>

      <fieldset>
        <legend className="font-medium">Visibilité</legend>
        <div className="mt-1 flex flex-wrap gap-4">
          <label className="flex items-center gap-2">
            <input type="radio" name="visibilite" checked={visibilite === 'interne'} onChange={() => setVisibilite('interne')} className="accent-primary" />
            Interne
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="visibilite" checked={visibilite === 'partage'} onChange={() => setVisibilite('partage')} className="accent-primary" />
            Partagé avec la famille
          </label>
        </div>
      </fieldset>

      <div className="flex justify-end gap-2 border-t border-slate-200 pt-4">
        <Button type="submit">Enregistrer le fait</Button>
      </div>
    </form>
  );
}
