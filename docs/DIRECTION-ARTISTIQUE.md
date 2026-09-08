# Chronik — direction artistique

`SPEC.md` §4 et §9 laissaient la direction artistique explicitement à définir. Ce fichier
la tranche. Il prime sur la palette provisoire de `app/globals.css` et sur les sections
typographie et animation de `docs/FRONTEND.md`.

## 1. Le parti pris

**Un feuilleton imprimé, la nuit.**

Deux idées croisées, et le croisement est le sujet :

- **La structure vient du feuilleton.** Avant Facebook, la chronique était un serial de
  kiosque : un numéro d'épisode énorme, des filets épais, un résumé de l'épisode
  précédent, une dernière ligne qui laisse en plan. Ces conventions ne sont pas
  décoratives — elles répondent à des problèmes réels d'un récit long, et elles y
  répondent mieux que n'importe quelle animation.
- **L'ambiance vient de la nuit.** Tout ce qui compte dans une chronique arrive après la
  tombée du jour : le téléphone qui vibre, l'ami qui prend à part, la porte qu'on ferme.
  Le fond est sombre, et une source de lumière se déplace lentement avec le récit.

Ce qu'on obtient : la rigueur graphique de l'imprimé, mais en encres claires sur noir
chaud. Rien de rond, rien d'estompé, rien de vaporeux — et pourtant une atmosphère.

**Ce que ce parti pris rejette, nommément** : le sable en dégradé avec serif à mot en
italique coloré et cartes très arrondies. C'est l'apparence par défaut des générateurs de
sites, elle ne dit rien du sujet, et son registre feutré contredit un contenu qui est
direct et populaire.

## 2. Palette

Deux encres, jamais mélangées, sur un fond de nuit. La discipline des deux encres vient
de la bichromie d'imprimerie ; c'est elle qui tient l'ensemble.

| Jeton | Valeur | Rôle |
|---|---|---|
| `--nuit` | `#0F0D0C` | Fond général. Noir **brun**, jamais bleuté. |
| `--nuit-carte` | `#191614` | Surface soulevée : carte d'épisode, champ de saisie. |
| `--craie` | `#EAE2D6` | Texte narratif et titres. Crème, jamais blanc pur. |
| `--craie-basse` | `#9A9086` | Mobilier, légendes, texte secondaire. |
| `--encre-chaude` | `#E8A63F` | Première encre. Ambre. |
| `--encre-froide` | `#7FA6D9` | Seconde encre. Bleu lavé. |
| `--alerte` | `#E2685C` | **Hors palette** : messages d'erreur uniquement. |

### La règle des deux encres

Elles ne servent pas à décorer, elles **racontent où on en est**.

- L'ambre domine au début du récit : filets, numéro d'épisode, segment de progression
  atteint.
- Le bleu prend le dessus à mesure que la confiance se fissure. Au dernier chapitre, le
  rail et la progression sont bleus.
- Elles ne sont **jamais employées ensemble sur un même élément**, et il n'y a jamais de
  troisième couleur d'accent. Un besoin de troisième couleur est le signe qu'un élément
  fait deux choses.

Le blanc pur est proscrit sur ce fond : il vibre et fatigue au bout de deux minutes de
lecture. Le noir pur aussi — sur les dalles bon marché de la cible, un `#000000` vire au
gris et fait ressortir les bandes de compression.

### Contrastes vérifiés

Sur `--nuit`, `--craie` ≈ 15:1, `--craie-basse` ≈ 5,9:1, `--encre-chaude` ≈ 9:1,
`--encre-froide` ≈ 7,6:1. Tous au-dessus de AA, y compris pour le texte de 14 px.
**À revérifier au pixel** si une valeur bouge : c'est la seule partie de ce document qui
se démontre au lieu de se décider.

## 3. Typographie

Deux familles. Elles **remplacent** Lora, elles ne s'y ajoutent pas.

| Rôle | Famille | Réglage |
|---|---|---|
| Narration, morale, libellés de choix | **Literata** | 400 et 600, italique 400 |
| Titres d'épisode, numéros, mobilier | **Archivo** | variable, largeur 66 à 74, graisse 600-700 |

**Literata** est dessinée pour la lecture longue à l'écran et tient en inversé — ses
pleins ne s'amincissent pas sur fond sombre, contrairement à la plupart des serifs
éditoriales. C'est le critère qui décide, pas le goût : on va lire vingt-quatre épisodes
dessus.

**Archivo** en largeur condensée donne le grotesque de kiosque. Elle ne sert **jamais** à
la narration — la distinction serif / sans est le principal levier de direction artistique
du produit, et l'effacer coûterait plus que tout ce qu'on gagnerait.

### Échelle

| Élément | Taille | Détail |
|---|---|---|
| Numéro d'épisode | 46 px | Archivo, largeur 66, graisse 700 |
| Titre d'épisode | 28-34 px | Archivo, largeur 70, 700, capitales |
| Narration | 17 px / 1,68 | Literata 400 |
| Résumé de l'épisode précédent | 13 px | Literata italique, `--craie-basse` |
| Libellé de choix | 15,5 px | Literata 400 |
| Mobilier (compteurs, étiquettes) | 10 px | Archivo 700, capitales, interlettrage 0,16 em |

Aucune police ne bloque le premier texte : `font-display: swap` reste obligatoire.

## 4. La lumière qui dérive

**C'est le seul effet d'ambiance du produit.** Un halo radial derrière la carte
d'épisode, ambre au premier chapitre, bleu au dernier, avec une transition qui s'étale sur
la durée du récit et non sur celle d'un écran.

Le lecteur ne doit jamais la voir bouger. Il doit constater, trois épisodes plus loin, que
le ton a changé.

Coût : un dégradé radial et une interpolation de couleur pilotée par le chapitre courant.
Pas de librairie, pas de canvas, pas d'animation par image.

## 5. Le révélé mot à mot

Le texte d'un épisode s'écrit mot par mot au lieu d'apparaître d'un bloc.

| Réglage | Valeur | Motif |
|---|---|---|
| Cadence | 14 ms par mot | Réglée sur la longueur réelle d'un épisode : à 34 ms, 400 mots mettaient quatorze secondes et le lecteur sautait le révélé dès le deuxième épisode |
| Durée par mot | 280 ms | — |
| Effet | opacité + 0,34 em de translation verticale | Mécanique, comme une composition qui se monte |
| Flou | **aucun** | — |

Le flou a été écarté volontairement. Il donnait au révélé un caractère de parole hésitante
qui servait l'ambiance, mais `filter: blur` sur des dizaines de mots est l'effet le plus
coûteux du lot sur un Android d'entrée de gamme, et un révélé saccadé coûte plus cher en
perception de lenteur qu'il ne rapporte. C'est le prix assumé du croisement.

### Règles non négociables

- **Toujours sautable.** Un tap n'importe où dans le texte affiche l'épisode entier
  immédiatement. Sur un récit long, une animation qu'on ne peut pas couper devient une
  taxe, puis une raison d'abandonner.
- **Zéro JavaScript par image.** Le découpage en mots se fait une fois à l'affichage ;
  chaque mot porte son index en variable CSS et la cascade est portée par
  `animation-delay`. Animer des dizaines d'éléments par frame en JavaScript fait chuter le
  rendu précisément sur les téléphones visés.
- **`prefers-reduced-motion: reduce` affiche le texte d'un bloc.** Avec plus d'animation
  qu'avant, cette règle devient plus nécessaire, pas moins.
- Les boutons de choix n'apparaissent **qu'après** la fin du révélé, ou immédiatement si
  le lecteur l'a sauté. Un choix cliquable avant d'avoir lu la question est un choix pris
  au hasard.

## 6. Grammaire de mise en page

- **Le rail.** Chaque épisode s'ouvre sur un rail horizontal : numéro d'épisode à gauche,
  chapitre et catégorie à droite, filet plein de 2 px en dessous, dans l'encre du
  chapitre. C'est la signature du produit — on doit reconnaître un écran de Chronik à ce
  seul élément.
- **Filets, pas d'ombres.** La séparation se fait par des traits. Les ombres portées et
  les grands rayons de bordure sont exclus : ils appartiennent au registre applicatif
  qu'on refuse.
- **Rayons** : 3 px maximum sur les surfaces, 0 sur les filets et les rails. Aucun élément
  circulaire hors puces de progression.
- **La carte-scène.** Accueil, prénom, épisodes et fin vivent dans un même conteneur qui
  se redimensionne au lieu de changer de page. Le parcours entier tient déjà dans une
  seule route (`app/jouer/page.tsx`) : c'est cette contrainte technique qui rend la carte
  possible, pas l'inverse.
- **Zones tactiles de 44 px minimum**, une seule colonne, mise en page pensée pour 5
  pouces d'abord. Une variante large est un confort, jamais le point de départ.

## 7. Ce que l'histoire longue impose

- **Un chapitre est une nuit.** « Deuxième nuit » ouvre sur un écran de respiration : fond
  seul, deux lignes, aucun bouton pendant une seconde. C'est un point de sortie honnête —
  on referme là et on revient.
- **La numérotation est double** : `DEUXIÈME NUIT · ÉPISODE 07 / 24`. Le nom donne
  l'ambiance, le chiffre donne le repère. Un compteur seul décourage à l'épisode trois ;
  un nom seul perd le lecteur qui revient.
- **Le résumé de l'épisode précédent** est obligatoire dès le deuxième épisode d'un
  chapitre : trois lignes en italique, en `--craie-basse`. C'est la convention la plus
  utile héritée du feuilleton, et la seule réponse solide au lecteur qui revient deux
  jours plus tard.
- **La reprise devient éliminatoire.** Le seuil est déjà franchi : douze épisodes de 300 à
  500 mots font dix à quinze minutes de lecture. Perdre sa progression sur un rechargement
  était acceptable sur un parcours de quatre-vingt-dix secondes, plus maintenant. Sauvegarde locale, **dans un `try/catch`** :
  `localStorage` lève une exception en navigation privée et dans certaines webviews, et
  cette exception ne doit jamais casser l'écran en cours.
- **Le titre d'épisode devient un champ du nœud.** Les trois éléments ci-dessus en
  dépendent, et `types/narration.ts` ne le porte pas aujourd'hui.

## 8. Écran par écran

| Écran | Ce que la DA y impose |
|---|---|
| **Accueil** | Titre en Archivo condensé capitales, grille de catégories en cartes à filet. Les trois verrouillées sont désaturées et répondent au tap par un refus animé court, jamais par rien. |
| **Prénom** | Séquence dans la carte, une question à la fois, la précédente repliée en ligne résumée. Dès le prénom saisi, la première ligne de l'épisode 1 s'écrit en dessous, interpolée : la personnalisation devient tangible avant de commencer. |
| **Histoire** | Rail, titre, révélé mot à mot, choix en cartes à filet marquées A / B. Le tirage du doute devient une scène : un temps d'arrêt et un basculement d'encre, au lieu d'un `Math.random()` invisible. |
| **Fin** | Le verdict se construit : fond seul, le titre frappe, la morale en italique se dévoile, puis les boutons. Le nombre de fins restantes s'affiche **ici**, jamais à l'accueil où il éventre le suspense. |
| **Chronique partagée** | Même grammaire, sans choix. Le rendu reste serveur. Le CTA de retour de boucle se révèle à la fin de la lecture, il n'est pas posé en bas de page. |

## 9. Accessibilité

- `lang="fr"` sur le document, contraste AA sur tout texte, choix en vrais `<button>`.
- Le changement d'épisode est annoncé par une région `aria-live` polie. **Le révélé mot à
  mot ne doit pas produire vingt-quatre annonces** : la région reçoit le texte complet en
  une fois, indépendamment de l'animation visuelle.
- Pas de `:hover` comme seul état : tout passe par `:active` et `:focus-visible`.
- Le focus clavier reste visible sur fond sombre — contour dans l'encre du chapitre, pas
  un `outline: none`.

## 10. Ce qui est levé, ce qui tient

**Levé** — plafond de 260 Ko, budget de 40 Ko applicatifs, animation unique, interdiction
de librairie d'animation, interdiction de dégradé.

**Maintenu** — et ce ne sont pas des règles de performance :

- Pas d'émoji dans l'interface : icônes natives.
- Pas de version dans un nom de fichier.
- `/chronique/[id]` reste un Server Component : l'Open Graph doit être dans le HTML servi,
  sinon le lien partagé arrive nu et le produit s'arrête là.
- `dvh` et non `vh` ; replis systématiques sur `navigator.share`, `navigator.clipboard` et
  `localStorage`.
- Aucune confirmation à l'utilisateur de ce qui n'est pas écrit : le lien de partage
  n'apparaît qu'après confirmation de l'insertion par Supabase, animation comprise. Une
  chorégraphie ne démarre pas sur une promesse.

## 11. Conséquences sur le code existant

À traiter, dans cet ordre :

1. **`app/globals.css`** — la palette provisoire (`--color-papier`, `--color-encre`) et son
   commentaire « la direction artistique est hors scope » sautent au profit des jetons du
   §2. Le `@keyframes apparition` est remplacé par le moteur de révélé du §5.
2. **`app/layout.tsx`** — `Lora` est remplacée par Literata et Archivo. Remplacement, pas
   juxtaposition.
3. **`components/Lora-SemiBold.ttf` et `next.config.ts`** — **piège** : l'image Open Graph
   lit cette police sur le disque à la génération, et `outputFileTracingIncludes` la
   déclare explicitement parce que l'analyse de dépendances ne la voit pas. Changer la
   police narrative sans changer ce fichier **et** ces deux chemins casse l'aperçu de
   partage en production, silencieusement, alors que tout passe en local.
4. **`app/chronique/[id]/opengraph-image.tsx` et `app/opengraph-image.tsx`** — l'aperçu doit
   suivre la DA. Un aperçu sombre se comporte différemment dans un fil WhatsApp ou
   Facebook : à vérifier en conditions réelles avant de figer.
5. **`types/narration.ts`** — ajout du titre d'épisode, et `segment: 1|2|3|4|5` figé ne
   tient plus pour une histoire à chapitres.
6. **`docs/FRONTEND.md`** — les §5 (typographie et budget), §7 (animations) et §10
   (interdits) contredisent ce document tant qu'ils ne sont pas réécrits.
7. **`SPEC.md` §2** — l'objectif de poids doit être réécrit ou ce fichier le contredit. La
   cible mesurée après refonte est de l'ordre de 330 Ko au premier affichage contre 215,6
   aujourd'hui. **Ce chiffre est une estimation, pas une mesure** : il se confirme sur
   `next start`, comme le veut la procédure du §5 de `docs/FRONTEND.md`.
