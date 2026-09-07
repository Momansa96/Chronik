# Chronik

Chroniques interactives personnalisées : on entre son prénom, on devient le
personnage principal d'une histoire à embranchements, et on partage sa chronique
par un lien.

## Documents

| Fichier | Contenu |
|---|---|
| `SPEC.md` | La spec produit — reference unique |
| `CLAUDE.md` | Conventions de developpement et decoupage du travail |
| `docs/BACKEND.md` | Supabase, routes serveur, image OG, mesure |
| `docs/FRONTEND.md` | Ecrans, moteur narratif, budget de poids |
| `docs/PLAN.md` | Plan du sprint jusqu'au vendredi 11 septembre 13h |
| `docs/JOURNAL.md` | Journal de bord : décisions, incidents, état d'avancement |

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
