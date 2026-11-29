// Pages « outils » du portail établissement : questionnaire, ressources, annuaire — docs/frontend.md §7.3 i à k
import { Annuaire } from '../../components/shared/Annuaire';
import { Checklist } from '../../components/shared/Checklist';
import { Quiz } from '../../components/shared/Quiz';
import { Card, PageHeader } from '../../components/ui';

// Repères de traitement d’une situation, d’après le protocole pHARe (version simplifiée pour la maquette)
const ETAPES_PHARE = [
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
      <PageHeader surtitre="Outils de l’équipe" titre="Ressources" sousTitre="Signaux d’alerte et protocole pHARe" />
      <div className="space-y-6">
        <Checklist />
        <Card>
          <h2 className="font-titre text-xl font-bold md:text-2xl">Protocole pHARe : les grandes étapes</h2>
          <p className="text-sm text-muted">Repères simplifiés. Le protocole complet est publié par le ministère de l’Éducation nationale.</p>
          <ol className="mt-4 space-y-3">
            {ETAPES_PHARE.map(([titre, texte], i) => (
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
