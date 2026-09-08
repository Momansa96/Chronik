# Chronik — spec du projet (sprint MVP)

## 1. Concept

Une PWA de chroniques interactives personnalisées : l'utilisateur choisit une catégorie d'histoire, entre son prénom, devient le personnage principal, et vit une histoire à embranchements (choix + événements aléatoires) qui se termine sur l'une de plusieurs fins possibles. À la fin, il peut partager sa chronique via un lien unique, relisible par d'autres sans pouvoir la modifier.

Inspiration assumée : le format des "chroniques" très populaires sur Facebook en Afrique francophone (histoires en épisodes, souvent romantiques/dramatiques, ton direct, parfois osé, avec une morale de fin).

**Le produit, c'est le texte.** L'application n'est qu'un liseur avec des boutons : si les textes n'ont pas de voix, aucune qualité technique ne rattrape le produit. Les textes s'écrivent donc en premier, le moteur ensuite.

## 2. Objectif du sprint (une semaine)

Sortir une seule catégorie complète et jouable de bout en bout, avec une **boucle de partage qui boucle** : le lien partagé donne envie d'être cliqué, et le lecteur qui l'ouvre peut jouer la sienne en un tap.

**Définition du succès pour le sprint** : un utilisateur arrive sur le site, choisit la catégorie, entre son prénom, vit l'histoire jusqu'à une fin, partage un lien qui s'affiche avec un aperçu personnalisé dans WhatsApp et Facebook, et le destinataire peut lancer sa propre chronique depuis cette page.

Pas de compte utilisateur, pas de plusieurs catégories actives.

### Contexte d'usage à ne pas perdre de vue

Cible : Afrique francophone, mobile, Android d'entrée de gamme, data chère et lente. Conséquences qui portent des décisions techniques réelles :

- Le lien partagé s'ouvrira le plus souvent dans le **navigateur intégré de Facebook ou WhatsApp**, pas dans Chrome. C'est là qu'il faut tester.
- Objectif de poids : **moins de 360 Ko** au premier affichage. Mesuré le 8 septembre 2026 après la refonte du front : 347 Ko sur l'accueil, 350 Ko sur `/jouer`. Le plafond a été relevé de 260 à 360 Ko en connaissance de cause, avec la direction artistique (`docs/DIRECTION-ARTISTIQUE.md`) — sur une 3G, cela reporte le premier texte de trois à six ou sept secondes environ. Ce qui contraint désormais n'est plus le code applicatif, qui pèse environ 4 Ko, mais les **polices** : 165 Ko à elles seules. Aucune ne bloque l'affichage du premier texte (`font-display: swap`).
- Tester au moins une fois en connexion bridée (3G) sur un vrai téléphone.

## 3. Catégorie retenue pour le MVP : "Amour et trahison"

Les autres catégories (Action, Success story, Piquant) apparaissent en grisé sur l'écran d'accueil avec la mention "Bientôt" — visibles mais non cliquables.

### Variables du parcours

| Variable | Type | Origine |
|---|---|---|
| `prenom` | texte | saisi par l'utilisateur |
| `genre` | `h` / `f` | choisi par l'utilisateur, sur l'écran du prénom |
| `amour` | texte | saisi par l'utilisateur (facultatif) ; à défaut, tiré dans un pool de 6-8 prénoms |
| `posture` | `charme` / `prudence` | choix A — **compte dans la fin** |
| `doute` | booléen | événement aléatoire (tirage 50/50) |
| `verdict` | `pardon` / `rupture` | choix C |

### Conventions d'écriture

- Les textes sont écrits **au présent de narration ou au passé composé**, en phrases courtes, avec du dialogue. Ton oral, direct. On relit à voix haute : si ça ne se dit pas, ça se réécrit.
- **Pas de parenthèses d'accord** à l'écran : jamais `serein(e)`, jamais `il/elle`. On écrit d'abord pour éviter l'accord ; quand c'est impossible, on note les deux variantes `[masculin/féminin]` et le moteur choisit selon `genre`.
- `{prenom}` et `{amour}` sont interpolés à l'affichage.

### Arbre narratif

**N1 — Intro (fixe)**

> Cotonou, vendredi soir. {prenom} n'avait rien prévu ce soir-là. Passer, saluer, rentrer.
>
> Et puis il y a eu ce mariage improvisé dans la cour d'à côté. La sono trop forte, les chaises en plastique, tout le quartier debout.
>
> C'est là que {amour} a traversé la foule. Un regard. Un seul.
>
> {prenom} a su, à cet instant précis, que la soirée n'allait pas se passer comme prévu.

→ N2

**N2 — Choix A (posture)**

Question : "Comment {prenom} joue le coup ?"
- "Droit au but. Le charme, assumé." → `posture = charme`
- "Doucement. Observer d'abord." → `posture = prudence`

→ N3

**N3 — Montée de la relation** (texte varie selon `posture`)

- Si `charme` :
  > {prenom} n'a pas perdu de temps.
  >
  > Trois semaines, et ils sont de toutes les sorties. Les baptêmes, les anniversaires, les dimanches au maquis. Tout le quartier a compris.
  >
  > « Vous formez un beau couple hein. » {prenom} sourit. {prenom} y croit.

- Si `prudence` :
  > {prenom} a pris son temps.
  >
  > Des messages jusqu'à deux heures du matin. Des « tu dors ? » auxquels on répond toujours non.
  >
  > Personne ne sait rien. Et c'est justement ça qui rend la chose si bonne.

→ N4

**N4 — Événement aléatoire (50/50)**

- Résultat A → `doute = true` :
  > Un soir, chez {amour}, le téléphone se met à vibrer. Une fois. Deux fois. Six fois.
  >
  > {prenom} ne cherchait rien. L'écran s'allume tout seul, posé là sur la table.
  >
  > Un prénom. Encore. Et encore.
  >
  > {amour} retourne le téléphone, l'air de rien. « C'est le boulot. » À onze heures du soir.

- Résultat B → `doute = false` :
  > Les semaines passent, et rien ne cloche.
  >
  > {amour} appelle le matin, écrit le soir, présente {prenom} à sa mère un dimanche.
  >
  > {prenom} n'a jamais été aussi tranquille dans une histoire. Vraiment jamais.
  >
  > C'est peut-être ça, le problème.

→ N5

**N5 — Choix B (immersion, sans impact sur les variables)**

> Rachida n'a rien demandé. Elle a juste regardé {prenom} et lâché :
>
> « Je dis rien. Je dis juste : ouvre les yeux. »

Question : "Que fait {prenom} ?"
- "Balayer. Faire confiance."
- "Poser des questions, mine de rien."

→ N6 (les deux options mènent au même nœud)

**N6 — Le secret éclate** (texte varie selon `doute`)

- Si `doute = true` :
  > Le prénom sur l'écran avait un visage.
  >
  > Une amie les a vus sortir d'un maquis, un mardi, en plein après-midi. Elle a pris la photo avant même de réfléchir.
  >
  > Six mois. Ça durait depuis six mois.
  >
  > Et tout le monde savait, sauf {prenom}.

- Si `doute = false` :
  > Une conversation restée ouverte. Un téléphone posé, un écran qui ne s'éteint pas assez vite.
  >
  > {prenom} n'a lu que trois lignes. Trois lignes ont suffi.
  >
  > Aucun signe, aucun soupçon, rien. {amour} avait juste été très, très [fort/forte].

→ N7

**N7 — Choix C (confrontation)**

> {prenom} pose le téléphone. {amour} ne dit rien. Il n'y a plus rien à expliquer.

Question : "Face à la vérité, que fait {prenom} ?"
- "Pardonner. Essayer de recoller." → `verdict = pardon`
- "Rompre. Ce soir. Définitif." → `verdict = rupture`

→ N8

**N8 — Fin (calculée sur `posture` × `doute` × `verdict`)**

| `posture` | `doute` | `verdict` | `fin_id` | Titre | Morale |
|---|---|---|---|---|---|
| charme | false | pardon | `charme_serein_pardon` | Une seconde chance, en public | "{prenom} a tout vécu devant les autres, y compris ça. Recommencer, c'est encore une façon d'y croire." |
| charme | false | rupture | `charme_serein_rupture` | Le prix de la confiance | "Aimer fort et vite, ça ne protège de rien. {prenom} l'a appris en une soirée." |
| charme | true | pardon | `charme_doute_pardon` | Le pardon devant tout le monde | "{prenom} pardonne. Le quartier jugera, comme toujours. Mais le doute, lui, ne repart jamais vraiment." |
| charme | true | rupture | `charme_doute_rupture` | La rupture au grand jour | "{prenom} avait vu venir la trahison, et n'a pas fait semblant. La rupture est nette. Presque libératrice." |
| prudence | false | pardon | `prudence_serein_pardon` | Recommencer en silence | "{prenom} a construit cette histoire loin des regards. {prenom} la répare de la même façon, sans rien demander à personne." |
| prudence | false | rupture | `prudence_serein_rupture` | Le calme d'après | "Personne ne savait pour eux. Personne ne saura pour la rupture. {prenom} referme l'histoire comme {prenom} l'avait ouverte : en silence." |
| prudence | true | pardon | `prudence_doute_pardon` | Le doute qu'on garde pour soi | "{prenom} pardonne en silence, comme {prenom} a aimé : sans témoin. Le doute reste, lui aussi, sans témoin." |
| prudence | true | rupture | `prudence_doute_rupture` | La sortie discrète | "{prenom} n'avait rien dit à personne. Il n'y a donc rien à expliquer. C'est ce qui rend la rupture si simple." |

Les huit fins partagent la structure du parcours mais pas leur formulation : `posture` doit se **sentir** dans la fin, sinon le premier choix — le plus engageant — n'a servi à rien.

## 4. Écrans (flux UI/UX)

1. **Accueil** — nom de l'app, grille de catégories (2 colonnes), une seule active, bouton "Commencer"
2. **Prénom** — champ prénom, sélecteur de genre (2 boutons), champ facultatif "le prénom de l'autre", bouton "Démarrer l'histoire"
3. **Histoire** — rail d'épisode (numéro, nuit, nom de chapitre), titre d'épisode, texte narratif révélé mot à mot, boutons de choix quand applicable
4. **Fin** — titre de la fin, morale en italique, bouton principal "Partager ma chronique", bouton secondaire "Recommencer"
5. **Chronique partagée** (`/chronique/[id]`) — lecture seule, puis **CTA "Et toi, ça finit comment ?"** qui lance une nouvelle partie

### Principes UI/UX retenus

- Distinction visuelle claire entre le texte narratif (serif) et les éléments d'interface (grotesque condensé)
- Rail d'épisode visible pendant toute l'histoire pour renforcer la sensation de feuilleton plutôt que de simple lecture. La numérotation est double — nuit et numéro d'épisode : le nom donne l'ambiance, le chiffre donne le repère
- Le texte de chaque épisode se révèle mot à mot, et le révélé est **toujours sautable d'un tap**
- Le nombre de fins restantes s'affiche sur l'écran de fin, jamais à l'accueil où il éventre le suspense
- Catégories non disponibles visibles mais grisées, avec mention "Bientôt" — donne une impression de contenu à débloquer
- Le partage est toujours l'action visuellement principale sur l'écran de fin
- La page partagée n'est **jamais un cul-de-sac** : elle se termine sur l'invitation à jouer

La direction artistique — palette, typographies, mouvement — est tranchée dans
`docs/DIRECTION-ARTISTIQUE.md` : **un feuilleton imprimé, la nuit**. Ce document fait foi
pour tout ce qui touche à l'apparence ; la présente section ne décrit que le flux.

## 5. Partage — le cœur du sprint

Le partage est ce qui décide du succès du produit, donc il est spécifié, pas laissé en fin de liste.

- **Image Open Graph dynamique** : `/chronique/[id]/opengraph-image` génère une image portant le prénom, le titre de la fin et le nom de l'app. Sans cet aperçu, le lien collé dans WhatsApp ou Facebook est un lien nu que personne ne clique.
- **Métadonnées** : `og:title` = titre de la fin, `og:description` = morale interpolée, `twitter:card = summary_large_image`.
- **Partage natif** : bouton utilisant `navigator.share` quand disponible, repli sur copie du lien.
- **Retour de boucle** : le CTA de la page partagée crée une nouvelle partie. C'est la mécanique qui transforme un partage en joueur.

## 6. Modèle de données

```
table: chroniques
- id (nanoid 8 caractères) — clé primaire, utilisé dans l'URL /chronique/[id]
- prenom (texte)
- genre (texte — 'h' | 'f')
- amour (texte)
- amour_saisi (booléen — vrai si l'utilisateur a entré le prénom, faux si tirage)
- posture (texte)
- doute (booléen)
- verdict (texte)
- fin_id (texte)
- created_at (timestamp)

table: evenements
- id (uuid)
- type (texte — 'demarrage' | 'fin_atteinte' | 'partage_clique' | 'lecture_partagee')
- chronique_id (texte, nullable)
- created_at (timestamp)
```

`evenements` existe pour une seule raison : **le taux de complétion est incalculable sans elle.** `chroniques` ne contient que les parties terminées, donc sans le dénominateur (`demarrage`), la décision d'après-sprint (§9) se prendrait à l'aveugle. Aucune donnée personnelle dans cette table.

Pas de table utilisateur, pas d'authentification. L'arbre narratif (textes, embranchements) reste en dur côté code, pas en base.

## 7. Architecture technique

- **Frontend** : Next.js, déployé sur Vercel
- **Backend léger** : Supabase (deux tables, pas d'Auth)
- **Moteur narratif** : un module générique qui lit un **JSON de nœuds**, pas un enchaînement d'écrans codé en dur. Un nœud porte : un identifiant, un texte (fonction des variables), des choix éventuels, et le nœud suivant. Motif : les textes seront réécrits dix fois et une deuxième catégorie arrivera vite. Pas de sur-ingénierie au-delà de ça.
- **Génération du lien** : à la fin du parcours, insertion dans `chroniques`, affichage de l'URL `/chronique/[id]`
- **Page de lecture partagée** : route en lecture seule qui recharge les variables depuis la base et réaffiche le texte interpolé de la fin obtenue, sans rejouer les choix

## 8. Prénom de l'autre : arbitrage assumé

Le champ est **dans le scope** : "regarde, c'est toi et moi" est le carburant du partage, et le coût de développement est marginal.

Le risque l'est moins : un lien public qui nomme une personne réelle comme l'infidèle peut servir à humilier quelqu'un. Garde-fous retenus :

- Champ **facultatif**, prénom seul — pas de nom complet (longueur limitée, espaces refusés)
- Page partagée en **`noindex`** : une chronique ne doit pas remonter dans une recherche sur un prénom
- Mention "fiction" visible sur la page partagée
- Le créateur repart avec un moyen de supprimer sa chronique

## 9. Hors scope pour ce sprint

- **PWA / service worker** — sorti volontairement : personne n'installe une PWA avant d'avoir aimé le produit, et l'installabilité ne fonctionne pas dans les navigateurs intégrés où arriveront les visiteurs. À reprendre une fois l'usage prouvé.
- Catégories Action, Success story, Piquant (prévues, pas construites)
- Compte utilisateur / historique des chroniques jouées
- Troisième option "vengeance" au choix de confrontation

## 10. Ordre de construction

1. **Écrire les huit nœuds et les huit fins.** Relecture à voix haute. C'est le vrai risque du sprint.
2. Moteur de nœuds + écrans accueil / prénom / histoire.
3. Écran de fin + insertion Supabase + page `/chronique/[id]`.
4. Image OG dynamique, partage natif, CTA de retour de boucle.
5. Test sur Android réel dans le navigateur intégré de WhatsApp et Facebook, poids de page, événements de mesure, déploiement.

## 11. Décisions

**Tranché — le produit s'appelle Chronik.** Court, mémorisable, cherchable : "Chroniques"
était générique et introuvable en recherche. Reste à sécuriser le domaine.

**Tranché — les prénoms de l'intérêt amoureux** sont tirés dans deux pools de sept,
choisis selon le genre du joueur : on tire toujours dans le pool opposé
(`contenu/amour-et-trahison.ts`).

**En attente — la direction artistique complète** (palette, typographies, ton visuel).

## 12. Prochaines étapes après le sprint

- Mesurer le **taux de complétion** (`fin_atteinte` / `demarrage`) et le **taux de partage** (`partage_clique` / `fin_atteinte`) avant d'investir dans les catégories suivantes
- Mesurer la conversion de la boucle : `lecture_partagee` → `demarrage`
- Étendre l'arbre narratif ou ouvrir une deuxième catégorie selon les retours
