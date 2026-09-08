# Chronik — front

Ce qui s'exécute dans le navigateur : les cinq écrans, le moteur narratif, et les
contraintes de terrain qui pilotent chaque décision.

Référence produit : `SPEC.md`. Conventions de code : `CLAUDE.md`.

## 1. Le terrain décide, pas les préférences

Le visiteur type : Android d'entrée de gamme, data chère, et surtout **le navigateur
intégré de WhatsApp ou Facebook** — parce que l'essentiel du trafic arrivera par un lien
partagé. Tout ce qui suit en découle.

| Contrainte | Conséquence directe |
|---|---|
| Moins de 40 Ko de code applicatif | Une seule police chargée, pas de librairie d'animation, pas de librairie UI |
| Webview in-app | `navigator.share` et `localStorage` peuvent manquer : toujours un repli |
| Connexion lente | Le texte s'affiche sans attendre le réseau |
| Écran de 5 pouces | Une colonne, zones tactiles de 44 px minimum |

## 2. Rendu : ce qui est serveur, ce qui est client

| Écran | Route | Rendu |
|---|---|---|
| Accueil | `/` | Server Component, statique |
| Prénom | `/jouer` | Client — un formulaire |
| Histoire | `/jouer` | Client — état local |
| Fin | `/jouer` | Client |
| Chronique partagée | `/chronique/[id]` | **Server Component** + `generateMetadata` |
| Image d'aperçu | `/chronique/[id]/opengraph-image`, `/opengraph-image` | Serveur (`docs/BACKEND.md` §4) |

Le parcours entier (prénom → histoire → fin) vit dans **une seule route**, `/jouer`, avec
un état local. Pas de route par nœud : une navigation par nœud ajouterait huit
allers-retours sur une connexion lente pour afficher du texte déjà présent.

`/chronique/[id]` est en Server Component pour une raison précise : les métadonnées Open
Graph doivent exister dans le HTML servi, sinon le scraper de Facebook ne voit rien. Un
rendu client casserait le partage, donc le produit.

## 3. Moteur narratif

L'arbre vit dans `contenu/`, en données pures. Le moteur, dans `lib/`, ne connaît aucun
texte.

```ts
type Texte =
  | string
  | { selon: "posture"; cas: Record<Posture, string> }
  | { selon: "doute"; cas: { oui: string; non: string } }

type Choix = {
  libelle: string
  pose?: { posture: Posture } | { verdict: Verdict }   // pose la variable
  suivant: string
}

type Noeud = {
  id: string
  segment: 1 | 2 | 3 | 4 | 5               // position dans la barre de progression
  texte: Texte
  question?: string
  choix?: Choix[]                           // absent = noeud de lecture simple
  tirage?: "doute"                          // N4 : l'aleatoire, isole ici
  suivant?: string                          // "fin" designe la fin calculee
}
```

Trois règles qui évitent les ennuis :

- **Le tirage aléatoire est isolé dans `tirage`.** Un `Math.random()` dispersé dans les
  composants rend le parcours intestable et provoque des rendus incohérents entre serveur
  et client.
- **`contenu/` ne contient ni JSX, ni appel réseau, ni fonction.** Un texte qui dépend
  d'une variable le *déclare* (`{ selon: "doute", cas: { ... } }`) au lieu de l'exprimer
  en code. Le contenu reste ainsi relisible et modifiable par quelqu'un qui n'écrit pas
  de code — et on peut réécrire les textes dix fois sans toucher au moteur.
- **La fin est calculée par une fonction pure** `calculerFin(posture, doute, verdict)`,
  partagée avec le serveur. Le serveur la recalcule de son côté (`docs/BACKEND.md` §3) :
  la même fonction, deux appels, aucune divergence possible.

### Interpolation et accord

`{prenom}` et `{amour}` sont remplacés à l'affichage. La notation `[masculin/féminin]` de
la spec est résolue par la même fonction, selon `genre`.

Les textes sont d'abord écrits pour **éviter** l'accord ; la notation est l'exception, pas
la règle. Un test unitaire vérifie qu'aucun texte rendu ne contient plus de `[`, `/` ou
`{` : c'est le seul moyen de ne pas afficher un `[fort/forte]` en production.

## 4. État du parcours

Un `useReducer`, un objet `{ noeudCourant, variables }`. Pas de gestionnaire d'état
externe : le parcours dure quatre-vingt-dix secondes et ne survit pas à un rechargement,
volontairement.

Ce qui est conservé, et uniquement ça : après création d'une chronique, l'`id` et le
`jeton_suppression` vont dans `localStorage` pour permettre la suppression plus tard.
**Enveloppé dans un `try/catch`** — `localStorage` peut lever une exception en navigation
privée et dans certaines webviews, et cette exception ne doit jamais casser l'écran de fin.

## 5. Typographie et poids

- **Interface** : police système (`system-ui`), zéro octet téléchargé.
- **Narration** : une seule police serif, auto-hébergée via `next/font`, sous-ensemble
  latin, `font-display: swap`. Un seul graisse si possible, deux au maximum.

La distinction serif / sans-serif est le principal levier de direction artistique
disponible sans budget de chargement (`SPEC.md` §4).

### Budget, et ce qu'il contraint vraiment

Mesuré le 7 septembre 2026 sur le squelette — une page qui n'affiche qu'un titre, servie
par `next start`, assets compressés :

| Poste | Mesuré à vide | Cible |
|---|---|---|
| Socle Next.js + React | 172,7 Ko | incompressible |
| CSS | 3,9 Ko | < 15 Ko |
| Police narrative | 37,8 Ko | < 40 Ko |
| HTML | 6,0 Ko | — |
| Code applicatif | 0 Ko | **< 40 Ko** |
| **Total premier affichage** | **215,6 Ko** | **< 260 Ko** |

Le socle du framework consomme les deux tiers du plafond avant qu'on ait écrit une ligne.
Le seul chiffre qui contraint donc réellement une décision, c'est **les 40 Ko de code
applicatif** : c'est lui qu'on oppose à toute dépendance qu'on serait tenté d'ajouter.

**`next build` n'affiche plus les tailles** depuis le passage à Turbopack. La mesure se
fait sur le serveur de production : lancer `next start`, récupérer les assets référencés
par le HTML de la page, sommer leur taille transférée. À outiller en S5.

CSS : Tailwind. Motif : ce qui n'est pas utilisé n'est pas produit, et il n'ajoute aucun
JavaScript à l'exécution — contrairement à toute librairie de composants, qui est
d'office exclue.

Taille du texte narratif : 18 px minimum. On lit ce produit, on ne le survole pas.

## 6. Barre de progression

Cinq segments, correspondant aux nœuds :

| Segment | Nœuds |
|---|---|
| 1 | N1 · N2 |
| 2 | N3 |
| 3 | N4 |
| 4 | N5 · N6 |
| 5 | N7 · N8 |

Le segment est porté par le nœud lui-même (champ `segment`), pas déduit d'un compteur :
l'arbre changera, le compteur mentirait.

## 7. Animations

Une transition unique : fondu court sur le changement de texte. Rien d'autre, et aucune
librairie.

`prefers-reduced-motion: reduce` supprime la transition. Sur un téléphone lent, une
animation ratée coûte plus cher en perception de lenteur qu'elle ne rapporte.

## 8. Pièges des navigateurs intégrés

À traiter dès l'écriture, pas au test final :

- **`100vh` est faux** dans ces webviews (la barre d'adresse est comptée) : utiliser `dvh`.
- **`navigator.share` peut être absent** : le bouton « Copier le lien » n'est pas un repli
  caché, il est toujours présent. Il est même ce que rend le serveur : la capacité se lit
  après hydratation (`useSyncExternalStore`), donc le partage natif *s'ajoute*, il ne
  remplace jamais.
- **`navigator.clipboard` peut manquer ou refuser** (contexte non sécurisé, webview
  restreinte) : dernier repli, `app/jouer/BoutonPartage.tsx` affiche le lien dans un champ
  sélectionné. On ne dit jamais « lien copié » sans que la copie ait eu lieu.
- **Pas de `:hover`** : tout état visuel de bouton passe par `:active` et `:focus-visible`.
- **Le retour arrière du navigateur** ne doit pas sortir du parcours en cours sans
  prévenir.
- **Pas d'installation PWA** possible ici : c'est une des raisons de l'avoir sortie du
  scope (`SPEC.md` §9).

## 9. Accessibilité minimale

`lang="fr"` sur le document. Contraste AA sur le texte narratif. Les choix sont de vrais
`<button>`, atteignables au clavier. Le changement de nœud est annoncé par une région
`aria-live` polie — un lecteur d'écran doit entendre le nouveau texte, pas rester sur
l'ancien.

## 10. Interdits

- Pas d'émoji dans l'interface — icônes natives de la plateforme.
- Pas de dégradé linéaire.
- Pas de librairie de composants, pas de librairie d'animation, pas de client Supabase
  dans le bundle.
- Pas de version dans un nom de fichier : on remplace, on ne juxtapose pas.
