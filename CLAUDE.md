# Chronik — conventions de développement

## Le projet

PWA de chroniques interactives personnalisées pour l'Afrique francophone. L'utilisateur
entre son prénom, devient le héros d'une histoire à embranchements, et partage sa chronique
par un lien.

**`SPEC.md` est la référence unique du produit.** Tout désaccord entre ce fichier et la spec
se tranche en faveur de la spec ; ici on ne parle que de la façon de coder.

## Portée

**Side project personnel, hors conventions Sprintalys.** Les règles chargées globalement
(`~/.claude/CLAUDE.md`) ne s'appliquent pas ici : pas de ticket GitLab, pas de préfixe
`[Projet]`, pas de passage obligé par les agents maison. Ce qui suit est la seule règle du
dépôt.

## Organisation du travail : une section à la fois

Le travail suit les cinq étapes de `SPEC.md` §10, dans l'ordre. **Une section = une branche
= une livraison sur `develop`.** On ne démarre pas la suivante tant que la précédente n'est
pas finie et vérifiée.

| Section | Objet | Branche |
|---|---|---|
| S1 | Textes narratifs définitifs (8 nœuds, 8 fins) | `feat/s1-textes` |
| S2 | Moteur de nœuds + écrans accueil / prénom / histoire | `feat/s2-moteur` |
| S3 | Écran de fin, Supabase, page `/chronique/[id]` | `feat/s3-partage-lien` |
| S4 | Image OG, partage natif, CTA de retour de boucle | `feat/s4-boucle-virale` |
| S5 | Test terrain, poids, mesure, déploiement | `feat/s5-terrain` |

**Definition of done d'une section** : ça tourne sur un vrai téléphone (ou dans un navigateur
en mode mobile pour S1-S2), le comportement décrit par la spec est vérifié à la main, aucune
erreur en console, et la section suivante n'a pas été entamée.

## Git

- `main` = production. `develop` = développement. Aucun commit direct sur `main`.
- Branches : `feat/` `fix/` `chore/` `docs/`, sujet en français explicite.
- **Messages de commit en français, le pourquoi avant le quoi.** Le diff dit déjà ce qui
  change ; le message dit ce qu'on a compris et ce qu'on a écarté.
- **Aucun merge, aucun `--force`, aucune suppression de branche distante sans accord
  explicite nommant la branche.** Un accord vaut pour une fusion, jamais pour une série.

## Stack et structure

Next.js (App Router) + TypeScript strict, Supabase, déploiement Vercel.

```
app/                    routes
  page.tsx              accueil
  jouer/                parcours
  chronique/[id]/       lecture partagée + opengraph-image
components/             composants partagés
contenu/                l'arbre narratif (textes, nœuds, fins)
lib/                    moteur, client Supabase, mesure
types/
public/
```

Un composant utilisé par un seul écran reste près de cet écran ; il ne remonte dans
`components/` que le jour où un deuxième s'en sert.

**`contenu/` ne contient que des données, jamais de JSX ni d'appel réseau.** C'est ce qui
permet de réécrire les textes sans toucher au moteur, et d'ajouter une catégorie sans le
modifier.

## Nommage

- Composants et écrans : `PascalCase` — `EcranPrenom.tsx`.
- Reste des fichiers : `kebab-case` — `moteur-narratif.ts`, `client-supabase.ts`.
- **Le vocabulaire du domaine narratif reste en français** : `prenom`, `amour`, `posture`,
  `doute`, `verdict`, `fin`, `noeud`. La spec, la base et le code parlent la même langue —
  une couche de traduction anglaise ici ne ferait que créer des bugs de correspondance.
  Le reste du code (utilitaires, types techniques) est en anglais.
- **Jamais de version dans un nom de fichier** : pas de `EcranV2`. On remplace, on ne
  juxtapose pas.

## Code

- DRY, SOLID, lisible avant malin. Le code doit ressembler à celui qui l'entoure.
- **Pas d'émojis** dans le code, l'interface ni les commits.
- **Pas de dégradé linéaire** dans l'interface.
- Les commentaires expliquent **pourquoi**, jamais quoi. Un commentaire faux est pire que
  pas de commentaire : quand le comportement change, le commentaire change dans le même
  commit.
- **Échouer bruyamment plutôt que silencieusement.** Un `catch` qui journalise sans agir se
  justifie en commentaire.
- **Ne jamais confirmer à l'utilisateur ce qui n'est pas écrit.** L'écran de fin n'affiche
  un lien de partage qu'après confirmation de l'insertion par Supabase — jamais avant.

## Contraintes produit qui pilotent le code

Elles viennent du terrain visé (Android d'entrée de gamme, data chère, navigateur intégré
de WhatsApp et Facebook) et se vérifient à chaque section, pas à la fin :

- **Moins de 260 Ko** au premier affichage, dont **moins de 40 Ko de code applicatif** — le
  socle du framework en consomme déjà environ 175. C'est ce second chiffre qui contraint :
  toute dépendance ajoutée se pèse contre lui.
- **Aucune police custom ne bloque l'affichage du premier texte** (`font-display: swap`).
- Rien ne doit dépendre d'une API absente des webviews in-app. `navigator.share` est un
  bonus, jamais le seul chemin : le repli « copier le lien » existe toujours.
- Le parcours doit rester jouable sur une connexion lente : le texte s'affiche sans
  attendre un appel réseau. La base n'est touchée qu'au démarrage et à la fin.

## Données et vie privée

- La table `evenements` ne contient **aucune donnée personnelle** — jamais de prénom.
- La page `/chronique/[id]` est en **`noindex`** : une chronique ne doit pas remonter dans
  une recherche sur un prénom.
- Le champ `amour` est facultatif et limité à un prénom seul : longueur bornée, espaces
  refusés. Cette validation est côté serveur, pas seulement dans le formulaire.

## Secrets

- **Jamais dans git**, jamais dans une conversation. `.env.local` est ignoré, et le reste
  passe par les variables d'environnement Vercel.
- Attention au préfixe `NEXT_PUBLIC_` : ce qui le porte part dans le navigateur. Seule la
  clé anonyme Supabase peut le porter, jamais la clé de service.
- Les règles RLS de Supabase sont la vraie protection, pas la discrétion de la clé :
  insertion autorisée, lecture par `id` autorisée, **listing interdit**.

## Vérification avant d'annoncer un résultat

- **Prouver, ne pas présumer.** Toute affirmation sur l'état du dépôt ou du déploiement
  s'appuie sur une commande exécutée dans le même tour.
- Un changement de code se relit dans le diff avant d'être annoncé fini.
- Un commit local n'est pas poussé : `git push` puis vérification avant de dire que c'est
  en ligne.
- **Signaler ses propres erreurs**, y compris celles qu'on vient de réparer.

## Journal de bord

`docs/JOURNAL.md` garde ce que l'historique git ne retient pas : les incidents, les
fausses pistes, et ce qui reste bloqué chez quelqu'un d'autre. **Une entrée par section,
écrite quand la section se termine** — jamais reconstruite de mémoire plus tard, sinon
elle ne contiendra que ce qui a bien marché.

## Procédures éprouvées

Dès qu'une procédure non triviale marche (déploiement, migration Supabase, génération de
l'image OG, test dans un webview in-app), la consigner dans `docs/` avec les commandes
exactes et les pièges rencontrés. Une procédure qui marche et qu'on ne note pas est une
procédure à reconstruire.
