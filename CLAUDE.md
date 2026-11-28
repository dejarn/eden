# Eden : maquette front (Startup Weekend)

Maquette cliquable d'une plateforme de suivi du harcèlement scolaire. **Front uniquement, pas de back-end**, données 100 % fictives.
Les docs de conception font foi : [docs/vision.md](docs/vision.md) (produit, scénario de démo) et [docs/frontend.md](docs/frontend.md) (écrans, modèle, routes ; les §x cités dans le code y renvoient).

## Commandes
```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # tsc --noEmit + vite build : sert de vérification de types (pas de tests)
```
- Prérequis : Node.js 20 LTS (pas encore installé sur le poste au 28/11/2026).
- Sous PowerShell, après une installation (winget…), recharger le PATH avant d'appeler l'outil :
  `$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")`

## Architecture
- `src/data/` : seed. Les fonctions `creerX()` génèrent des dates relatives (`ilYA`, `dans`) ; `data/index.ts` assemble le tout et calcule les scores initiaux.
- `src/domain/` : `types.ts` (modèle), `risque.ts` (score, libellés), `recommandations.ts` (actions selon rôle + niveau).
- `src/store/DemoStore.tsx` : Context + reducer persisté dans `localStorage` (`eden-demo-v1`). Toute mutation passe par une action du reducer ; les actions sur les faits et les quiz recalculent les scores.
- `src/store/selectors.ts` : lecture des données, y compris le filtrage côté parent.
- `src/pages/{public,etablissement,parent}/` : une page par route ; les routes sont dans `App.tsx`. Les onglets du dossier récupèrent le dossier via `useDossierCourant()`.
- `src/components/shared/` : quiz, checklist et annuaire, réutilisés par les deux portails.

## Règles à respecter
- **Portail parents** : ne lire les données que via les sélecteurs `get*VisiblesParent`. Jamais de `NoteInterne`, de fait `interne`, de score chiffré (utiliser `libelleParent()`) ni d'information sur les autres élèves de la situation.
- **Vocabulaire de l'interface** : « élève ciblé », « auteur présumé », « situation ». Jamais « victime » ni « harceleur ». Référence au protocole pHARe et au 3018.
- **Démo** : l'id d'un dossier est égal à l'id de l'élève (`lea`, `tom`…). Les routes et `navParent` en dépendent.
- **Tailwind** : pas de classes construites dynamiquement (`bg-${x}`), utiliser des tables de classes complètes (voir `THEME` dans `PortalLayout`).
- Un niveau de risque s'affiche toujours avec un libellé et une icône (`RisqueBadge`), jamais avec la couleur seule.
- Les encadrés `<AConstruire>` listent ce qui reste à faire sur chaque écran : les retirer une fois l'écran fini.
- Textes en français, dates via `date-fns` (`dd/MM/yyyy`).

## Git
- Dépôt distant : https://github.com/dejarn/eden (branche `main`).
