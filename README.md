# Chronik

Chroniques interactives personnalisees : on entre son prenom, on devient le
personnage principal d'une histoire a embranchements, et on partage sa chronique
par un lien.

Nom de travail — l'arbitrage est ouvert (`SPEC.md` §11).

## Documents

| Fichier | Contenu |
|---|---|
| `SPEC.md` | La spec produit — reference unique |
| `CLAUDE.md` | Conventions de developpement et decoupage du travail |
| `docs/BACKEND.md` | Supabase, routes serveur, image OG, mesure |
| `docs/FRONTEND.md` | Ecrans, moteur narratif, budget de poids |
| `docs/PLAN.md` | Plan du sprint jusqu'au vendredi 11 septembre 13h |

## Commandes

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # verifie aussi le poids du premier affichage
npm run typecheck
npm run lint
```

## Branches

`main` = production, `develop` = developpement. Une section du plan = une branche.
