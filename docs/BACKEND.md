# Chronik — infra back

Oui, il y a un « back », même en Next.js. Il n'est simplement pas dans un dépôt séparé :
c'est le code qui s'exécute **sur le serveur Vercel** (Route Handlers, Server Components,
génération de l'image OG) plus **Supabase**. Ce document décrit cette moitié-là.

Référence produit : `SPEC.md`. Ce document précise des points que la spec laisse ouverts ;
chaque écart y est signalé explicitement.

## 1. Décision structurante : le navigateur ne parle jamais à Supabase

Tous les accès à la base passent par le serveur Next.js. Le client appelle des routes
internes, jamais Supabase directement.

Trois raisons, dans cet ordre :

1. **La validation doit être serveur.** Le `fin_id` est recalculé côté serveur à partir des
   variables reçues — jamais celui envoyé par le client. Idem pour les bornes du prénom.
   Une validation qui n'existe que dans le formulaire n'existe pas.
2. **Le budget de poids.** `supabase-js` pèse plusieurs dizaines de kilo-octets dans le
   bundle navigateur, soit l'essentiel des 40 Ko de code applicatif dont on dispose
   (`SPEC.md` §2). Beaucoup trop cher pour deux requêtes.
3. **Pas de clé exposée.** Aucune variable `NEXT_PUBLIC_SUPABASE_*`. La surface d'abus se
   limite aux routes qu'on écrit.

Conséquence sur les droits : **RLS activée sur les deux tables, aucune policy**. Le rôle
`anon` ne peut donc rien faire ; seul le rôle de service, utilisé exclusivement côté
serveur, passe. C'est plus simple à raisonner qu'un jeu de policies permissives, et ça
échoue du bon côté si une clé fuite dans le bundle par accident.

## 2. Schéma

```sql
create table chroniques (
  id                text primary key,
  prenom            text not null check (char_length(prenom) between 2 and 20),
  genre             text not null check (genre in ('h', 'f')),
  amour             text not null check (char_length(amour) between 2 and 20),
  amour_saisi       boolean not null default false,
  posture           text not null check (posture in ('face', 'silence')),
  appui             boolean not null,
  verdict           text not null check (verdict in ('justice', 'oubli')),
  fin_id            text not null,
  jeton_suppression text not null,
  created_at        timestamptz not null default now()
);

create table evenements (
  id           bigserial primary key,
  type         text not null check (type in
                 ('demarrage', 'pause_atteinte', 'fin_atteinte', 'partage_clique', 'lecture_partagee')),
  chronique_id text references chroniques(id) on delete set null,
  created_at   timestamptz not null default now()
);

create index evenements_type_date on evenements (type, created_at);

alter table chroniques enable row level security;
alter table evenements enable row level security;
```

**Deux précisions par rapport à `SPEC.md` §6 :**

- `jeton_suppression` (nanoid 16) n'est pas dans la spec, mais §8 promet au créateur un
  moyen de supprimer sa chronique. Sans jeton, cette promesse n'est pas tenable : le
  jeton est renvoyé une seule fois à la création, conservé côté navigateur, et exigé par
  la route de suppression.
- `evenements.id` est un `bigserial` et non un `uuid`. Cet identifiant n'est jamais exposé
  ni deviné ; un uuid coûterait de l'index pour rien.

Les `check` en base doublent la validation applicative **volontairement** : c'est le seul
endroit qui tient si une future route oublie de valider.

`id` de chronique : nanoid 8 caractères, alphabet complet. Environ 2,8 × 10^14
combinaisons — l'énumération n'est pas un risque sérieux, d'autant qu'aucune route ne
permet de lister.

## 3. Surface serveur

| Route | Méthode | Rôle |
|---|---|---|
| `/api/evenements` | POST | Enregistre `demarrage`, `partage_clique`, `lecture_partagee` |
| `/api/chroniques` | POST | Valide, recalcule `fin_id`, insère, enregistre `fin_atteinte`, renvoie `{ id, jeton_suppression }` |
| `/api/chroniques/[id]` | DELETE | Supprime si le `jeton_suppression` fourni correspond |
| `/chronique/[id]` | — | Server Component : lit directement en base, pas de route API |
| `/chronique/[id]/opengraph-image` | — | Génère l'image d'aperçu |

**`/chronique/[id]` ne passe pas par une route API.** C'est un Server Component : il lit la
base pendant le rendu. Une route API en plus n'ajouterait qu'un aller-retour réseau sur la
page qui doit être la plus rapide du produit.

### Validation d'entrée (POST /api/chroniques)

- `prenom` et `amour` : 2 à 20 caractères, lettres, apostrophe et tiret uniquement.
  **Espaces refusés** — c'est ce qui empêche de saisir un nom complet (`SPEC.md` §8).
- `genre`, `posture`, `verdict` : valeurs de la liste, rien d'autre.
- `appui` : booléen.
- `fin_id` : **jamais lu depuis la requête**, recalculé à partir de
  `posture` × `appui` × `verdict`.

Toute entrée invalide renvoie 400. On n'essaie pas de « réparer » une valeur douteuse :
échouer bruyamment plutôt que silencieusement.

### Abus

Pas de limitation de débit pour ce sprint — c'est un choix, pas un oubli. Ce qui limite
la casse : aucune route de listing, aucune donnée d'autrui lisible, format de prénom
contraint. Si le produit prend, la première mesure sera un plafond par IP sur
`POST /api/chroniques`. Consigner ici le jour où c'est fait.

## 4. Image Open Graph

Deux routes, une seule composition (`components/ApercuPartage.tsx`), API `ImageResponse`
de `next/og`, 1200 × 630 :

| Route | Contenu |
|---|---|
| `/chronique/[id]/opengraph-image` | Prénom, titre de la fin, « Et toi, ça finit comment ? » |
| `/opengraph-image` | Image générique — l'adresse du site circule elle aussi |

- **Cache selon ce qui est représenté.** Une chronique est immuable : `max-age=31536000,
  immutable`, l'image se génère une fois et se ressert indéfiniment. L'image générique, qui
  sert aussi de repli, ne dépasse pas `max-age=60` — une lecture qui a échoué une fois ne
  doit pas figer un aperçu faux pendant un an.
- Une seule police embarquée (`components/Lora-SemiBold.ttf`, lue sur le disque, jamais par
  le réseau). Elle n'est importée par aucun module : `outputFileTracingIncludes` dans
  `next.config.ts` la force dans le déploiement, sinon elle manque en production.
- Si la chronique n'existe pas, a été supprimée ou est illisible : image générique, pas
  d'erreur. Un lien mort qui casse l'aperçu casse aussi la confiance dans tous les autres
  liens.
- **Vérification locale : `docs/APERCU-PARTAGE.md`.** Reste à faire en S5, une fois le
  déploiement debloqué : le validateur de partage de Facebook et un vrai envoi WhatsApp. Un
  `og:image` qui marche en local et pas dans le scraper est le piège classique.

## 5. Variables d'environnement

| Variable | Portée | Contenu |
|---|---|---|
| `SUPABASE_URL` | serveur | URL du projet |
| `SUPABASE_SERVICE_ROLE_KEY` | serveur | Clé de service — **jamais** préfixée `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_SITE_URL` | serveur | Base des URL absolues (métadonnées OG) — `lib/site.ts` |

`NEXT_PUBLIC_SITE_URL` garde son préfixe par continuité de configuration, mais plus rien ne
la lit dans le navigateur : le lien de partage se construit sur `window.location.origin`,
qui ne peut pas être mal renseigné. Absente, `lib/site.ts` retombe sur l'URL que Vercel
injecte (`VERCEL_PROJECT_PRODUCTION_URL`) — un aperçu pointant vers une adresse de
déploiement vaut mieux qu'un aperçu pointant vers `localhost`.

`.env.local` est ignoré par git. En production, les variables vivent dans Vercel. Aucune
clé ne transite par une conversation ni par un commit.

Contrôle avant chaque déploiement : `grep -r "NEXT_PUBLIC" app/ lib/ components/` ne doit
faire apparaître que `NEXT_PUBLIC_SITE_URL`.

## 6. Mesure

Les quatre événements et l'endroit exact où ils sont émis :

| Événement | Émis quand |
|---|---|
| `demarrage` | Validation de l'écran prénom, avant le premier nœud — porte la chronique d'origine quand le joueur arrive par le CTA d'une page partagée (`/jouer?depuis=<id>`) |
| `fin_atteinte` | Insertion réussie de la chronique (émis côté serveur, dans la même route) |
| `partage_clique` | Appui sur « Partager ma chronique » |
| `lecture_partagee` | Ouverture d'une page `/chronique/[id]` **côté navigateur** |

Deux précisions que l'implémentation a imposées :

- **La chronique est insérée dès l'arrivée sur l'écran de fin**, pas au clic sur Partager.
  Sinon `fin_atteinte` ne compterait que les joueurs qui partagent, et le taux de
  complétion — la mesure qui décide de la suite du produit — serait faux. Effet de bord
  bienvenu : le lien est prêt avant que le joueur ne le demande.
- **`lecture_partagee` est émis depuis le navigateur**, pas au rendu serveur. La page sera
  aussi visitée par les robots d'aperçu de Facebook et WhatsApp, dont les passages
  gonfleraient le dénominateur du retour de boucle sans qu'aucun humain n'ait rien lu.
- **Un événement ne se perd jamais pour son origine.** `chronique_id` est une clé
  étrangère : une chronique supprimée entre la lecture et le démarrage ferait échouer
  l'insertion, et le `demarrage` disparaîtrait — donc le dénominateur du taux de
  complétion. L'écriture est retentée sans origine, une seule fois.

Les taux qui décideront de la suite (`SPEC.md` §12) :

```sql
-- taux de complétion
select
  count(*) filter (where type = 'fin_atteinte')::float
  / nullif(count(*) filter (where type = 'demarrage'), 0) as completion
from evenements;

-- taux de partage
select
  count(*) filter (where type = 'partage_clique')::float
  / nullif(count(*) filter (where type = 'fin_atteinte'), 0) as partage
from evenements;

-- retour de boucle : les lecteurs deviennent-ils joueurs ?
-- Seuls comptent les demarrages venus du CTA d'une page partagee, reconnaissables
-- a leur chronique d'origine. Compares a tous les demarrages, le rapport melangerait
-- les arrivees directes et pourrait depasser 1 sans rien vouloir dire.
select
  count(*) filter (where type = 'demarrage' and chronique_id is not null)::float
  / nullif(count(*) filter (where type = 'lecture_partagee'), 0) as retour
from evenements;
```

**Aucune donnée personnelle dans `evenements`** : pas de prénom, pas d'IP, pas
d'identifiant de visiteur. Ces requêtes ne servent qu'à décider s'il faut construire la
catégorie suivante, pas à suivre quelqu'un.

## 7. Écrire avant de confirmer

L'écran de fin n'affiche le lien de partage **qu'après** la réponse confirmant l'insertion.
Si l'insertion échoue, on le dit et on propose de réessayer — on n'affiche jamais un lien
qui ne mènerait nulle part. Un message de succès sur une écriture qui n'a pas eu lieu est
un mensonge que l'utilisateur découvre en partageant, devant ses amis.

## 8. Coût

Supabase et Vercel en offre gratuite couvrent largement le sprint. Les deux postes à
surveiller si le produit décolle : la génération d'images OG (traitée par le cache
immuable ci-dessus) et la bande passante Vercel. Rien à optimiser d'autre maintenant.
