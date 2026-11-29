# Design UI : charte graphique de Paulo (v2, bleue)

Ce document décrit l'interface visuelle : couleurs, typographie, formes, pictogrammes, mascotte et composants de base. **Il fait foi pour l'UI** : [frontend.md](frontend.md) y renvoie pour tout ce qui est visuel.

**Périmètre** : toute l'application (accueil public, portail établissement, portail parents).

**Référence visuelle** : concept UI du Drive (`dashboard/index.html`, `app/index.html`, `docs/design-system.md`). On en reprend le style ; le contenu, les écrans et les textes restent ceux de la maquette.

---

## 1. Principes

- **Deux directions selon l'écran**, avec une bascule à **900 px** (`md` dans Tailwind) :
  - **Desktop (≥ 900 px)** : style du *dashboard* — sidebar navy, cartes blanches à ombre douce, cartes de chiffres, tableaux, modales centrées.
  - **Mobile (< 900 px)** : style de l'*app* — en-tête dégradé collant, barre d'onglets en bas, panneaux qui montent du bas, cartes bordées sans ombre, mascotte en en-tête.
- **Un thème bleu** : dégradé bleu → blanc en haut d'écran, grain discret, navy pour l'action et le contraste. Aucune forme décorative.
- **Un seul accent d'action** : `sky` sur fond clair (bouton principal), `navy` pour le bouton plein secondaire.
- **Serif pour les titres** (ton posé, rassurant), sans-serif pour tout le reste.
- **Ton** : calme, factuel. Pas de rouge, sauf alerte ou action destructive.

---

## 2. Couleurs

### 2.1 Tokens Tailwind (`tailwind.config.js`)

| Token | Valeur | Usage |
|---|---|---|
| `fond` | `#F1F6FC` (sand) | Fond d'écran, bas des dégradés |
| `surface` | `#F8FAFD` (card) | Fond des cartes |
| `encre` | `#14224A` (navy) | Texte principal |
| `muted` | `#4A5570` (slate) | Texte secondaire |
| `ligne` | `#C6D4EA` | Bordures 1 px |
| `bleu` / `bleu-2` / `bleu-light` | `#14224A` / `#22336B` / `#DCEBFF` | Navy (boutons pleins, sidebar, cartes sombres) ; navy-2 ; pâle |
| `lien` | `#2D4A9E` (blue) | Surtitres, liens, accents |
| `sky` / `sky-dark` | `#8CC8FF` / `#7DB6F4` | Action principale, entrée active de la sidebar, anneau de focus |
| `pale` | `#DCEBFF` | Fonds d'icône, étiquettes, carte pâle (mobile) |
| `survol` | `#EAF4FF` | Ligne survolée ou sélectionnée, option choisie |
| `teinte-1` … `teinte-7` | `#DCEBFF`, `#C9D9FA`, `#B9D9FF`, `#8EC1FA`, `#9DB8F5`, `#CFE3FF`, `#BBD0F8` | Teintes alternées : cartes de chiffres, icônes, avatars |
| `slate-50` … `slate-900` | gris bleutés (`slate-100` = `#E1E9F5`, `slate-200` = `#C6D4EA`…) | Remplacent la palette `slate` de Tailwind |
| `primary` / `secondary` | navy / blue | Alias sémantiques du portail établissement |

**Couleurs d'information** (seules exceptions au bleu) :

| Token | Texte / fond | Usage |
|---|---|---|
| `ok` / `ok-light` | `#1E6B45` / `#DDF0E4` | Succès, « Réalisée », « Pris en compte » |
| `alerte` / `alerte-light` | `#A3342B` / `#F8E1DE` | Alerte, suppression, « Annulé » |

### 2.2 Dégradés et grain (`src/index.css`)

Classes complètes à poser telles quelles :

| Classe | Rendu | Où |
|---|---|---|
| `fond-hero` | Dégradé `#80B8F6` → `#F1F6FC` sur 420 px (300 px sur desktop) + grain | Zone de contenu des portails |
| `fond-entete` | Dégradé `#6BAAF3` → `#80B8F6` + grain | En-tête collant mobile |
| `fond-accueil` | Dégradé `#6BAAF3` → `#F1F6FC` plein écran + grain | Pages publiques (accueil, connexion) |
| `fond-sidebar` | Navy → navy-2, halo bleu en haut à droite | Sidebar desktop |
| `fond-navy` | Dégradé navy 145° | Carte sombre, encart 3018 |
| `fond-sky` | Dégradé `#9ACBFF` → `#7DB6F4` | Bouton principal |
| `fond-onglets` | Dégradé `#F8FBFF` → `#EAF2FC` | Barre d'onglets mobile |

Le **grain** est un bruit SVG (`feTurbulence`, fréquence 0,9, 2 octaves) teinté bleu foncé, opacité ≈ 0,42. Il s'estompe vers le bas en même temps que le dégradé.

### 2.3 Contraste (WCAG AA)

- Le texte sur `sky`, `pale` et les teintes est toujours en `encre` (navy).
- Le blanc s'utilise sur `bleu` (navy) et `alerte`.
- `sky` ne sert jamais de couleur de texte sur fond clair (il sert de texte uniquement sur fond navy).

### 2.4 Niveaux de préoccupation

| Niveau | Texte et icône | Fond du badge |
|---|---|---|
| Faible | `niveau-faible` `#1E6B45` | `niveau-faible-light` `#DDF0E4` |
| Modéré | `niveau-modere` `#8A5A0B` (ambre) | `niveau-modere-light` `#F8EBCF` |
| Élevé | `niveau-eleve` `#A3342B` | `niveau-eleve-light` `#F8E1DE` |

Un niveau s'affiche **toujours avec un libellé et une icône** (`RisqueBadge`), jamais avec la couleur seule. Côté parent, on utilise le libellé adouci (`libelleParent()`), jamais de score chiffré.

---

## 3. Typographie

Deux familles, **deux graisses seulement (400 et 700)**, identiques sur desktop et mobile.

| Rôle | Police | Graisse | Taille |
|---|---|---|---|
| H1 (titre de page) | Martina Plantijn (`font-titre`, repli Crimson Pro, Georgia) | 700 | 28 px mobile, 34 px desktop, interligne 1,15 |
| H2 (titre de carte ou de section) | idem | 700 | 20 px mobile, 24 px desktop |
| H3 | idem | 700 | 17 à 19 px |
| Chiffre clé | idem | 700 | 32 px mobile, 40 px desktop |
| Texte | Nunito Sans (`font-sans`) | 400 | 16 px, interligne 1,4 |
| Bouton | Nunito Sans | 700 | 16 px |
| Sous-texte | Nunito Sans | 400 | 14 px, `muted` |
| Surtitre (`Surtitre`) | Nunito Sans | 700 | 12,5 px, majuscules, +10 %, `lien` |
| Étiquette | Nunito Sans | 700 | 12,5 px |

- Titres : espacement des lettres −3 %, couleur `encre`.
- Martina Plantijn est payante : sans licence, Crimson Pro (Google Fonts) sert de repli.

---

## 4. Formes, espacement et composants

### 4.1 Mesures

| | Mobile | Desktop |
|---|---|---|
| Marge d'écran | 20 px | 40 px |
| Carte | `rounded-2xl` (16), bordure `ligne`, pas d'ombre, padding 20 | `rounded-carte` (20), sans bordure, `shadow-carte` |
| Bouton | 48 px, rayon 14 | 46 px, rayon 12 |
| Filtre (chip) | 44 px, pilule, bordure 1,5 px | 40 px |
| Modale | panneau bas, rayon 20 en haut, 88 % de hauteur max | centrée, 560 px, rayon 22, `shadow-modale` |
| Toast | navy, au-dessus de la barre d'onglets | navy, centré en bas |

Cibles tactiles : 44 px minimum.

### 4.2 Composants (`src/components/ui`)

| Composant | Style |
|---|---|
| `Button` / `classesBouton` | `primary` : sky dégradé, texte navy (ombre sur desktop) · `secondary` / `outline` : contour navy 2 px · `ghost` : sans fond · `navy` : fond navy, texte clair · `danger` : fond `alerte` |
| `Card` | Voir 4.1. `CARTE_PALE` (info) et `CARTE_NAVY` (mise en avant) pour les variantes |
| `CarteChiffre` | Libellé en majuscules `lien`, chiffre serif, détail. 1re carte blanche, puis `teinte-1`, `teinte-2`, `teinte-3` |
| `Badge` + `TAG` | Pilule 12,5 px gras. Tons : `neutre`, `pale`, `navy`, `contour` (« À valider »), `ok`, `alerte` |
| `CHIP` / `CHIP_ACTIF` / `CHIP_INACTIF` | Filtres et onglets en pastilles ; actif = fond navy, texte blanc |
| `Pastille` | Icône sur carré arrondi (40 px, rayon 12) en teinte bleue |
| `Encart` | `info` : fond pâle bordé · `positif` : fond `ok-light` |
| `Encart3018` | Carte navy, surtitre sky, numéro serif sur bouton sky |
| `PageHeader` | Surtitre, H1 serif, sous-texte, actions à droite ; `mascotte` (mobile seulement) |
| Onglets du dossier | Sélecteur segmenté : fond blanc translucide bordé, onglet actif navy |
| `Modale`, `Tiroir`, `Toast` | Voir 4.1 ; voile `bleu/55` |
| Champ (`CHAMP_ETAB`) | Hauteur 48 (46 desktop), rayon 12, bordure 1,5 px `ligne`, focus anneau `sky-dark` 3 px |

---

## 5. Pictogrammes

- Bibliothèque **Lucide**, trait de 2 px, extrémités arrondies (même dessin que le concept UI).
- Sidebar desktop : **texte seul**, pas d'icône. Barre d'onglets mobile : icône 22 px + libellé ; onglet actif en navy gras (trait 2,6).
- Pastilles d'icône en teintes de bleu alternées.
- Un pictogramme seul, sans texte, doit avoir un `aria-label`.

---

## 6. Logo et mascotte

- **Logo** (`Logo`) : mini-capybara + wordmark. `src/assets/logo-paulo.svg` (navy) dans l'en-tête mobile et les pages publiques ; `logo-paulo-blanc.svg` sur la sidebar navy.
- **Mascotte** (`Mascotte`) : 15 poses du capybara 3D dans `src/assets/mascotte/` (WebP).
  - **Mobile uniquement** : le composant est masqué à partir de 900 px. **Jamais de mascotte sur desktop.**
  - 88 px en haut à droite du titre de page (`PageHeader mascotte="…"`), le texte reste à gauche ; plus grande sur l'accueil, la connexion et les confirmations.
  - Placements : accueil public (accueil), connexion (encouragement), accueil parent (bienveillance), mes enfants (communauté), fiche enfant (protection), signaler (prise de parole), rendez-vous (calendrier), prendre rendez-vous (dialogue), réservation (tablette), rendez-vous confirmé (réussite), ressources (lecture), signaux (recherche), faire le point (idée), réagir (encouragement), contacts (écoute). Pose disponible non placée : ordinateur.
  - Toujours décorative : `alt=""` et `aria-hidden`.

---

## 7. Navigation

Coquille commune aux deux portails : `src/components/layout/AppShell.tsx`.

- **Desktop** : sidebar navy de 240 px (`fond-sidebar`), logo blanc, entrées en texte (actif : pilule sky, texte navy gras), compteur en petite pastille (alertes), bloc utilisateur en bas (avatar sky à initiales), puis « Réinitialiser la démo » et « Se déconnecter ».
- **Mobile** : en-tête collant `fond-entete` (logo à gauche, avatar à droite) ; barre d'onglets en bas (`fond-onglets`) avec 4 entrées + « Plus ». Côté parents, un bouton rond sky « + » (Signaler un fait) au centre. « Plus » ouvre un panneau bas avec les autres entrées, la réinitialisation et la déconnexion.

---

## 8. Mouvement

- Transitions courtes (150 à 200 ms) sur le survol et le focus.
- Apparition douce sur l'accueil (`animate-apparition`) ; montée du panneau bas sur mobile (`animate-montee`).
- Respect de `prefers-reduced-motion` : toutes les animations sont désactivées si l'utilisateur l'a demandé.

---

## 9. Accessibilité (rappel)

- Contrastes : voir §2.3. Le texte respecte toujours 4,5:1.
- Focus clavier toujours visible : anneau `sky-dark` de 3 px (`FOCUS_VISIBLE`).
- Zones cliquables d'au moins 44 × 44 px.
- La couleur n'est jamais le seul porteur d'information : niveaux, statuts et filtres ont toujours un libellé.
