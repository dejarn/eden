// FAQ « Connaître les signaux » (portail parents) — docs/frontend.md §7.4 h
import type { QuestionFaq } from '../domain/types';

export const faqSignaux: QuestionFaq[] = [
  {
    id: 'faq1',
    question: 'Mon enfant ne veut plus aller à l’école. Est-ce forcément du harcèlement ?',
    reponse:
      'Pas forcément : fatigue, difficulté scolaire ou conflit ponctuel peuvent aussi l’expliquer. Mais si ce refus dure, revient surtout le matin ou s’accompagne d’autres signes (tristesse, maux de ventre, isolement), prenez-le au sérieux et parlez-en avec lui et avec l’établissement.',
  },
  {
    id: 'faq2',
    question: 'Quelle différence entre une dispute et du harcèlement ?',
    reponse:
      'Le harcèlement réunit trois éléments : des violences (paroles, gestes, mise à l’écart, messages) qui se répètent, un rapport de force déséquilibré, et une volonté de nuire ou d’isoler. Une dispute entre élèves de force égale, ponctuelle, n’en est pas.',
  },
  {
    id: 'faq3',
    question: 'Mon enfant ne veut pas en parler. Que faire ?',
    reponse:
      'Ne le forcez pas. Choisissez un moment calme, parlez de ce que vous observez sans interpréter (« je te trouve fatigué le matin »), et rappelez-lui qu’il n’est pas fautif. Il peut aussi se confier à un autre adulte, ou appeler le 3018 de façon anonyme.',
  },
  {
    id: 'faq4',
    question: 'Le harcèlement continue-t-il en dehors de l’école ?',
    reponse:
      'Souvent, oui : par les réseaux sociaux, les messageries ou les jeux en ligne, c’est le cyberharcèlement. Un enfant qui se crispe en regardant son téléphone, ou qui l’évite soudain, peut être concerné.',
  },
  {
    id: 'faq5',
    question: 'Faut-il garder des preuves ?',
    reponse:
      'Oui. Faites des captures d’écran des messages (avec la date et l’expéditeur), notez les faits racontés avec leur date et leur lieu, et gardez les affaires abîmées. Ces éléments aideront l’établissement à agir.',
  },
  {
    id: 'faq6',
    question: 'Dois-je contacter l’autre enfant ou ses parents ?',
    reponse:
      'Il vaut mieux éviter : une confrontation directe peut aggraver la situation pour votre enfant. Passez par l’établissement, qui dispose d’un référent harcèlement et d’une équipe formée pour intervenir.',
  },
  {
    id: 'faq7',
    question: 'Et si c’était mon enfant qui harcelait ?',
    reponse:
      'Cela peut arriver, et ce n’est pas une fatalité. Écoutez-le, cherchez à comprendre ce qui se passe pour lui, et travaillez avec l’établissement. Les signes possibles sont décrits dans l’onglet « Signes qu’un enfant peut harceler ».',
  },
  {
    id: 'faq8',
    question: 'Quand faut-il agir en urgence ?',
    reponse:
      'Si votre enfant est en danger, se blesse, parle de ne plus vouloir vivre, ou si des violences graves ont eu lieu : appelez le 3018, le 119, ou le 17 en cas de danger immédiat. N’attendez pas.',
  },
];
