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
- Objectif de poids : **moins de 330 Ko** au premier affichage. Mesuré le 11 septembre 2026, après le passage à « Le poids d'un mariage » : 310 Ko sur l'accueil, **324 Ko sur `/jouer`**. Le récit est trois fois et demie plus long qu'avant et pèse le même poids, pour une seule raison : seuls les chapitres publiés partent dans le bundle (SPEC §3, *Livraison en feuilleton*). Sans ce découpage, `/jouer` faisait 346 Ko — seize au-dessus du plafond, pour dix-huit épisodes que personne ne pouvait encore lire. Ce qui contraint n'est toujours pas le code applicatif mais les **polices** : 129 Ko à elles seules, dont aucune ne bloque l'affichage du premier texte (`font-display: swap`).
- Tester au moins une fois en connexion bridée (3G) sur un vrai téléphone.

## 3. Catégorie retenue pour le MVP : "Le poids d'un mariage"

Les autres catégories (Action, Success story, Piquant) apparaissent en grisé sur l'écran d'accueil avec la mention "Bientôt" — visibles mais non cliquables.

Abidjan. Un couple, trois enfants en cinq ans, un anniversaire oublié et une carte
d'hôtel qui tombe d'une poche. Le lecteur est l'époux trahi, du premier matin jusqu'à
six ans plus tard.

### Livraison en feuilleton

**Le récit entier est écrit — 25 épisodes, 7 chapitres — mais il se publie chapitre par
chapitre.** C'est ce qui fait revenir le lendemain, et c'est la seule raison d'être de la
pause : elle n'est pas une fin, c'est un rendez-vous.

**Un chapitre s'ouvre tout seul à sa date.** Chaque entrée de `chapitres`, dans
`contenu/le-poids-d-un-mariage.ts`, porte son nom, son instant d'ouverture et le teaser
affiché quand on le termine. Publier la suite, c'est écrire une date — il n'y a pas de
geste le matin, donc pas de matin où le geste est oublié.

Les dates sont en UTC, qui est l'heure d'Abidjan, et **elles sont lues sur le serveur** :
`/jouer` et l'accueil sont des Server Components qui calculent la borne du jour et la
descendent en props. Sur l'horloge du téléphone, un Android d'entrée de gamme mal réglé
ouvrirait le dernier chapitre le premier jour, et il n'y aurait plus de feuilleton. Les
deux pages se régénèrent toutes les quinze minutes, pour qu'un lecteur arrivé à 06h05 ne
lise pas une version mise en cache la veille.

Le récit entier est donc dans le bundle, y compris ce qui n'est pas encore ouvert. C'était
impossible quand les 25 épisodes coûtaient 22 Ko sur un budget déjà dépassé ; la mesure du
14 septembre donne **17 Ko** pour les treize épisodes qui restaient, et `/jouer` à
**219 Ko**, sous le plafond. Le jour où un deuxième récit fera déborder ce budget, la
sortie est le chargement à la demande par chapitre — pas le retour au geste manuel.

Ce qui arrête le parcours n'est plus une frontière déclarée mais le numéro de chapitre du
nœud **où l'on va** : un chapitre pas encore ouvert existe dans le bundle, on peut donc
lire son numéro. Un identifiant faux reste une erreur bruyante, et ne se déguise plus en
pause au milieu du récit.

**Rythme actuel : un chapitre par jour à 06h00 UTC, du 11 au 18 septembre 2026.**

### Variables du parcours

| Variable | Type | Origine |
|---|---|---|
| `prenom` | texte | saisi par l'utilisateur |
| `genre` | `h` / `f` | choisi par l'utilisateur, sur l'écran du prénom |
| `amour` | texte | saisi par l'utilisateur (facultatif) ; à défaut, tiré dans un pool de sept prénoms |
| `posture` | `face` / `silence` | choix A, épisode 2 — **compte dans la fin** |
| `appui` | booléen | tirage 50/50 à l'épisode 16 : la famille répond, ou pas |
| `verdict` | `justice` / `oubli` | choix C, épisode 25 |

`posture` est la seule variable posée avant le chapitre 5 — le choix de l'épisode 12 ne
pose rien, ses deux branches se rejoignent. `appui` et `verdict` arrivent avec les
chapitres 5 et 7 ; **aucune chronique n'est donc enregistrée ni partagée tant que le
dernier chapitre n'est pas ouvert** — il n'y a pas de fin à calculer, et on ne montre pas
un partage qui n'aurait rien de personnel à montrer.

### Conventions d'écriture

- **Première personne.** Le lecteur *est* le personnage : « je me lève », pas « {prenom} se lève ». Les répliques portent une étiquette de locuteur, comme dans les chroniques Facebook dont le format est repris. `{prenom}` n'apparaît donc que dans la bouche des autres.
- Présent de narration, phrases courtes, beaucoup de dialogue. On relit à voix haute : si ça ne se dit pas, ça se réécrit.
- **Pas de parenthèses d'accord** à l'écran : jamais `serein(e)`, jamais `il/elle`.
- **Deux notations d'accord, qui se lisent dans des sens opposés** — c'est délibéré, une notation unique obligeait à inverser mentalement l'ordre des variantes dès qu'on parlait de l'époux, et une inversion mentale finit toujours par être oubliée quelque part :
  - `[masculin/féminin]` accorde sur le **joueur** — « je suis [prêt/prête] »
  - `<masculin/féminin>` accorde sur **{amour}** — « <il/elle> ne répond pas »
  - Une variante peut être vide : `réveillé[/e]`.
- **Une scène qui diffère par plus qu'un accord passe par `selon: "genre"`.** Le récit parle d'un corps qui a porté des enfants et d'une dépendance économique : deux choses qui ne se transposent pas en changeant une lettre. Côté féminin, l'époux est riche et la violence devient physique ; côté masculin, c'est l'épouse qui rapporte l'argent, et la violence reste économique et publique — une épouse qui fouette son mari à la ceinture bascule dans un registre que le reste du récit ne tient pas.
- Conséquence heureuse : **à l'intérieur d'une branche de genre, le genre de {amour} est connu**, on écrit donc « il » ou « elle » librement.
- Un test rend le tout mécanique : aucun marqueur `{}`, `[]` ni `<>` ne doit survivre au rendu, sur les 25 épisodes, dans les deux genres et les huit combinaisons de variables.

### Arbre narratif

**Les textes vivent dans `contenu/` et nulle part ailleurs** : les recopier ici
garantirait qu'une des deux versions devienne fausse à la première réécriture. Ce qui se
spécifie ici, c'est la structure — ce que chaque nœud fait, pas ce qu'il raconte.

Format visé : **400 à 900 mots par épisode, portés par du dialogue**. Un épisode de
soixante mots se lit comme un synopsis, et un synopsis ne se partage pas.

| # | Nœud | Ch. | Varie | Rôle |
|---|---|---|---|---|
| 1 | `matin` | 1 | genre | La routine, le bébé, « Prends le bébé, je veux dormir » |
| 2 | `gateau` | 1 | — | Dalanda, le gâteau en avance. **Choix A** → `posture` |
| 3 | `la-dispute` | 1 | posture | « Tu n'as pas l'air heureux » |
| 4 | `la-carte` | 1 | — | Le retour à 23 h, la carte du Sofitel dans la poche |
| 5 | `le-jour` | 2 | — | « Un jour pas comme les autres », l'attente, le silence |
| 6 | `l-appel` | 2 | posture | Minuit, le retour |
| 7 | `trois-femmes` | 2 | genre | Le téléphone, la voix, les trois conversations |
| 8 | `le-lendemain` | 3 | posture | « Tu as touché à mon téléphone » |
| 9 | `ce-qui-est-ecrit` | 3 | genre | Ce qu'il pense vraiment. Le départ |
| 10 | `l-hotel` | 3 | — | De l'autre côté. Point de vue extérieur |
| 11 | `dalanda-devine` | 3 | — | Les yeux rouges, et le mensonge à sa cousine |
| 12 | `la-promesse` | 3 | genre | Le corps, la fausse réconciliation. **Choix d'immersion** |
| 13 | `quatre-mois` | 4 | genre | La privation, le contrôle, les retours tardifs |
| 14 | `l-intruse` | 4 | posture | La maîtresse dans le salon |
| 15 | `la-ceinture` | 4 | genre | Le point de bascule |
| 16 | `maman` | 5 | appui | L'appel à la mère. **Tirage 50/50** → `appui` |
| 17 | `la-nuit` | 5 | appui | Une heure du matin |
| 18 | `dalanda-revient` | 5 | appui | Ce qu'elle voit en entrant |
| 19 | `les-excuses` | 5 | — | Dalanda chassée, les excuses arrachées |
| 20 | `le-plan` | 6 | appui | Disparaître une seule journée |
| 21 | `depasse` | 6 | — | Sept heures du matin, seul avec trois enfants |
| 22 | `le-depart` | 6 | — | Le retour, le discours, le départ avec les enfants |
| 23 | `la-loterie` | 6 | — | Les résultats de la loterie des visas |
| 24 | `retour` | 7 | — | Six ans plus tard |
| 25 | `la-fete` | 7 | — | « C'est bien toi ? » **Choix C** → `verdict` → fin |

Personnages récurrents, de genre fixe et donc libres d'accord : **Dalanda** (la cousine
qui voit clair), **la mère**, et les trois enfants **Soukeyna**, **Rahim**, **Ayana**.
La maîtresse porte le genre du joueur — `[Landry/Sarah]`.

**Fin (calculée sur `posture` × `appui` × `verdict`)**

L'enjeu du dernier épisode n'est pas une vengeance abstraite : c'est **l'autorisation
parentale** sans laquelle les enfants ne peuvent pas rejoindre leur parent. `justice`
l'arrache, `oubli` passe par le tribunal sans jamais revoir personne.

| `posture` | `appui` | `verdict` | `fin_id` | Titre |
|---|---|---|---|---|
| face | oui | justice | `face_appui_justice` | Devant toute la cour |
| face | oui | oubli | `face_appui_oubli` | Deux mots, pas un de plus |
| face | non | justice | `face_solitude_justice` | Le dossier que personne n'a jamais vu |
| face | non | oubli | `face_solitude_oubli` | Je n'ai plus rien à te dire |
| silence | oui | justice | `silence_appui_justice` | La signature |
| silence | oui | oubli | `silence_appui_oubli` | Le dos que je lui tourne |
| silence | non | justice | `silence_solitude_justice` | Ce que j'avais gardé |
| silence | non | oubli | `silence_solitude_oubli` | La sortie par la cour |

Les huit fins partagent la structure du parcours mais pas leur formulation : `posture`
doit se **sentir** dans la fin, sinon le premier choix — le plus engageant — n'a servi à
rien. Un test le vérifie.

### Contenu sensible

Le récit contient des violences conjugales explicites, à partir du chapitre 4. Deux
conséquences non négociables :

- Un **avertissement** s'affiche sur l'écran du prénom, avant d'entrer. Le lecteur doit
  pouvoir refuser, pas découvrir au chapitre 4 qu'il lit une scène de coups avec son
  propre prénom dedans.
- Une **ligne d'aide** (numéro national, gratuit) s'affiche sur l'écran de fin. Une
  chronique qui met en scène des violences et n'indique aucun recours laisse le lecteur
  concerné sans rien.

Les deux textes vivent dans les données, pas dans un composant.

## 4. Écrans (flux UI/UX)

1. **Accueil** — nom de l'app, grille de catégories (2 colonnes), une seule active, bouton "Commencer"
2. **Prénom** — champ prénom, sélecteur de genre (2 boutons), champ facultatif "le prénom de l'autre", bouton "Démarrer l'histoire"
3. **Histoire** — rail d'épisode (numéro, numéro de chapitre, nom de chapitre), titre d'épisode, texte narratif révélé mot à mot, boutons de choix quand applicable
4. **Pause** — atteinte à la fin du dernier chapitre publié. Titre, texte de rendez-vous, et un seul bouton : "Relire autrement". Ni chronique enregistrée, ni lien — il n'y a pas encore de fin à calculer. Ce qui est offert à la place, c'est la relecture : la posture choisie au chapitre 1 change trois des sept épisodes
5. **Fin** — titre de la fin, morale en italique, ligne d'aide, bouton principal "Partager ma chronique", bouton secondaire "Recommencer". *Inatteignable tant que le chapitre 7 n'est pas publié*
6. **Chronique partagée** (`/chronique/[id]`) — lecture seule, puis **CTA "Et toi, ça finit comment ?"** qui lance une nouvelle partie

### Principes UI/UX retenus

- Distinction visuelle claire entre le texte narratif (serif) et les éléments d'interface (grotesque condensé)
- Rail d'épisode visible pendant toute l'histoire pour renforcer la sensation de feuilleton plutôt que de simple lecture. La numérotation est double — nom de chapitre et numéro d'épisode : le nom donne l'ambiance, le chiffre donne le repère. Le total affiché est celui des **chapitres ouverts du jour**, pas du récit complet : annoncer 25 épisodes quand 12 sont jouables se paie au moment où le lecteur bute sur la pause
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

1. **Écrire les douze épisodes et les huit fins.** Relecture à voix haute. C'est le vrai risque du sprint.
2. Moteur de nœuds + écrans accueil / prénom / histoire.
3. Écran de fin + insertion Supabase + page `/chronique/[id]`.
4. Image OG dynamique, partage natif, CTA de retour de boucle.
5. Test sur Android réel dans le navigateur intégré de WhatsApp et Facebook, poids de page, événements de mesure, déploiement.

## 11. Décisions

**Tranché — le produit s'appelle Chronik.** Court, mémorisable, cherchable : "Chroniques"
était générique et introuvable en recherche. Reste à sécuriser le domaine.

**Tranché — les prénoms de l'intérêt amoureux** sont tirés dans deux pools de sept,
choisis selon le genre du joueur : on tire toujours dans le pool opposé
(`contenu/le-poids-d-un-mariage.ts`).

**En attente — la direction artistique complète** (palette, typographies, ton visuel).

## 12. Prochaines étapes après le sprint

- Mesurer le **taux de complétion** (`fin_atteinte` / `demarrage`) et le **taux de partage** (`partage_clique` / `fin_atteinte`) avant d'investir dans les catégories suivantes
- Mesurer la conversion de la boucle : `lecture_partagee` → `demarrage`
- Étendre l'arbre narratif ou ouvrir une deuxième catégorie selon les retours
