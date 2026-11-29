# Vision produit — Plateforme de suivi des situations de harcèlement scolaire

> Statut : document de conception pour une **maquette de démonstration** (front uniquement, aucune donnée réelle).
> Nom du produit : à définir (désigné ci-dessous par « la plateforme »).

---

## 1. Le problème

Quand une situation de harcèlement apparaît dans un établissement, les informations sont **dispersées** : un mot dans le carnet, un mail d'un parent, une remarque en salle des profs, un entretien avec le CPE. Le résultat :

- **Les signaux faibles ne sont pas reliés entre eux** : personne n'a une vue d'ensemble de ce qui s'est passé, ni dans quel ordre.
- **Les parents ne savent pas quoi observer**, ni à qui s'adresser, et ont souvent le sentiment de ne pas être entendus.
- **Le suivi s'essouffle** une fois la situation « réglée » en apparence. Rien n'est prévu pour vérifier qu'il n'y a pas de rechute.
- **Constituer un dossier** (pour un rendez-vous, une commission, un partenaire extérieur) prend du temps et oublie des éléments.
- **Les deux côtés de la situation** (l'élève ciblé et l'auteur présumé) demandent chacun un accompagnement, mais seul l'un des deux est en général suivi.

## 2. La proposition de valeur

La plateforme est un **outil commun à tous les établissements**. Elle permet à l'équipe éducative et aux familles de **repérer tôt, documenter rigoureusement et suivre dans la durée** chaque situation de harcèlement.

| Pour… | La plateforme apporte… |
|---|---|
| L'équipe de l'établissement | Un journal de faits daté et centralisé, des alertes de risque, des actions recommandées selon le rôle et le niveau de préoccupation, un agenda des rendez-vous et des points de contrôle |
| Les parents | Des repères pour reconnaître les signaux, un canal pour signaler des faits, de la visibilité sur les rendez-vous et les actions décidées, des contacts d'experts |
| L'élève (indirectement) | Une prise en charge plus rapide et plus cohérente, et un suivi qui continue après la crise |

## 3. Les utilisateurs

La plateforme a deux portails d'accès distincts, sur un même site.

### 3.1 Portail établissement — « Équipe éducative »

- **Un seul profil** dans la maquette : un membre du personnel habilité (en pratique, un membre de l'**équipe chargée du harcèlement** : CPE, direction, infirmier ou infirmière, professeur formé…).
- Il voit l'ensemble des dossiers de **son** établissement.
- Il crée les dossiers, alimente le journal, prépare et planifie les rendez-vous, lève et traite les alertes, choisit les actions et planifie les points de contrôle.

> Évolution envisagée après la démo : des droits différenciés (par exemple, un professeur qui peut seulement signaler un fait).

### 3.2 Portail parents

- Un parent (ou un responsable légal) accède **uniquement** au(x) dossier(s) de son ou ses enfants.
- Il dispose d'une **vue partielle** du dossier : les rendez-vous, les actions décidées et les faits marqués comme « partagés ».
- Il peut **signaler un fait**. Ce fait entre dans le journal avec la mention « Signalé par la famille » et attend que l'équipe le prenne en compte.
- Il ne voit **jamais** les notes internes de l'équipe, ni d'informations sur les autres élèves impliqués (pas de nom ni de détail).

## 4. Les principes directeurs

1. **Bienveillance et non-stigmatisation** : le vocabulaire est choisi avec soin. On parle d'« élève ciblé » et d'« auteur présumé », de « situation » plutôt que d'« affaire ». Les couleurs sont douces et rien n'est culpabilisant.
2. **Les deux côtés sont accompagnés** : l'élève ciblé comme l'auteur présumé ont chacun un dossier et un plan d'action adapté. L'objectif est que le harcèlement cesse, pas de punir.
3. **Les faits avant les jugements** : le journal consigne des faits datés, sourcés et décrits objectivement. Les interprétations vont dans des notes séparées.
4. **Confidentialité par défaut** : tout élément est interne tant que l'équipe ne l'a pas explicitement partagé avec la famille.
5. **Suivi dans la durée** : la clôture d'une situation déclenche automatiquement des points de contrôle anti-rechute.
6. **Alignement institutionnel** : le vocabulaire suit celui de l'Éducation nationale (référent harcèlement, élève ciblé, auteur présumé) et les ressources renvoient aux dispositifs nationaux (le 3018, numéro national contre le harcèlement et le cyberharcèlement).

## 5. Le périmètre fonctionnel cible

### 5.1 Contenus informatifs
- **Checklist des signaux de harcèlement**, pour les parents et le personnel : signaux physiques, scolaires, comportementaux, sociaux et numériques. Elle distingue les signaux côté élève ciblé et les signaux côté auteur.
- **Questionnaire de repérage** (« Faire le point » côté parents), rempli par un parent ou par un membre du personnel à propos d'un élève. Il produit un **niveau de préoccupation** (faible, modéré, élevé) et des recommandations.
- Fiches ressources : les grandes étapes de traitement d'une situation, les numéros utiles, « Que faire si… ».

### 5.2 Suivi d'un élève
- **Dossier élève** avec un rôle dans la situation (élève ciblé, auteur présumé, témoin). Une **situation** relie les dossiers concernés.
- **Journal de faits datés** : date, lieu, nature (verbal, physique, cyber, exclusion…), gravité, source, témoins, pièces jointes, visibilité (interne ou partagé).
- **Préparation de rendez-vous de suivi** : dossier généré automatiquement (synthèse, chronologie, actions en cours, points à aborder) et notes de rendez-vous.
- **Agenda** : rendez-vous à venir, points de contrôle, relances de la famille ou d'un partenaire.
- **Annuaire de partenaires** : psychologues, avocats, associations, médiateurs, référents numériques… On peut filtrer par type et par zone géographique.
- **Actions à mettre en place** : un plan d'action proposé selon le rôle et le niveau de risque (mise en sécurité, entretiens de la méthode de la préoccupation partagée, médiation, sensibilisation de la classe, suivi anti-rechute…).

### 5.3 Alertes de risque
Le **score de risque** combine trois sources :
- le résultat du dernier quiz de détection ;
- le journal : fréquence des faits sur une période glissante, gravité, récurrence ;
- une **levée manuelle** par l'équipe, qui reste toujours possible.

Une alerte affiche son niveau, explique pourquoi elle a été déclenchée et propose des actions recommandées que l'équipe valide ou ajuste.

## 6. Le périmètre de la démo

| Vue | Incluse dans la démo |
|---|---|
| Page d'accueil et choix du portail | ✅ |
| Interface établissement (tableau de bord, dossiers) | ✅ |
| Interface parents | ✅ |
| Questionnaire de repérage (« Faire le point » côté parents) | ✅ |
| Journal de suivi | ✅ |
| Alerte de risque et actions à mettre en place | ✅ |
| Checklist des signaux | ✅ (contenu statique) |
| Préparation de rendez-vous, agenda, annuaire | ✅ en version simplifiée (données fictives) |
| Authentification réelle, back-end, notifications réelles, gestion multi-établissements | ❌ simulées |

## 7. Le scénario de démonstration (fil rouge)

Un scénario unique, avec des personnages fictifs, permet de dérouler toutes les vues en environ 5 à 7 minutes :

1. **Le parent** de Léa (5ᵉ B) remarque qu'elle refuse d'aller en cours. Il consulte la checklist et la FAQ des signaux, puis fait le point avec l'auto-évaluation : le niveau de préoccupation est **élevé**, et la plateforme lui recommande de contacter l'établissement.
2. Il **signale un fait** depuis son portail (« Messages moqueurs sur un groupe de classe »).
3. **Côté établissement**, le référent voit sur son tableau de bord une **alerte de risque élevé** pour Léa : quiz élevé, trois faits en 10 jours, dont un cyber.
4. Il ouvre le **journal de suivi**, valide le fait signalé par la famille et ajoute une observation de la vie scolaire.
5. Il consulte les **actions recommandées** (méthode de la préoccupation partagée, entretien avec la famille, mise en sécurité dans la cour) et en valide trois.
6. Il **prépare le rendez-vous** avec la famille : le dossier est généré, il ajoute des points à aborder et invite les participants.
7. Il ouvre le dossier lié de l'**auteur présumé**, qui a un plan d'action différent (entretiens individuels, responsabilisation).
8. **Retour côté parent** : le rendez-vous apparaît, ainsi que les actions décidées et une psychologue recommandée par l’établissement. Il prend rendez-vous avec elle en choisissant un créneau.
9. **Reprendre confiance** : dans l'onglet « Confiance », le parent retrouve le parcours suggéré par l'établissement (« Dire non et m'affirmer ») et fait la première étape avec Léa. Cette progression reste privée à la famille.
10. **Projection** : la situation est clôturée et des **points de contrôle anti-rechute** sont planifiés à J+15, J+30 et J+90.

## 8. Les indicateurs de succès (produit réel, hors démo)

- Délai entre le premier signal et la première action.
- Part des situations ayant un suivi anti-rechute complet.
- Taux de rechute à 3 mois.
- Satisfaction des familles (sentiment d'être écoutées et informées).
- Temps gagné pour préparer un rendez-vous ou un dossier.

## 9. Les points de vigilance (au-delà de la maquette)

- **Données sensibles de mineurs** : RGPD, minimisation des données, durée de conservation, analyse d'impact (AIPD), hébergement conforme.
- **Pas de décision automatique** : le score de risque est une **aide** à la décision, jamais une décision. Il doit toujours être expliqué.
- **Lien avec les outils existants** (ENT, Pronote, outils académiques) : il faudra étudier l'interopérabilité.
- **Gouvernance multi-établissements** : création des établissements, habilitation des personnels, rattachement des parents.
- **Données de la démo** : uniquement des noms et des établissements **fictifs**.

## 10. Les questions ouvertes

- Nom et identité visuelle du produit.
- Niveaux concernés : primaire, collège, lycée ?
- Faut-il un accès pour l'élève lui-même (quiz, signalement anonyme) dans une version ultérieure ?
- Faut-il différencier les profils du personnel (professeur ou équipe ressource) après la démo ?
- Modèle économique : licence académique, établissement, collectivité ?
