# Chronik — front

Ce qui s'exécute dans le navigateur : les cinq écrans, le moteur narratif, et les
contraintes de terrain qui pilotent chaque décision.

Référence produit : `SPEC.md`. Direction artistique : `docs/DIRECTION-ARTISTIQUE.md`,
qui prime sur ce fichier pour tout ce qui touche la couleur, la typographie et le
mouvement. Conventions de code : `CLAUDE.md`.

## 1. Le terrain décide, pas les préférences

Le visiteur type : Android d'entrée de gamme, data chère, et surtout **le navigateur
intégré de WhatsApp ou Facebook** — parce que l'essentiel du trafic arrivera par un lien
partagé. Tout ce qui suit en découle.

| Contrainte | Conséquence directe |
|---|---|
| Moins de 360 Ko au premier affichage | Ce sont les **polices** qui contraignent désormais, pas le code applicatif (§5) |
| Webview in-app | `navigator.share` et `localStorage` peuvent manquer : toujours un repli |
| Connexion lente | Le texte s'affiche sans attendre le réseau |
| Écran de 5 pouces | Une colonne, zones tactiles de 44 px minimum |

## 2. Rendu : ce qui est serveur, ce qui est client

| Écran | Route | Rendu |
|---|---|---|
| Accueil | `/` | Server Component, statique |
| Prénom | `/jouer` | Client — une séquence, une question à la fois |
| Histoire | `/jouer` | Client — état local |
| Fin | `/jouer` | Client |
| Chronique partagée | `/chronique/[id]` | **Server Component** + `generateMetadata` |
| Image d'aperçu | `/chronique/[id]/opengraph-image`, `/opengraph-image` | Serveur (`docs/BACKEND.md` §4) |

Le parcours entier (prénom → histoire → fin) vit dans **une seule route**, `/jouer`, avec
un état local. Pas de route par nœud : une navigation par nœud ajouterait douze
allers-retours sur une connexion lente pour afficher du texte déjà présent.

`/chronique/[id]` est en Server Component pour une raison précise : les métadonnées Open
Graph doivent exister dans le HTML servi, sinon le scraper de Facebook ne voit rien. Un
rendu client casserait le partage, donc le produit.

## 3. Moteur narratif

L'arbre vit dans `contenu/`, en données pures. Le moteur, dans `lib/`, ne connaît aucun
texte.

```ts
// Recursif : un episode varie d'abord selon le genre, puis, dans chaque branche,
// selon la posture. Une forme plate obligerait a recopier la variante de genre
// dans chaque cas de posture, donc a la corriger deux fois.
type Texte =
  | string
  | { selon: "genre"; cas: Record<Genre, Texte> }
  | { selon: "posture"; cas: Record<Posture, Texte> }
  | { selon: "appui"; cas: { oui: Texte; non: Texte } }

type Choix = {
  libelle: Texte
  pose?: { posture: Posture } | { verdict: Verdict }   // pose la variable
  suivant: string
}

type Noeud = {
  id: string
  titre: string                             // titre d'episode, affiche dans le rail
  chapitre: number
  episode: number                           // repere "03 / 07"
  texte: Texte
  question?: Texte
  choix?: Choix[]                           // absent = noeud de lecture simple
  tirage?: "appui"                          // l'aleatoire, isole ici
  suivant?: string                          // "fin" designe la fin calculee
}
```

Quatre règles qui évitent les ennuis :

- **`chapitre` et `episode` sont portés par le nœud, jamais déduits de sa position**
  dans le tableau. L'arbre se ramifie : un compteur déduit mentirait dès qu'une branche
  sauterait un nœud.
- **Le tirage aléatoire est isolé dans `tirage`.** Un `Math.random()` dispersé dans les
  composants rend le parcours intestable et provoque des rendus incohérents entre serveur
  et client.
- **`contenu/` ne contient ni JSX, ni appel réseau, ni fonction.** Un texte qui dépend
  d'une variable le *déclare* (`{ selon: "appui", cas: { ... } }`) au lieu de l'exprimer
  en code. Le contenu reste ainsi relisible et modifiable par quelqu'un qui n'écrit pas
  de code — et on peut réécrire les textes dix fois sans toucher au moteur.
- **La fin est calculée par une fonction pure** `calculerFinId(posture, appui, verdict)`,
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
externe : le parcours ne survit pas à un rechargement, volontairement — mais cette
décision a été prise pour un parcours de quatre-vingt-dix secondes, et elle est
maintenant à revoir (voir plus bas).

Ce qui est conservé, et uniquement ça : après création d'une chronique, l'`id` et le
`jeton_suppression` vont dans `localStorage` pour permettre la suppression plus tard.
**Enveloppé dans un `try/catch`** — `localStorage` peut lever une exception en navigation
privée et dans certaines webviews, et cette exception ne doit jamais casser l'écran de fin.

**Ce choix ne tient plus tout à fait.** `docs/DIRECTION-ARTISTIQUE.md` §7 fixait le seuil :
au-delà d'une quinzaine de minutes de lecture, perdre sa progression sur un rechargement
devient éliminatoire. Depuis le passage au format chronique, l'histoire fait douze épisodes
de 300 à 500 mots, soit dix à quinze minutes. Une sortie vers WhatsApp et un retour
suffisent à tout perdre, et c'est exactement le geste que fait la cible. La reprise locale
est la première chose à ajouter après cette réécriture ; elle n'y est pas encore.

## 5. Typographie et poids

- **Interface, titres, numéros** : Archivo en largeur condensée (66 à 74), le grotesque
  de kiosque du feuilleton.
- **Narration, morale, libellés de choix** : Literata, dessinée pour la lecture longue à
  l'écran et qui tient en inversé — ses pleins ne s'amincissent pas sur fond sombre, ce
  que la plupart des serifs éditoriales ne supportent pas.

Les deux sont auto-hébergées via `next/font`, sous-ensemble latin, `font-display: swap`.
Le détail des rôles et de l'échelle vit dans `docs/DIRECTION-ARTISTIQUE.md` §3.

### Budget, et ce qui contraint vraiment

Mesuré le 8 septembre 2026 sur `next start`, assets compressés, en sommant les fichiers
référencés par le HTML de la page :

| Poste | `/` | `/jouer` | Cible |
|---|---|---|---|
| Socle Next.js + React | 173,2 Ko | 176,9 Ko | incompressible |
| Polices | 128,7 Ko | 128,7 Ko | **< 135 Ko** |
| Textes du parcours | — | 10,3 Ko | voir ci-dessous |
| CSS | 4,9 Ko | 4,9 Ko | < 15 Ko |
| HTML | 3,4 Ko | 2,9 Ko | — |
| **Total premier affichage** | **310,0 Ko** | **324,0 Ko** | **< 330 Ko** |

**La contrainte a changé deux fois de camp.** Le code applicatif du parcours pèse toujours
environ 4 Ko : ce n'est pas lui qui a bougé. Ce sont les **textes**. Le passage au format
chronique — douze épisodes de 300 à 500 mots, dialogués — fait passer le chunk du récit de
7,5 Ko à 18 Ko compressés, et `/jouer` de 313 à 324 Ko.

Il reste donc **six kilo-octets** sous le plafond, et la conséquence est à prendre
maintenant plutôt qu'au moment où elle cassera : `contenu/` est importé statiquement par
`/jouer`, donc **la deuxième catégorie ne peut pas être ajoutée au même import**. Elle
devra arriver par `import()` dynamique, chargé après le choix de la catégorie. Un
`import` de plus dans `lib/parcours.ts` suffirait à faire sauter le budget sans qu'aucun
test ne le voie.

Ce sont les **polices** qui coûtent, et elles seules : 37,8 Ko avant la refonte, 128,7 Ko
après, soit la quasi-totalité de l'augmentation. Trois fichiers sont préchargés et **le
plus gros en pèse 88 à lui seul**. C'est donc contre ce chiffre que se pèse toute décision
typographique, exactement comme on pesait les dépendances contre les 40 Ko applicatifs.

Ce chiffre a déjà servi une fois. La graisse 600 de Literata était chargée sans être
jamais posée — aucun texte narratif n'est en gras, les titres et le mobilier étant portés
par Archivo. La retirer a fait tomber les polices de 165,5 à 128,7 Ko, soit **36,8 Ko sur
un plafond de 330** : une graisse inutilisée coûtait plus cher que tout le code applicatif
du parcours.

**Piste suivante, non chiffrée** : Archivo est chargée en variable sur l'axe de largeur,
sans graisse déclarée, donc sur toute sa plage. C'est vraisemblablement le fichier de
88 Ko. Restreindre la plage se mesure avant de se décider — l'attribution fichier par
famille n'a pas été vérifiée, elle est déduite des tailles.

**`next build` n'affiche pas les tailles** depuis le passage à Turbopack. La mesure se
fait sur le serveur de production : lancer `next start`, extraire du HTML les `/_next/...`
en `.js`, `.css` et `.woff2`, et sommer leur taille transférée (`curl --compressed`).

CSS : Tailwind. Motif : ce qui n'est pas utilisé n'est pas produit, et il n'ajoute aucun
JavaScript à l'exécution — contrairement à toute librairie de composants, qui reste
d'office exclue.

Taille du texte narratif : 17 px minimum, interligne 1,68. On lit ce produit, on ne le
survole pas.

## 6. Rail d'épisode

Le rail remplace la barre de progression : numéro d'épisode à gauche, nuit et nom de
chapitre à droite, filet plein dans l'encre du chapitre. C'est la signature du produit —
on doit reconnaître un écran de Chronik à ce seul élément.

La numérotation est double à dessein. Le nom de chapitre donne l'ambiance, le chiffre
donne le repère : un compteur seul décourage sur un récit long, un nom seul perd le
lecteur qui revient.

La liste des chapitres et des nœuds n'est pas recopiée ici : elle vit dans `SPEC.md` §3,
et une table recopiée devient fausse à la première réécriture.

Le total affiché à droite du numéro d'épisode est celui des **chapitres ouverts du jour**,
pas du récit complet. Annoncer « 03 / 25 » quand douze épisodes sont jouables se paie au
moment où le lecteur bute sur l'écran de pause. Ce total ne se compte pas dans l'écran : il
descend en props depuis le Server Component, seul endroit où l'horloge est lue.

Le rail porte `role="progressbar"` avec `aria-valuenow` sur le numéro d'épisode : un
lecteur d'écran doit savoir où il en est, pas seulement voir un filet.

## 7. Animations

Deux mouvements, et deux seulement.

**Le révélé mot à mot** porte le texte de chaque épisode : 14 ms par mot, 280 ms par mot,
opacité et translation verticale, sans flou. Le découpage se fait une fois au rendu ;
chaque mot porte son index en variable CSS et la cascade est portée par
`animation-delay`. **Aucune boucle d'animation en JavaScript** : animer des dizaines
d'éléments par frame fait chuter le rendu précisément sur les téléphones visés.

Trois règles le rendent supportable sur un récit long :

- **Toujours sautable** — un tap n'importe où dans le texte pose l'épisode entier.
- **Rien de cliquable avant la fin** — un choix pris avant d'avoir lu la question est un
  choix pris au hasard. L'état retient *quel* épisode a été lu, pas un booléen : il
  n'existe donc aucun rendu où les choix du suivant seraient déjà actifs.
- **`prefers-reduced-motion: reduce` affiche le texte d'un bloc.** Avec plus d'animation
  qu'avant, cette règle est plus nécessaire, pas moins.

**Le halo qui dérive** est le seul effet d'ambiance : une lueur ambrée au premier
chapitre, bleu froid au dernier, en cinq paliers portés par `[data-chapitre]`. Le lecteur
ne doit jamais la voir bouger — il constate, trois épisodes plus loin, que le ton a
changé. Cinq valeurs en dur plutôt qu'un `color-mix` : les webviews visées ne le
supportent pas toutes, et un repli silencieux ferait disparaître l'effet sans qu'on le
voie en développement.

La page `/chronique/[id]` n'a **pas** de révélé : un lecteur qui arrive par un lien
partagé doit voir le texte immédiatement, y compris si le JavaScript n'arrive jamais.
L'animation appartient au parcours, pas à la lecture.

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
- Pas de librairie de composants, pas de client Supabase dans le bundle.
- Pas de version dans un nom de fichier : on remplace, on ne juxtapose pas.
- Pas de troisième couleur d'accent : deux encres, jamais mélangées. Un besoin de
  troisième couleur signale un élément qui fait deux choses.
- Pas de blanc pur ni de noir pur : le premier vibre à la lecture, le second vire au gris
  sur les dalles bon marché de la cible.

Le dégradé linéaire et la librairie d'animation, longtemps interdits, ne le sont plus
(`docs/DIRECTION-ARTISTIQUE.md` §10). Aucune librairie d'animation n'a pourtant été
ajoutée : le révélé et le halo tiennent en CSS, et rien ne justifie encore les 34 Ko
qu'une librairie coûterait.
