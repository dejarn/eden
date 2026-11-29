// Pages « outils » du portail établissement : questionnaire, ressources, annuaire — docs/frontend.md §7.3 i à k
import { ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { Card, Encart, PageHeader, classesBouton } from '../../components/ui';

// Repères de traitement d’une situation (version simplifiée pour la maquette)
const ETAPES_TRAITEMENT = [
  ['Recueillir la parole', 'Écouter l’élève ciblé, le rassurer et le mettre en sécurité.'],
  ['Informer', 'Prévenir la direction et les familles des élèves concernés.'],
  ['Entendre les élèves', 'Les témoins, puis les auteurs présumés, avec la méthode de la préoccupation partagée.'],
  ['Décider des mesures', 'Protection, mesures éducatives et, si besoin, disciplinaires.'],
  ['Suivre dans la durée', 'Points de contrôle avec l’élève et sa famille pour éviter la reprise.'],
];

export function QuizEtablissement() {
  return (
    <>
      <PageHeader surtitre="Outils de l’équipe" titre="Questionnaire de repérage" sousTitre="À remplir à propos d’un élève que vous observez" />
      <Quiz repondant="personnel" />
    </>
  );
}

export function RessourcesEtablissement() {
  return (
    <>
      <PageHeader surtitre="Outils de l’équipe" titre="Ressources" sousTitre="Signaux d’alerte et traitement d’une situation" />
      <div className="space-y-6">
        <Checklist />
        <Encart icone={ClipboardList} titre="Vous observez plusieurs de ces signes chez un élève ?">
          <p>Le questionnaire de repérage aide à objectiver la situation et propose les premières actions.</p>
          <Link to="/etablissement/questionnaire" className={`mt-4 ${classesBouton('etablissement', 'primary')}`}>
            Remplir le questionnaire
          </Link>
        </Encart>
        <Card>
          <h2 className="font-titre text-xl font-bold md:text-2xl">Traiter une situation : les grandes étapes</h2>
          <p className="text-sm text-muted">Repères simplifiés pour guider l’équipe, de la première parole au suivi.</p>
          <ol className="mt-4 space-y-3">
            {ETAPES_TRAITEMENT.map(([titre, texte], i) => (
              <li key={titre} className="flex gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-light font-bold text-primary">{i + 1}</span>
                <div>
                  <p className="font-medium">{titre}</p>
                  <p className="text-sm text-slate-600">{texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </>
  );
}

export function AnnuaireEtablissement() {
  return (
    <>
      <PageHeader surtitre="Outils de l’équipe" titre="Annuaire des partenaires" />
      <Annuaire portail="etablissement" />
    </>
  );
}
