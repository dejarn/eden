# Paulo : maquette front (Startup Weekend)

Maquette cliquable d'une plateforme de suivi du harcèlement scolaire. **Front uniquement, pas de back-end**, données 100 % fictives.
Les docs de conception font foi : [docs/vision.md](docs/vision.md) (produit, scénario de démo), [docs/frontend.md](docs/frontend.md) (écrans, modèle, routes ; les §x cités dans le code y renvoient) et [docs/design.md](docs/design.md) (charte UI : couleurs, typographie, formes, mascotte).

## Commandes
```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # tsc --noEmit + vite build : sert de vérification de types (pas de tests)
```
- Prérequis : Node.js 20 LTS ou plus récent.

## Architecture
- `src/data/` : seed. Les fonctions `creerX()` génèrent des dates relatives (`ilYA`, `dans`) ; `data/index.ts` assemble le tout et calcule les scores initiaux.
- `src/domain/` : `types.ts` (modèle), `risque.ts` (score, libellés), `recommandations.ts` (actions selon rôle + niveau).
- `src/store/DemoStore.tsx` : Context + reducer persisté dans `localStorage` (`paulo-demo-v3` : changer la version si la forme des données change). Toute mutation passe par une action du reducer ; les actions sur les faits et les quiz recalculent les scores.
- `src/store/selectors.ts` : lecture des données, y compris le filtrage côté parent.
- `src/pages/{public,etablissement,parent}/` : une page par route ; les routes sont dans `App.tsx`. Les onglets du dossier récupèrent le dossier via `useDossierCourant()`.
- `src/components/shared/` : quiz, checklist et annuaire, réutilisés par les deux portails.

## Règles à respecter
- **Portail parents** : ne lire les données que via les sélecteurs `get*VisiblesParent`. Jamais de `NoteInterne`, de fait `interne`, de score chiffré (utiliser `libelleParent()`) ni d'information sur les autres élèves de la situation.
- **Vocabulaire de l'interface** : « élève ciblé », « auteur présumé », « situation ». Jamais « victime » ni « harceleur ». Le vocabulaire suit celui de l'Éducation nationale (référent harcèlement, élève ciblé…), mais le projet n'applique pas le programme pHARe : ne pas le citer dans l'interface ni dans les docs. Numéro de référence : le 3018.
- **Démo** : l'id d'un dossier est égal à l'id de l'élève (`lea`, `tom`…). Les routes en dépendent.
- **Tailwind** : pas de classes construites dynamiquement (`bg-${x}`), utiliser des tables de classes complètes (voir `STYLES_BOUTON` ou `TAG` dans `components/ui/index.tsx`). Les fonds dégradés sont des classes CSS (`fond-hero`, `fond-sidebar`…) dans `index.css`.
- Un niveau de risque s'affiche toujours avec un libellé et une icône (`RisqueBadge`), jamais avec la couleur seule.
- **Périmètre maquette** : seul le scénario de démo (docs/frontend.md §9) est entièrement cliquable ; le reste montre les grandes lignes avec des données fictives. Ce qui est marqué *(hors démo)* dans frontend.md §7 n'est pas à construire. Plus aucun écran n'affiche d'encadré `<AConstruire>` : ne pas en remettre devant le jury.
- Textes en français, dates via `date-fns` (`dd/MM/yyyy`).

## Git
- Dépôt distant : https://github.com/dejarn/eden (branche `main`).
