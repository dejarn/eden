// Questionnaire de repérage (« Faire le point » côté parents), partagé entre portails — docs/frontend.md §7.5
import { quizQuestions } from '../../data/quiz';
import { AConstruire, Card, useCharte } from '../ui';

export function Quiz({ repondant }: { repondant: 'parent' | 'personnel' }) {
  const paulo = useCharte() === 'paulo';
  return (
    <div className="space-y-4">
      <Card>
        <p className="text-sm text-muted">
          Question 1 / {quizQuestions.length} · {quizQuestions[0].theme}
        </p>
        <p className={paulo ? 'mt-2 font-titre text-xl font-semibold text-bleu' : 'mt-2 text-lg font-medium'}>{quizQuestions[0][repondant]}</p>
      </Card>
      <AConstruire
        reference="§7.5"
        items={[
          repondant === 'personnel' ? 'Étape 0 : choix de l’élève (recherche nom / classe)' : 'Choix de l’enfant si plusieurs',
          'Une question par écran avec Stepper, échelle Jamais → Très souvent (0–3), retour arrière',
          'Résultat : niveau de préoccupation, signaux relevés, prochaines étapes selon le répondant',
          'Mention « aide au repérage, pas un diagnostic »',
          'Enregistrer via dispatch AJOUTER_QUIZ (recalcule le score du dossier)',
        ]}
      />
    </div>
  );
}
