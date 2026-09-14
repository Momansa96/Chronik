# Chronik — journal de bord

Historique du développement : ce qui a été fait, ce qui a été décidé, et surtout **ce qui
a mal tourné**. L'historique git dit déjà le pourquoi de chaque changement ; ce journal
garde ce que git ne retient pas — les incidents, les fausses pistes, et ce qui reste
bloqué chez quelqu'un d'autre.

**Tenue du journal.** Une entrée par section du plan (`docs/PLAN.md`), écrite au moment où
la section se termine, jamais reconstruite de mémoire plus tard. On y note les décisions
avec leur motif, les incidents avec leur cause, et les vérifications réellement faites —
pas celles qu'on suppose.

---

## 14 septembre 2026 — la publication ne dépend plus de personne

Écrit dans la foulée de la publication du chapitre 3 (entrée suivante), et pour la même
raison : Ednord a fait remarquer qu'un chapitre par jour à la main ne tiendrait pas. Il
avait raison, et la procédure en deux gestes n'aurait pas survécu à un dimanche.

**Ce qui décide, c'est une mesure.** Le mécanisme des deux fichiers existait pour un
problème de poids : en septembre, les 25 épisodes coûtaient 22 Ko sur un budget déjà
dépassé. Mesure refaite le 14, même méthode avant/après, `develop` construite dans un
arbre de travail séparé : le récit entier coûte **17 Ko de plus** que les trois chapitres
ouverts, et `/jouer` passe de 201,8 à **219,0 Ko** — sous le plafond. Le problème que
résolvait la corvée n'existait plus ; il ne restait que la corvée.

**Ce qui change.** `contenu/le-poids-d-un-mariage-suite.ts` disparaît, ses treize épisodes
rejoignent le fichier joué. `livraison: { chapitres, episodes, derniers }` est remplacé
par une date d'ouverture et un teaser sur chaque entrée de `chapitres`. Tout le reste se
calcule (`lib/livraison.ts`) : le nombre d'épisodes du rail, le nombre d'épisodes que la
posture fait varier, et la relance « Nouveau chapitre demain » — qui était écrite en dur
et serait devenue fausse au premier changement de rythme.

**La borne change de côté, et c'est le contraire de septembre.** Elle se lisait alors sur
le nœud qu'on quitte, précisément parce que le nœud d'arrivée n'existait pas dans le
bundle. Il existe maintenant : la borne se lit donc sur le nœud **où l'on va**, et la
liste `derniers` disparaît avec le problème qui l'avait justifiée. La propriété qui compte
survit — un identifiant faux reste une erreur bruyante de `trouverNoeud`, jamais une pause
silencieuse.

**L'horloge est le vrai piège.** Lue sur le client, c'est celle du téléphone : un Android
d'entrée de gamme mal réglé ouvre le dernier chapitre le premier jour, et il n'y a plus de
feuilleton. Aucune fonction de `lib/livraison.ts` ne lit l'heure — elles la reçoivent
toutes en paramètre. `/jouer` devient un Server Component mince qui la lit une fois et
descend la borne en props, et le parcours client passe dans `app/jouer/Parcours.tsx`. Les
deux pages se régénèrent toutes les quinze minutes : un lecteur arrivé à 06h05 ne doit pas
lire une page mise en cache la veille, et 96 rendus par jour ne coûtent rien.

**Le test ne peut plus être joué le jour J par un humain.** Personne ne sera devant
l'écran le 17 à six heures. `parcours.test.ts` joue donc les 32 parcours à **chaque borne
possible**, pas seulement à celle du jour : une erreur de câblage au chapitre 6 tombe
aujourd'hui. Les quatre garde-fous ont été vérifiés par mutation — date qui recule, teaser
retiré, pause qui annonce le mauvais chapitre, borne lue une minute trop tôt : chacun fait
tomber entre 1 et 2 tests.

### Incident — deux fichiers écrasés par mes propres `git checkout`

Pour prouver que les nouveaux tests pouvaient échouer, j'ai muté un fichier, lancé les
tests, puis restauré avec `git checkout -- <fichier>`. Sur un fichier **non commité**,
cette commande ne défait pas la mutation : elle restaure la version de `HEAD` et jette tout
le travail en cours. `contenu/le-poids-d-un-mariage.ts` et `lib/parcours.ts` ont été perdus
et refaits.

La parade est bête : copier le fichier ailleurs avant de le muter, et le recopier après.
C'est ce que fait la seconde passe, et c'est elle qui a servi à vérifier les quatre
garde-fous ci-dessus.

### Vérifié dans ce tour

`npx vitest run` → 60 tests, 6 fichiers, tout passe. `npx tsc --noEmit` → aucune erreur.
`npx eslint .` → aucun avertissement. `npm run build` → succès, `/` et `/jouer` en
`Revalidate 15m`. Poids sur `next start` : accueil 181,7 Ko inchangé, `/jouer` 219,0 Ko.
`docs/CHAPITRES_A_VENIR.md` devient `docs/HISTOIRE.md` (le récit entier, 25 épisodes) :
un document qui ne contenait que le non-publié aurait changé de contenu tout seul au fil
des dates, et fait échouer `--verifier` un matin sans que rien n'ait changé.

**Pas vérifié : le rendu à l'écran.** L'extension Chrome ne répond pas depuis ce poste.
Personne n'a encore vu l'écran de pause afficher un teaser de chapitre.

---

## 14 septembre 2026 — publication du chapitre 3

Deuxième livraison du feuilleton. Les cinq épisodes du chapitre 3 (8 à 12, de
« Tu as touché à mon téléphone » à « Une dernière chance ») passent de
`contenu/le-poids-d-un-mariage-suite.ts` au fichier joué, et la borne de livraison suit :
`{ chapitres: 3, episodes: 12, derniers: ["la-promesse"] }`.

La procédure en deux gestes a tenu telle qu'elle était écrite, sans surprise. Le seul
point qui ne se déduit pas du fichier : `derniers` change de valeur, il ne s'allonge pas.
`trois-femmes` n'est plus une frontière — sa suite est publiée — et le test qui exige
*exactement* les nœuds sortants l'aurait dit si on avait simplement ajouté `la-promesse`
à la liste.

Le texte de la pause était écrit pour la fin du chapitre 2 : il annonçait « ce qui se dit
le lendemain matin », qui vient d'être publié. Réécrit pour annoncer les chapitres 4 à 7.
Un écran de pause qui promet ce que le lecteur vient de lire coûte exactement la visite du
lendemain qu'il est censé produire.

**Poids mesuré, avant et après, même méthode** (HTML plus tous les `/_next/` référencés,
en octets transférés, `next start` en local, `develop` construite dans un arbre de travail
séparé pour la comparaison) : accueil **181,7 Ko inchangé**, `/jouer` **196,2 → 201,8 Ko**.
Les cinq épisodes coûtent **5,6 Ko** dans les deux genres. À ce tarif, les quatre chapitres
restants tiennent dans le budget sans arbitrage — ce qui ne dispense pas de remesurer à
chaque livraison.

### Vérifié dans ce tour

`npx vitest run` → 48 tests, 5 fichiers, tout passe. `npx tsc --noEmit` → aucune erreur.
`npx eslint .` → aucun avertissement. `npm run build` → succès. `node
scripts/exporter-chapitres.mjs` régénéré : `docs/CHAPITRES_A_VENIR.md` annonce 13 épisodes
restants.

---

## 11 septembre 2026 — nouvelle histoire, livrée en feuilleton

**Ce qui change.** « Amour et trahison » (12 épisodes) est remplacée par « Le poids d'un
mariage » (25 épisodes, 7 chapitres), adaptée d'une chronique Facebook fournie par
Ednord. Le moteur ne change pas de principe ; ce sont les variables, la forme des textes
et le mode de livraison qui changent.

**Quatre arbitrages d'Ednord**, dans l'ordre où ils ont été pris :

1. `{prenom}` remplace l'héroïne — le lecteur est l'époux trahi, à la première personne.
2. On garde les embranchements et les huit fins, greffés sur cette trame.
3. Le sélecteur de genre est conservé, donc **une version masculine complète est
   écrite** : le coût (volume doublé) a été signalé avant, pas après.
4. Livraison **chapitre par chapitre** : chapitres 1 et 2 en production, pause de
   suspense à la fin du chapitre 2 pour faire revenir le lendemain.

**Le miroir masculin ne se fait pas par accord.** Transposer les coups de ceinture à une
épouse qui fouette son mari bascule dans un autre registre et casse le chapitre 4. Côté
masculin, c'est donc l'épouse qui rapporte l'argent, le joueur est le parent au foyer
dépendant, et la violence est économique et publique. Le piège reste identique — pas
d'argent, pas de travail, trois enfants — donc la sortie du chapitre 6 fonctionne sans
retouche.

**Deux notations d'accord au lieu d'une.** `[m/f]` accorde sur le joueur, `<m/f>` sur
l'époux. La raison est bête et décisive : avec une seule notation, parler de l'époux
obligeait à inverser mentalement l'ordre des variantes à chaque fois, et une inversion
mentale finit par être oubliée. Elle l'a été une dizaine de fois pendant l'écriture,
toutes rattrapées à la relecture — ce qui prouve surtout qu'on ne peut pas compter
dessus. Le test qui interdit tout `{}`, `[]` ou `<>` dans le rendu couvre maintenant les
25 épisodes × 2 genres × 8 combinaisons.

### Incidents

**Un épisode sauté pendant deux heures.** `l-hotel` (10) pointait sur `la-promesse` (12)
au lieu de `dalanda-devine` (11), parce que l'épisode 11 a été inséré après coup sans
rebrancher le précédent. Aucun test ne le voyait : le parcours atteignait quand même une
fin, et le contrôle de progression des épisodes ne tournait que sur la plage publiée.
Trouvé en relisant le câblage à la main pour rédiger la table de `SPEC.md`. Corrigé, et
un test d'atteignabilité ajouté — il échoue désormais dès qu'un nœud n'est sur aucun
chemin.

**La borne de livraison se lisait du mauvais côté.** Premier jet : le parcours regardait
le chapitre du nœud *d'arrivée* pour décider de basculer sur la pause. Ça marchait tant
que tout le récit était dans le même fichier ; dès que les chapitres non publiés en sont
sortis, le nœud d'arrivée n'existait plus et `trouverNoeud` levait « nœud inconnu » au
milieu du récit. La tentation était de traiter « nœud introuvable » comme « pas encore
publié » — ce qui aurait transformé toute faute de frappe dans un `suivant` en pause
silencieuse. La frontière est donc **déclarée** (`livraison.derniers`), lue sur le nœud
qu'on quitte, et un test vérifie qu'elle décrit exactement les nœuds qui sortent de la
plage publiée.

**346 Ko au premier build, seize au-dessus du plafond.** Les 25 épisodes partaient dans
le bundle dans les deux genres, alors que 7 sont jouables. Un tableau de données ne se
secoue pas à la compilation : les chapitres 3 à 7 vivent donc dans
`contenu/le-poids-d-un-mariage-suite.ts`, que l'application n'importe pas et que seuls
les tests lisent. Retour à **324 Ko** — le chiffre d'avant, pour un récit trois fois et
demie plus long. Contrepartie assumée : publier un chapitre demande deux gestes
solidaires (déplacer le bloc, bouger les deux nombres de `livraison`), et trois tests
tombent si l'un des deux est oublié.

### Conséquences à ne pas oublier

- **Aucune chronique n'est enregistrée ni partageable dans cette livraison.** `appui` et
  `verdict` ne sont pas posés avant les chapitres 5 et 7 : il n'existe pas de `fin_id` à
  calculer. L'écran de pause ne propose donc pas de lien — la boucle de partage, qui est
  le cœur du sprint (`SPEC.md` §2), ne redevient vivante qu'avec le chapitre 7. C'est un
  vrai coût du feuilleton, pas un oubli.
- Nouvel événement `pause_atteinte` : le seul indicateur qui dise si une chronique
  publiée en plusieurs fois retient. Il fait partie de la migration `002`.

### Les chapitres à venir, en Markdown relisible

`contenu/le-poids-d-un-mariage-suite.ts` est écrit pour le moteur : chaînes
concaténées, sauts de ligne échappés, embranchements imbriqués. Personne ne relit
dix-huit épisodes dans cette forme, et ces textes doivent être relus avant d'être
publiés.

`docs/CHAPITRES_A_VENIR.md` est donc **généré**, jamais recopié — `npm run chapitres`.
Un Markdown écrit à la main aurait été une seconde version des mêmes textes, et de deux
versions il y en a toujours une qu'on corrige et une qu'on oublie : la relecture aurait
alors porté sur un texte que le moteur n'affiche plus. `node
scripts/exporter-chapitres.mjs --verifier` sort en 1 quand le document a pris du retard,
au lieu de laisser croire qu'il est à jour — testé dans les deux sens.

Les marqueurs `{prenom}`, `[m/f]` et `<m/f>` sont laissés en place : ce sont eux qu'une
relecture doit vérifier. Les résoudre pour un joueur imaginaire cacherait précisément les
accords à contrôler.

Écarté : ajouter `"type": "module"` au `package.json` pour faire taire l'avertissement de
Node sur le `.ts` importé. Ça changerait la résolution de modules de tout le projet, à
commencer par les fichiers de configuration de Next. Le motif est consigné en tête du
script, pour que personne ne le « corrige » plus tard.

### Identité visuelle : ce qui manquait

Constaté en vérifiant, pas supposé :

- **`public/logo.jpeg` existe** — 1024 × 1024, 69 Ko, un livre ouvert dont les pages
  portent un arbre à embranchements et un C. Il colle au produit.
- **Il n'est référencé nulle part.** Aucun `<Image>`, aucun `icons` dans les métadonnées,
  aucune balise. Soixante-neuf kilo-octets versionnés que personne ne sert.
- **Aucun favicon.** Ni `app/icon.png`, ni `app/favicon.ico`, ni `app/apple-icon.png`.
  L'onglet du navigateur affiche l'icône par défaut.
- **Aucun manifeste**, alors que le produit se décrit comme une PWA. Pas d'installation
  sur l'écran d'accueil, pas d'icône, pas de couleur de thème.

Ce que ça coûte, vu la cible : le lien partagé s'ouvre dans les webviews de WhatsApp et
Facebook, où l'icône du site est un des rares signaux de sérieux avant le clic. Et un
produit qui se présente comme installable sans manifeste ne s'installe pas.

### Icônes et manifeste dérivés du logo

Fait dans la foulée. `scripts/fabriquer-icones.py` produit `app/icon.png`,
`app/apple-icon.png`, `app/favicon.ico` et les trois icônes du manifeste depuis
`public/logo.jpeg` — qui n'est donc plus orphelin, il est devenu la source.

Trois choses que le JPEG imposait, et qui ne se devinent pas :

- **Le logo a des coins blancs.** Le carré arrondi est posé sur du blanc, sans
  transparence. Tel quel, l'icône montrait quatre coins blancs sur toute surface sombre,
  et les plateformes qui arrondissent d'elles-mêmes auraient arrondi un carré déjà
  arrondi. Les coins sont donc remplis pour obtenir un carré plein bord à bord.
- **Un remplissage à plat ne marchait pas.** Le bordeaux n'est pas uniforme : une couleur
  constante laissait un liseré en arc, plus voyant que le problème qu'il corrigeait. Le
  script prolonge le bord — pour un pixel hors de la forme, il reprend la couleur du
  pixel frontière dans la même direction. La jointure disparaît.
- **L'icône maskable est une image à part**, réduite à 72 % sur fond plein. Android rogne
  jusqu'à 20 % du bord : réutiliser l'icône pleine aurait coupé le livre.

Incident : le build échouait sur `Format error decoding Ico: The PNG is not in RGBA
format`. Next refuse un `.ico` dont les images ne sont pas en RGBA, alors que les miennes
étaient en RGB. Un canal alpha entièrement opaque a été ajouté — inutile visuellement,
indispensable au décodeur.

**Poids.** L'icône d'onglet est téléchargée par tout le monde. En 512 elle pesait 120 Ko,
soit un tiers du budget de premier affichage pour une vignette de seize pixels ; en 192,
encore 26. Elle est à **96 (8,7 Ko)**, ce qui reste net à 32 points sur un écran à trois
fois la densité, et l'écran d'accueil ne passe pas par là — il lit le manifeste, qui
porte ses propres tailles. Le `favicon.ico` fait 5,5 Ko pour trois tailles.

Le premier affichage est inchangé : 310 Ko sur l'accueil, 324 Ko sur `/jouer`.

Le script ne tourne que sur macOS — le rééchantillonnage passe par `sips`, livré avec le
système. C'est assumé : l'alternative était d'ajouter une bibliothèque d'images au projet
pour redimensionner six fichiers une fois par an. Les icônes sont versionnées ; le script
ne sert qu'à les refaire si le logo change.


### La migration 002, jouée et vérifiée

Passée dans l'éditeur SQL Supabase par Ednord le 11 septembre. Elle était destructive à
dessein : les cinq chroniques en base portaient des `fin_id` désignant des fins qui
n'existent plus, `/chronique/[id]` aurait levé à chaque ouverture. Ce sont celles que
l'entrée du 8 septembre marquait déjà « à purger après le test terrain ».

L'agent n'a pas exécuté la migration lui-même : la commande a été refusée, s'agissant
d'une suppression en production. Bien vu — la décision revenait à un humain.

État constaté après coup, par lecture de la base et non sur parole :

- `chroniques` : **0 ligne**. Les cinq sont parties.
- `evenements` : **17 lignes**, toutes conservées. Le `chronique_id` est passé à `NULL`
  tout seul (`on delete set null`), le dénominateur des taux est donc intact.
- La colonne `appui` répond, l'ancienne `doute` ne répond plus.

Et surtout, l'essai qui prouve que la migration sert à quelque chose, plutôt qu'à
paraître passée : une insertion `pause_atteinte` renvoie **201**, alors qu'elle était
rejetée avant. Un type inventé renvoie toujours **400** — la contrainte a été élargie, pas
supprimée. La ligne de test a été retirée, la base est revenue à dix-sept événements. Sans
ce second contrôle, on aurait pu confondre « contrainte élargie » et « contrainte
tombée ».

À savoir : la migration ayant été passée à la main, la table d'historique de Supabase n'en
sait rien. `supabase migration list` continuera d'afficher 001 et 002 comme non
appliquées. C'était déjà le cas de 001, posée à la main elle aussi. Ce n'est pas une
alerte, c'est un décalage à connaître avant de faire confiance à cette commande.

### Vérifié dans ce tour

`npx vitest run` → 48 tests, 5 fichiers, tout passe. `npx next build` → succès.
`npx eslint .` → aucun avertissement. Poids mesurés sur `next start`, en octets
transférés : accueil 310 Ko, `/jouer` 324 Ko.

Le mode `--verifier` de l'export a été éprouvé dans les deux sens : code 1 sur un
document modifié à la main, code 0 après régénération.

L'absence de favicon et de manifeste a été constatée par recherche dans `app/`, `public/`
et les métadonnées, pas déduite de la mémoire. Après correction, les balises servies ont
été relues sur `next start` : `<meta name="theme-color">`, `<link rel="manifest">`,
`<link rel="icon">` en 48 et 96, `<link rel="apple-touch-icon">` en 180. Les sept URL
(icônes et manifeste) répondent en 200, et le manifeste a été relu.

**Pas vérifié :** rien n'a été ouvert dans un navigateur — l'extension Chrome n'a pas
répondu, deux tentatives. La definition of done du dépôt n'est donc pas atteinte pour
cette livraison. Les textes n'ont pas été relus à voix haute par un humain.

---

## État au 8 septembre 2026, 09h30

| Section | État | Preuve |
|---|---|---|
| S1 — Textes | Livré | 8 nœuds, 8 fins, `contenu/amour-et-trahison.ts` |
| S2 — Moteur et écrans | Livré | parcours jouable, 17 tests |
| S3 — Base et lien | Livré et **vérifié contre la vraie base** | insertion, lecture, suppression, 30 tests |
| S4 — Boucle de partage | Livré côté serveur, **jamais vu dans un navigateur** | images d'aperçu, métadonnées, CTA, 34 tests |
| S5 — Terrain | **En cours** | chaîne complète vérifiée **en production**, poids mesurés |

**Bloqué chez Ednord :** le test sur un vrai téléphone dans les webviews de WhatsApp et
Facebook — la dernière chose que personne d'autre ne peut faire — et la relecture des textes
à voix haute.

**Branches :** `main` et `develop` sont sur le même commit, S5 comprise. `main` était resté
à la fin de S2 pendant trois sections — voir ci-dessous, ce n'est pas elle que Vercel
déploie.

**Données de test en base :** la chronique `JYQ3F8V7` et ses quatre événements (15 à 18),
laissés exprès pour le débogueur de partage de Facebook ; la chronique `od0HvkI2` et son
événement `11`, qui ne viennent pas de moi. À purger après le test terrain, dans les deux
tables.

**Décidé le 8 septembre :** la réinitialisation du mot de passe PostgreSQL est reportée à
la fin du projet. Le risque est assumé et connu — il ne disparaît pas d'être reporté.

---

## 7 septembre 2026, soirée — remise à plat

Le dépôt ne contenait que le squelette WebStorm (`index.js` avec un `console.log`). Vidé,
reparti de la spec.

**Décidé** — le dépôt sort des conventions Sprintalys : side project personnel. Flux
`main` (production) / `develop` (développement).

**Revue de la spec avant d'écrire une ligne.** Trois problèmes de fond, tous corrigés dans
`65dd036` :

1. Le partage tel que spécifié n'aurait rien partagé. Ce qui circule sur WhatsApp et
   Facebook est un **aperçu**, pas une page : sans image Open Graph, le lien n'est pas
   cliqué. Et sans appel à jouer, la page partagée est un cul-de-sac. La boucle virale ne
   bouclait pas — or c'est elle qui décide du succès du produit.
2. `posture`, le premier choix du joueur et le plus engageant, n'influençait pas la fin.
   Sur trois interactions, deux étaient décoratives. Les fins passent de 4 à 8.
3. Les textes ressemblaient à un synopsis, pas à une chronique. Le produit, c'est le
   texte ; l'application n'est qu'un liseur avec des boutons.

**Sorti du scope** — la PWA, au profit de l'image OG. Personne n'installe une PWA avant
d'avoir aimé un produit, et l'installabilité ne fonctionne pas dans les navigateurs
intégrés où arriveront les visiteurs.

**Ajouté** — une table `evenements`. `chroniques` ne stocke que les parties terminées :
sans dénominateur, le taux de complétion visé après le sprint était incalculable.

Conventions (`CLAUDE.md`), architecture (`docs/BACKEND.md`, `docs/FRONTEND.md`) et plan
(`docs/PLAN.md`) écrits dans la foulée — `50441ea`.

### Incident 1 — le budget de poids était une estimation en l'air

Le squelette Next.js déployé (`fae3694`), première mesure réelle : **215,6 Ko au premier
affichage pour une page qui n'affiche qu'un titre**, dont 172,7 Ko de socle React et
Next.js. Le budget de 200 Ko annoncé dans la spec était donc dépassé avant la première
ligne de code.

Un budget qu'on ne peut pas tenir ne pilote plus aucune décision. Nouveau plafond dans
`2fe5089` : **260 Ko au total, dont moins de 40 Ko de code applicatif** — le seul chiffre
qui contraint réellement, puisque le socle est incompressible. C'est lui qui a condamné
`supabase-js` dans le navigateur.

Corollaire découvert au passage : `next build` n'affiche plus les tailles depuis Turbopack.
La mesure passe par le serveur de production. `docs/FRONTEND.md` disait le contraire, il a
été corrigé — un document qui décrit une commande qui ne fait plus ce qu'il dit est pire
que pas de document.

---

## 7 septembre, nuit — S1, les textes

`3e8bc9e`, `c1a33a9`. Huit nœuds et huit fins réécrits avec une voix orale : phrases
courtes, présent de narration, dialogue. Chaque fin gagne un paragraphe de clôture avant
sa morale — c'est l'écran que les gens vont capturer.

**Deux décisions prises en écrivant :**

- Le pool de prénoms est **double et indexé sur le genre du joueur** : on tire dans le pool
  opposé. Avec le pool unique prévu par la spec, un joueur sur deux se serait vu attribuer
  un intérêt amoureux du même genre par simple tirage.
- La notation `[masculin/féminin]` **s'accorde toujours sur le joueur, jamais sur
  `{amour}`**. Le genre de l'intérêt amoureux étant l'opposé de celui du joueur, une
  seconde notation n'aurait multiplié que les occasions d'accord faux. Les deux textes
  concernés ont été réécrits pour éviter l'accord.

**Nom du produit tranché : Chronik.** Le choix bloquait le domaine, donc la mise en ligne.

---

## 7 septembre, nuit — S2, moteur et écrans

`363cb40`, `8ac9a9c`. Moteur, puis accueil, saisie du prénom, histoire, fin.

**Décisions structurantes :**

- L'aléatoire est **injectable** et les tirages sont faits par l'appelant, passés dans
  l'action : le réducteur reste pur, sinon le double rendu de StrictMode retirerait le dé
  et changerait l'histoire en cours de route.
- Une variable attendue mais absente **lève une erreur** au lieu de retomber sur une
  branche par défaut. Afficher la mauvaise moitié de l'histoire serait pire que tomber.
- L'écran de fin n'affiche **aucun bouton de partage** à ce stade : rien n'est encore écrit
  en base.

### Incident 2 — un test qui ne pouvait pas échouer

Le test censé garantir qu'aucun marqueur (`{prenom}`, `[fort/forte]`) ne survit au rendu
utilisait une classe de caractères mal formée. Vérifié par mutation : il ne détectait
rien, et la première mutation choisie n'en était pas une — un accord parfaitement valide.

Corrigé, puis re-vérifié sur des fautes réalistes : une coquille dans un marqueur et un
crochet non fermé font maintenant tomber la suite. La règle retenue est plus simple et
plus solide : **la prose n'utilise jamais d'accolade ni de crochet**, donc leur présence
après rendu est toujours un marqueur oublié.

### Incident 3 — le navigateur piloté n'ouvre pas localhost

Impossible de vérifier le rendu visuel : page d'erreur sur `localhost` comme sur
`127.0.0.1`, alors que `curl` obtient un 200. Probablement une permission de site de
l'extension Chrome, non résolue.

**Conséquence utile** : la logique d'avancement a été sortie du composant vers
`lib/parcours.ts`, où elle est testable sans navigateur. Le test traverse les 32
combinaisons écran par écran. C'est de toute façon sa place.

**Conséquence gênante** : l'apparence des écrans n'a jamais été vue par personne. Elle
reste à valider par Ednord.

---

## 7 au 8 septembre, nuit — S3, base et lien

`994336f`, `0e8b707`. Deux tables, quatre routes serveur, une page de lecture.

**Décisions :**

- **Le navigateur ne parle jamais à Supabase.** Validation serveur obligatoire, aucune clé
  exposée, et `supabase-js` aurait mangé l'essentiel des 40 Ko de code applicatif.
- **Pas de client officiel, ni de `nanoid`.** Quatre requêtes REST en `fetch` et un tirage
  sur alphabet de 64 caractères : ce qui n'est pas installé ne peut pas finir par accident
  dans le bundle.
- **`fin_id` est recalculé côté serveur**, jamais lu depuis la requête. Un test envoie une
  fin contradictoire et vérifie qu'elle est ignorée.
- **La chronique est insérée dès l'arrivée sur l'écran de fin**, pas au clic sur Partager.
  Sinon `fin_atteinte` n'aurait compté que les joueurs qui partagent, et le taux de
  complétion aurait été faux.
- **`lecture_partagee` est émis depuis le navigateur** : les robots d'aperçu de Facebook et
  WhatsApp visiteront cette page et gonfleraient le dénominateur du retour de boucle.
- **RLS activée sans aucune policy** : le rôle `anon` ne peut rien, seul le rôle de service
  passe. Ça échoue du bon côté si une clé fuite.

### Incident 4 — un mot de passe de base de données dans un journal

La chaîne de connexion PostgreSQL avait été configurée à la place de l'URL REST du projet.
`fetch` refuse une URL porteuse d'identifiants — et **sa `TypeError` reproduit l'URL en
entier**. Le mot de passe de la base s'est retrouvé en clair dans le journal du serveur.

Traité comme compromis : traces locales purgées, réinitialisation du mot de passe demandée
à Ednord.

Le défaut n'était pas seulement dans la configuration. `SUPABASE_URL` est désormais
validée **avant tout appel** : rejetée si elle porte des identifiants ou n'est pas en
https, et **le message d'erreur ne répète jamais la valeur reçue** — sinon le garde-fou
reproduirait la fuite qu'il est censé empêcher. Un test le vérifie. `.env.example` nomme
maintenant l'écran exact où trouver chaque valeur.

### Vérification de bout en bout contre la vraie base

| Vérification | Résultat |
|---|---|
| Insertion | `201`, identifiant retourné |
| Fin recalculée serveur | fin envoyée par le client ignorée |
| Page partagée | `200`, titre correct, `noindex, nofollow` présent |
| Prénom avec espace | `400 prenom invalide` |
| Événements / type inconnu | `204` / `400` |
| Identifiant inconnu | `404` |
| Suppression : sans jeton / faux / valide | `400` / `404` / `204` |
| Page après suppression | `404` |

Poids de `/chronique/[id]` : **220,5 Ko**, dans le budget. Données de test purgées après
vérification.

---

## 8 septembre 2026, matin — S4, la boucle de partage

Images d'aperçu, métadonnées, bouton de partage et CTA de retour. Tout ce qui décide si un
lien collé dans une conversation est cliqué.

**Décisions :**

- **Deux routes d'image, une seule composition** (`components/ApercuPartage.tsx`) : la
  chronique *et* l'accueil. L'adresse du site circule elle aussi de main en main ; sans
  aperçu, elle arrive nue exactement comme un lien de chronique sans image.
- **Le cache n'est pas le même selon ce qui est représenté.** Une chronique est immuable,
  son image est figée un an. L'image générique sert aussi de repli quand la lecture échoue :
  la figer un an gèlerait un aperçu faux pour toujours. Elle tient 60 secondes.
- **La police est embarquée depuis le dépôt et déclarée dans `outputFileTracingIncludes`.**
  Elle n'est importée par aucun module : sans cette déclaration, l'analyse de dépendances ne
  la voit pas, l'aperçu marche en local et tombe en production.
- **Le partage natif s'ajoute au repli, il ne le remplace pas.** Le serveur rend « Copier le
  lien » ; `navigator.share` n'apparaît qu'après hydratation, lu par `useSyncExternalStore`
  (un `setState` dans un effet est refusé par le lint, et à raison). Une détection qui
  cacherait la copie laisserait sans issue les webviews qui n'ont ni l'un ni l'autre.
- **Une intention de partage par chronique**, sinon deux clics du même joueur fausseraient
  le taux de partage comparé à `fin_atteinte`.
- **Un partage annulé n'est pas un échec** : on ne bascule pas sur la copie dans le dos de
  celui qui vient de renoncer. Seule une vraie erreur retombe sur le presse-papier, et un
  presse-papier refusé affiche le lien à sélectionner — jamais « lien copié » sans copie.

### Défaut trouvé dans le code de S3 — le lien partagé pouvait être relatif

L'écran de fin construisait le lien avec `process.env.NEXT_PUBLIC_SITE_URL ?? ""`. Cette
variable n'est déclarée nulle part sur Vercel, le projet n'étant pas encore relié : le
bouton aurait copié `/chronique/NbMe93TS`, inutilisable une fois collé dans WhatsApp. Le
défaut était invisible en local, où la variable est renseignée dans `.env.local`.

Le navigateur connaît sa propre origine et elle ne peut pas être mal configurée : le lien se
construit désormais sur `window.location.origin`. `NEXT_PUBLIC_SITE_URL` ne sert plus qu'au
serveur, pour `metadataBase`, avec repli sur l'URL injectée par Vercel — quatre tests
couvrent le cas piégeux, celui de la variable déclarée mais vide, qu'un simple test de
présence aurait retenue.

### Vérifié, serveur de production local contre la vraie base

| Vérification | Résultat |
|---|---|
| Image générique `/opengraph-image` | `200 image/png`, 63,0 Ko, texte et accents corrects |
| Image d'une chronique | `200`, prénom et titre de la fin, `max-age=31536000, immutable` |
| Chronique supprimée | image générique, `max-age=60`, jamais d'erreur |
| `og:image` | URL absolue |
| `twitter:card` | `summary_large_image` |
| `noindex` conservé sur la page partagée | `noindex, nofollow` |
| CTA de retour | « Et toi, ça finit comment ? » présent dans le HTML servi |
| Poids `/chronique/[id]` | 182,5 Ko + 36,9 Ko de police = **219,4 Ko**, inchangé depuis S3 |
| `npm test`, `lint`, `typecheck` | 34 tests, aucun avertissement |

Chronique de test créée puis supprimée ; la page répond bien `404` ensuite. Procédure
complète consignée dans `docs/APERCU-PARTAGE.md`.

### Incident 3, toujours ouvert — les écrans n'ont toujours pas été vus

Nouvelle tentative d'ouvrir `http://127.0.0.1:3000/jouer` dans le navigateur piloté :
`Frame with ID 0 is showing error page`, comme la nuit précédente. Donc **rien de ce qui
est client dans S4 n'a été observé** : ni le bouton de partage, ni le repli de copie, ni le
champ de sélection manuelle. Le serveur est prouvé, le navigateur ne l'est pas.

C'est exactement le périmètre du test terrain de S5 — mais il faut le savoir : la liste des
vérifications ci-dessus s'arrête au HTML servi.

### Défaut trouvé en passant — `.env.example` n'était pas versionné

Le fichier écrit après l'incident 4, celui qui nomme l'écran exact où trouver chaque valeur,
tombait sous la règle `.env*` du `.gitignore`. Il n'existait donc que sur le poste où il a
été écrit : un clone neuf n'aurait rien eu. Une exception explicite (`!.env.example`) le
fait entrer dans le dépôt — il ne porte aucune valeur, seulement les noms et l'endroit où
les chercher.

### Note de sécurité — ne pas conclure trop vite

La création de la chronique de test a réussi, donc la clé de service Supabase est toujours
valide. **Cela ne dit rien de la réinitialisation demandée après l'incident 4** : ce qui a
fuité était le mot de passe PostgreSQL de la base, pas cette clé. Les deux se réinitialisent
séparément, et la demande reste ouverte.


## 8 septembre 2026, matin — S5, le terrain

Le déploiement Vercel répond enfin : `/`, `/jouer` et `/opengraph-image` en `200`. Le 404
de plateforme qui bloquait tout depuis le début est levé.

**Ce que ça prouve au passage :** l'image d'aperçu générique se génère **en production**,
donc `outputFileTracingIncludes` a bien embarqué la police. C'était le pari de S4 — une
déclaration qui ne casse rien en local et casse tout en production si elle manque.

### La production ne parle pas à Supabase

Sonde sans écriture, `DELETE /api/chroniques/zzzzzzzz?jeton=inexistant` : **500** là où le
même appel rend `404` en local. En regard, un corps invalide rend bien `400` — l'application
tourne, sa validation aussi. Ce qui échoue est tout ce qui touche la base.

Conclusion : `SUPABASE_URL` et `SUPABASE_SERVICE_ROLE_KEY` ne sont pas déclarées (ou sont
fausses) dans Vercel. Conséquence concrète : aucune chronique ne s'enregistre, l'écran de
fin affiche son message d'échec, et toute page partagée répond 500. **Le test terrain n'a
aucun sens tant que ce n'est pas réglé** — c'est la première ligne de `docs/TEST-TERRAIN.md`.

**Réglé à 09h10** par Ednord ; la sonde rend `404`. Vérification complète ci-dessous.

### La chaîne entière, vérifiée en production

Une chronique créée par l'API de production, `JYQ3F8V7` :

| Vérification | Résultat |
|---|---|
| Insertion | `201`, identifiant rendu |
| Fin recalculée serveur | le `fin_id` mensonger envoyé par le client est ignoré — « La rupture au grand jour » |
| Page partagée | `200`, `noindex, nofollow` |
| Image d'aperçu | `200`, prénom et titre corrects, `max-age=31536000, immutable` |
| Vue du robot Facebook | `og:title`, `og:description`, `og:url`, `og:image` absolus et complets |
| CTA | `/jouer?depuis=JYQ3F8V7` |
| Les quatre événements | `fin_atteinte`, `lecture_partagee`, `demarrage`, `partage_clique` — tous en base |
| Retour de boucle | le `demarrage` porte bien sa chronique d'origine : la conversion est mesurable |
| Poids de la page partagée | **227,6 Ko**, dont environ 13 Ko de code applicatif |

Le budget est tenu sur les trois pages : accueil 222,9 Ko, `/jouer` 225,4 Ko, page partagée
227,6 Ko — plafond à 260 Ko.

**Ce qui reste, et qui ne se prouve pas en `curl` :** l'aperçu réel dans WhatsApp et
Facebook, le parcours dans un navigateur intégré, et l'apparence des écrans, que personne
n'a encore vue. `docs/TEST-TERRAIN.md` déroule tout cela.

### Poids mesurés en production

Octets réellement transférés, compression `br`, police comprise :

| Page | Poids | Dont code applicatif |
|---|---|---|
| Socle seul (page inexistante) | 181,8 Ko | — |
| Accueil | 222,9 Ko | 9,2 Ko (CSS 5,0 + page 4,2) |
| `/jouer` | 225,4 Ko | 11,7 Ko (CSS 5,0 + page 6,7) |

Budget tenu : moins de 260 Ko au total, très loin des 40 Ko de code applicatif. La page
partagée n'a pas pu être mesurée, la base ne répondant pas.

### Le retour de boucle ne se mesurait pas

`docs/BACKEND.md` §6 promettait un taux de retour calculé comme
`demarrage / lecture_partagee`. Ce rapport compare **tous** les démarrages, y compris les
arrivées directes, à un dénominateur qui ne compte que les lectures partagées : cent
parties lancées depuis l'accueil et une seule lecture partagée auraient affiché un « retour
de boucle » de 100. La mesure qui doit décider de la suite du produit (`SPEC.md` §12) ne
mesurait rien.

Corrigé sans toucher au schéma : le CTA de la page partagée pointe sur `/jouer?depuis=<id>`,
et le `demarrage` porte cette origine dans `chronique_id`, colonne qui existait déjà. Le
retour devient une vraie conversion.

Deux pièges traités en même temps :

- **La valeur vient de l'URL, donc de personne.** Elle est vérifiée contre le format d'un
  identifiant de chronique avant d'être envoyée ; sinon la clé étrangère ferait échouer
  l'insertion et on perdrait le démarrage lui-même.
- **Un identifiant bien formé peut avoir disparu** entre la lecture et le démarrage. Dans ce
  cas l'écriture est retentée une fois sans origine : l'événement compte plus que sa
  provenance, et sans ce filet le taux de complétion perdrait son dénominateur. Vérifié en
  envoyant un identifiant inexistant — la ligne arrive bien, `chronique_id` à `null`.

### Un écran d'erreur pour la page partagée

Quand la base ne répond pas, `/chronique/[id]` servait l'écran d'erreur brut de Next, en
anglais et sans issue. Ce lien arrive par une conversation : le lecteur en déduit que le
lien est mort, et c'est toute la chaîne de partage qui perd sa crédibilité.

`error.tsx` dit ce qui se passe, propose de réessayer et garde une porte vers une partie.
Le statut HTTP reste 500 et l'erreur reste journalisée : on habille l'échec, on ne le
masque pas. **Vérifié : la frontière est bien câblée dans la charge servie et le serveur
journalise deux fois. Non vérifié : son rendu, qui a lieu côté navigateur.**

### Ma propre erreur — une vérification qui portait sur le mauvais binaire

Un `next start` d'une session précédente tenait encore le port 3000 : mes `pkill` visaient
`next start`, alors que le processus qui écoute s'appelle `next-server`. Le serveur suivant
n'a donc jamais démarré (`EADDRINUSE`, dans un journal que je n'avais pas lu), et mes
requêtes sont allées à un binaire construit avant les modifications — pendant qu'un
`next build` réécrivait `.next` sous ses pieds.

Résultat : le CTA testé rendait `href="/jouer"` sans son origine, alors que le code était
bon. J'ai conclu à un défaut inexistant avant de comprendre. Vérification refaite sur un
port dédié, serveur démarré après le build : `href="/jouer?depuis=Menjfn1B"`.

**Règle à retenir :** vérifier qu'un serveur a démarré avant de croire ce qu'il répond, et
ne jamais reconstruire sous un serveur en cours.

### Données de test — purge incomplète

Une chronique de test créée puis supprimée par la route du produit (`204`, page en `404`).
Les cinq événements correspondants (identifiants 7, 8, 10, 12, 14) ont été supprimés sur
accord explicite d'Ednord, la suppression directe en base ayant d'abord été refusée par le
garde-fou de la session. Vérifié après coup : la requête sur ces identifiants ne rend plus
rien.

L'événement `6` est parti dans la foulée, sur le même accord : un `fin_atteinte` orphelin
laissé par la vérification de S4, dont la clé étrangère avait mis `chronique_id` à `null` à
la suppression de la chronique au lieu d'effacer la ligne. **Supprimer une chronique de test
ne suffit donc pas à effacer sa trace dans `evenements`** — c'est exactement ce qui rend un
taux de complétion faux sans que rien ne le signale.

Reste en base, laissé intact : la chronique `od0HvkI2` et son événement `11`, qui ne
viennent pas de moi — un `next dev` tournait chez Ednord pendant la séance. S'y ajoute
depuis la vérification de production la chronique `JYQ3F8V7` et ses quatre événements,
laissés **volontairement** : leur URL sert au débogueur de partage de Facebook, qui est la
seule étape du test terrain faisable depuis un ordinateur.

**Leçon pour la suite :** une donnée de test se purge **dans la séance qui la crée**. Deux
lignes orphelines suffisent déjà à rendre un taux de complétion faux, et personne ne saura
dans trois semaines laquelle était un essai.


### La promotion sur `main`, et ce qu'elle a appris

S5 fusionnée sur `develop` puis `develop` sur `main`, en avance rapide, sur demande
explicite d'Ednord. `main` était restée à `8ac9a9c` — **la fin de S2** : elle a reçu d'un
coup S3, S4 et S5, soit toute la couche Supabase, la migration SQL et les images d'aperçu.

Le fait notable n'est pas la fusion, c'est ce qu'elle révèle : **le site en ligne servait
déjà le code de S4 alors que `main` était trois sections en arrière.** Donc Vercel ne
déploie pas `main`, mais `develop`. La convention du dépôt dit « `main` = production » ; la
plateforme, elle, dit autre chose. Tant que les deux ne racontent pas la même histoire, un
`git log origin/main` ne prouve rien sur ce qui tourne — c'est exactement le genre
d'hypothèse héritée qui fait annoncer un déploiement qui n'a pas eu lieu.

À trancher avec Ednord : soit la branche de production de Vercel passe sur `main`, soit la
convention est corrigée pour dire la vérité. Consigné ici en attendant, parce que la
prochaine personne qui lira `CLAUDE.md` en déduira le contraire.

Vérifié après la poussée : l'identifiant de build en ligne a changé (`xtrH5J6PVy3PH-…` →
`shsvrw8bs9wbOJ51M4Cn-`, puis `xoySOMTez1iCVFLThcdQ0` après l'ajout des variables), et le
marqueur de S5 — la lecture du paramètre `depuis` — se trouve bien dans le code JavaScript
servi. Un déploiement a donc réellement eu lieu, et c'est bien celui-ci qui tourne.


## Incident résolu — le déploiement Vercel

`chronik-ochre.vercel.app` répond **404** depuis le début, avec `x-vercel-error: NOT_FOUND`
— le 404 de la plateforme, pas celui de l'application.

Première hypothèse : la branche de production pointait sur `main`, qui n'existait pas
encore sur GitHub. `main` a été publiée, et **le 404 a persisté**. L'hypothèse était donc
fausse, ou incomplète.

Diagnostic impossible depuis l'extérieur. Trois cas à départager dans l'onglet Deployments
de Vercel : aucun déploiement (projet non relié), un déploiement rouge (lire la trace), ou
un déploiement vert (l'URL réelle est ailleurs).

**Résolu le 8 septembre au matin** : le site répond. Les variables d'environnement, elles,
n'ont pas suivi — voir l'entrée S5 ci-dessus.

---

## Décisions en attente

- **Quelle branche Vercel déploie.** `CLAUDE.md` dit « `main` = production », la plateforme
  sert `develop`. Aligner l'un ou l'autre, sinon la convention ment.
- **Réinitialisation du mot de passe PostgreSQL**, reportée à la fin du projet le
  8 septembre. Le report est une décision, pas une résolution.
- Direction artistique complète — palette, typographies, ton visuel.
- Sécurisation du domaine.
- Relecture des textes à voix haute par Ednord : le vocabulaire local surtout (maquis, la
  messe du dimanche, les tournures orales) est le seul point que personne d'autre ne peut
  valider.
- **Apparence des écrans, jamais vue par personne** (incident 3, non résolu). Le test
  terrain sera la première fois — le prévoir, plutôt que le découvrir.
