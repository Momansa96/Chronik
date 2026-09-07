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

## État au 8 septembre 2026, 00h30

| Section | État | Preuve |
|---|---|---|
| S1 — Textes | Livré | 8 nœuds, 8 fins, `contenu/amour-et-trahison.ts` |
| S2 — Moteur et écrans | Livré | parcours jouable, 17 tests |
| S3 — Base et lien | Livré et **vérifié contre la vraie base** | insertion, lecture, suppression, 30 tests |
| S4 — Boucle de partage | À faire | image OG, partage natif, CTA de retour |
| S5 — Terrain | À faire | test webview, poids, déploiement |

**Bloqué chez Ednord :** le déploiement Vercel (404 persistant), la relecture des textes à
voix haute, la réinitialisation du mot de passe de la base.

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

## Incident ouvert — le déploiement Vercel

`chronik-ochre.vercel.app` répond **404** depuis le début, avec `x-vercel-error: NOT_FOUND`
— le 404 de la plateforme, pas celui de l'application.

Première hypothèse : la branche de production pointait sur `main`, qui n'existait pas
encore sur GitHub. `main` a été publiée, et **le 404 a persisté**. L'hypothèse était donc
fausse, ou incomplète.

Diagnostic impossible depuis l'extérieur. Trois cas à départager dans l'onglet Deployments
de Vercel : aucun déploiement (projet non relié), un déploiement rouge (lire la trace), ou
un déploiement vert (l'URL réelle est ailleurs).

**Non résolu.** C'est le seul point du plan de lundi soir qui n'est pas coché, et il faut
aussi y déclarer les trois variables d'environnement.

---

## Décisions en attente

- Direction artistique complète — palette, typographies, ton visuel.
- Sécurisation du domaine.
- Relecture des textes à voix haute par Ednord : le vocabulaire local surtout (maquis, la
  messe du dimanche, les tournures orales) est le seul point que personne d'autre ne peut
  valider.
