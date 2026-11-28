# Design UI : charte graphique de Paulo

Ce document décrit l'interface visuelle : couleurs, typographie, formes, pictogrammes, mascotte et composants de base. **Il fait foi pour l'UI** : [frontend.md](frontend.md) y renvoie pour tout ce qui est visuel.

**Périmètre** : page d'accueil publique et portail parents. Le portail établissement est en cours de refonte (WIP) : il garde son thème actuel tant que sa charte n'est pas décidée.

**Référence visuelle** : moodboard Canva « Paulo », page 3.

---

## 1. Intention

Paulo se présente comme le **« repère des parents, soutien des enfants »**. Les valeurs du moodboard guident tous les choix visuels : confiance, sécurité, empathie, dynamisme, fluidité, accessibilité, soutien, espoir, prévention, évolution.

L'interface est donc :
- **chaleureuse** : fond crème, couleurs douces, formes arrondies ;
- **dynamique** : formes décoratives (cercles, spirales, soleil), touches de couleur franches, micro-animations ;
- **rassurante** : beaucoup d'espace, textes lisibles, jamais de rouge vif ni de ton alarmant.

**Dosage du dynamisme selon l'écran.** On l'exprime pleinement sur l'accueil et le tableau de bord. On reste sobre sur les écrans sensibles (signaler un fait, détail d'un fait, suivi d'un enfant) : pas de formes décoratives ni d'animation, seulement le fond crème et les cartes.

---

## 2. Couleurs

### 2.1 Palette de la charte

| Rôle | Couleur | Part des accents | Usage |
|---|---|---|---|
| Fond | `#E9E5D9` crème | — | Fond de toutes les pages |
| Bleu | `#304F91` | 50 % | Navigation, titres, liens, éléments forts |
| Vert | `#8CA99B` | 25 % | Fonds d'encarts, pictogrammes, formes décoratives |
| Orange | `#EF9B62` | 20 % | **Actions** : boutons principaux, appels à l'action |
| Jaune | `#F3D979` | 5 % | Touches positives : confirmation, succès, mise en avant douce |

Les pourcentages répartissent les couleurs d'accent posées sur le fond crème. Les cartes ont leur propre fond clair (voir 2.2).

### 2.2 Tokens Tailwind

| Token | Valeur | Usage |
|---|---|---|
| `fond` | `#E9E5D9` | Fond de page |
| `surface` | `#FBF9F4` | Fond des cartes, modales, champs de formulaire |
| `encre` | `#1F2A44` | Texte courant (bleu nuit, jamais de noir pur) |
| `muted` | `#5B6070` | Texte secondaire, métadonnées |
| `bleu` / `bleu-dark` / `bleu-light` | `#304F91` / `#253E73` / `#DCE3F0` | Navigation, titres, liens ; survol ; fond de l'élément actif |
| `vert` / `vert-light` | `#8CA99B` / `#E4EEE7` | Décor, pictos ; fonds d'encarts |
| `orange` / `orange-dark` | `#EF9B62` / `#E5874A` | Boutons d'action ; survol |
| `jaune` / `jaune-light` | `#F3D979` / `#FAF0C8` | Touches positives ; fond de confirmation |

### 2.3 Règles de contraste (WCAG AA)

Ratios mesurés :

| Combinaison | Ratio | Verdict |
|---|---|---|
| Blanc sur bleu `#304F91` | 7,9:1 | OK |
| Encre sur orange `#EF9B62` | 6,5:1 | OK |
| Encre sur vert `#8CA99B` | 5,6:1 | OK |
| Encre sur jaune `#F3D979` | 10,2:1 | OK |
| Encre sur fond crème | 11,3:1 | OK |
| Muted sur fond crème | 5,0:1 | OK |
| Bleu sur fond crème | 6,3:1 | OK |
| **Blanc sur orange** | 2,2:1 | **Interdit** |
| **Blanc sur vert** | 2,5:1 | **Interdit** |
| **Orange ou jaune utilisés comme couleur de texte** | 1,8:1 sur le fond | **Interdit** |

En pratique :
- **Le texte sur orange, vert ou jaune est toujours en `encre`.**
- Le blanc ne s'utilise que sur le bleu.
- L'orange, le vert et le jaune ne servent jamais de couleur de texte : uniquement des fonds, des bordures, des pictos ou des formes.

### 2.4 Niveaux de préoccupation

Les niveaux ont une palette **dédiée**, distincte des couleurs d'action. Ainsi un bouton orange ne se lit jamais comme une alerte, et un badge « élevé » ne ressemble jamais à un bouton.

| Niveau | Texte et icône | Fond du badge | Ratio |
|---|---|---|---|
| Faible | `#3F6B50` vert sapin | `#E4EEE7` | 5,2:1 |
| Modéré | `#8A5A0B` ocre | `#F8EBCF` | 5,0:1 |
| Élevé | `#9C3B2A` brique | `#F6E0DA` | 5,4:1 |

Un niveau s'affiche **toujours avec un libellé et une icône** (`RisqueBadge`), jamais avec la couleur seule. Côté parent, on utilise le libellé adouci (`libelleParent()`), jamais de score chiffré.

---

## 3. Typographie

| Usage | Police | Graisse | Taille |
|---|---|---|---|
| Logo « PAULO » | Fredoka | 700, capitales | selon l'emplacement |
| Titre de page | Fredoka | 600 | `text-3xl` (mobile : `text-2xl`) |
| Titre de section, titre de carte | Fredoka | 600 | `text-xl` / `text-lg` |
| Texte courant | Inter | 400 | 16 px minimum (`text-base`) |
| Libellés, boutons | Inter | 500 à 600 | `text-base` ou `text-sm` |

- Fredoka est une police arrondie : elle porte le ton du moodboard. On la réserve aux titres.
- Inter reste la police du texte courant, pour la lisibilité.
- Les titres sont en `bleu`, le texte en `encre`.
- Pas d'italique pour le texte courant. Le serif italique du moodboard reste un élément de présentation (pitch), il n'entre pas dans l'interface.

---

## 4. Formes et espacement

- **Coins** :
  - cartes et encarts : `rounded-3xl` ;
  - champs de formulaire : `rounded-2xl` ;
  - boutons, badges, pastilles et filtres : `rounded-full`.
- **Ombres** : légères et chaudes (par exemple `shadow-sm`, avec une teinte bleutée faible). Pas de bordure grise dure : la séparation se fait par la surface claire sur fond crème.
- **Espacement** : généreux, au moins `p-6` dans une carte et `gap-6` entre cartes.
- **Formes décoratives**, inspirées du moodboard : cercle plein bleu, spirale bleue sur disque vert, soleil jaune sur disque orange, traits rayonnants.
  - En SVG, avec `aria-hidden`, placées en arrière-plan, partiellement hors cadre.
  - Uniquement sur l'accueil public, l'accueil parent et les en-têtes de page. Jamais sur les écrans sensibles (voir §1).
  - Jamais derrière du texte au point de gêner la lecture.

---

## 5. Pictogrammes

- Bibliothèque **Lucide** (déjà utilisée), trait de 2 px, extrémités arrondies.
- Un pictogramme accompagne chaque entrée de navigation, chaque titre de carte et chaque type d'élément : fait, rendez-vous, professionnel, enfant.
- **Pastille de picto** : l'icône est posée dans un cercle coloré (`rounded-full`, environ 40 px).
  - Fond `vert-light` ou `bleu-light`, icône en `bleu` par défaut.
  - Fond `jaune-light` pour un élément positif (rendez-vous confirmé, action réalisée).
- Un pictogramme seul, sans texte, doit avoir un `aria-label`.

---

## 6. Mascotte : Paulo

- Paulo, le capybara, apparaît **uniquement sur la page d'accueil publique**. Il est en grand format dans le hero, avec la phrase « repère des parents. soutien des enfants. ».
- Il n'apparaît pas dans les portails : on y garde un ton plus sobre.
- **Asset** : `src/assets/paulo.png` (PNG transparent, 375 × 666 px). On ne le redessine pas.
- Texte alternatif : « Paulo, la mascotte capybara, fait le signe de la paix ».

---

## 7. Composants de base

| Composant | Style |
|---|---|
| Bouton principal (action) | Fond `orange`, texte `encre` en 600, `rounded-full`, survol `orange-dark` avec un léger soulèvement |
| Bouton secondaire | Fond `surface`, bordure et texte `bleu`, `rounded-full` |
| Bouton discret | Texte `bleu` sans fond, souligné au survol |
| Carte | Fond `surface`, `rounded-3xl`, ombre légère ; si elle est cliquable, soulèvement au survol et flèche ou chevron visible |
| Badge, filtre | `rounded-full` ; filtre actif en `bleu` et texte blanc, inactif en `surface` et texte `bleu` |
| Encart d'information | Fond `vert-light`, picto en pastille, texte `encre` |
| Encart positif (confirmation) | Fond `jaune-light`, picto en pastille |
| Encart 3018 | Fond `bleu`, texte blanc, numéro en Fredoka, présent sur l'accueil et dans le portail parents |
| Champ de formulaire | Fond `surface`, `rounded-2xl`, bordure `bleu-light`, focus en `bleu` |

### 7.1 Navigation du portail parents

- **Ordinateur** : barre latérale `bleu` ; élément actif en `bleu-light` avec texte `bleu` ; logo « PAULO » en haut.
- **Mobile** : barre de navigation en bas, fond `surface`, élément actif en `bleu` avec sa pastille.
- Chaque entrée a un pictogramme et un libellé visible.

---

## 8. Mouvement

- Transitions courtes (150 à 200 ms) sur le survol et le focus des cartes et des boutons.
- Apparition douce des cartes sur l'accueil et le tableau de bord (fondu et léger glissement).
- **Aucune animation** sur les écrans sensibles (voir §1).
- Respect de `prefers-reduced-motion` : toutes les animations sont désactivées si l'utilisateur l'a demandé.

---

## 9. Accessibilité (rappel)

- Contrastes : voir §2.3. Le texte respecte toujours 4,5:1.
- Focus clavier toujours visible : anneau `bleu` de 2 px avec un décalage.
- Zones cliquables d'au moins 44 × 44 px, surtout sur mobile.
- La couleur n'est jamais le seul porteur d'information : niveaux, statuts et filtres ont toujours un libellé.
