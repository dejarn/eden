# Paulo : maquette de démonstration

Maquette front (sans back-end) d'une plateforme de suivi des situations de harcèlement scolaire. Elle a deux portails : **établissement** et **parents**. Toutes les données sont fictives.

- Vision produit : [docs/vision.md](docs/vision.md)
- Conception frontend : [docs/frontend.md](docs/frontend.md)

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org) 20 LTS ou une version plus récente.

```bash
npm install
npm run dev
```

Ouvrir ensuite l'adresse affichée (par défaut http://localhost:5173).

## Repères

| Dossier | Contenu |
|---|---|
| `src/data/` | Données fictives. Les dates sont relatives au jour de la démo |
| `src/domain/` | Types, calcul du score de risque, recommandations d'actions |
| `src/store/` | Store de démo (Context + reducer, persisté dans `localStorage`), sélecteurs de visibilité côté parent |
| `src/components/` | UI de base, layouts, badges, composants partagés (quiz, checklist, annuaire) |
| `src/pages/` | Une page par route (`public/`, `etablissement/`, `parent/`) |

Les encadrés en pointillés **« À construire »** listent ce qu'il reste à faire sur chaque écran, avec la section correspondante de `docs/frontend.md`.

Le bouton **« Réinitialiser la démo »**, dans la barre du haut, restaure les données de départ. Le bouton **« Vue démo »**, en bas à droite, passe d'un portail à l'autre.
