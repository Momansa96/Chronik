# Chronik — plan de développement jusqu'au vendredi 11 septembre 2026, 13h

## 1. Le temps réellement disponible

Nous sommes le **lundi 7 septembre 2026 au soir**. L'échéance est le **vendredi 11
septembre à 13h**.

| Jour | Disponible | Affectation |
|---|---|---|
| Lundi 7 (soir) | ~45 min | Mise en place du squelette et du déploiement |
| Mardi 8 | 1 journée | S1 textes · S2 moteur |
| Mercredi 9 | 1 journée | S2 écrans |
| Jeudi 10 | 1 journée | S3 base et lien · S4 boucle de partage |
| Vendredi 11 | **4 h** (9h-13h) | S5 terrain, correctifs, livraison |

Soit **trois journées pleines et deux fragments**. C'est court mais tenable, à une
condition : la liste de coupe du §6 est décidée maintenant, pas mercredi soir dans la
panique.

## 2. Règle du gel

**Vendredi 11h : gel des fonctionnalités.** Après cette heure, plus une seule ligne qui
ajoute quelque chose — uniquement des correctifs sur ce qui est cassé, ou rien.

Les deux dernières heures ne sont pas du développement, ce sont le déploiement, le test
final sur un vrai téléphone et la marge. Un produit qu'on livre en poussant du code à
12h55 est un produit qu'on livre cassé.

## 3. Ce qu'on rend vendredi 13h

La livraison n'est pas « du code », c'est ceci, et c'est vérifié avant d'être annoncé :

1. Une **URL de production** qui répond, sur laquelle un inconnu peut jouer.
2. Le **parcours complet** : accueil → prénom → histoire → fin, sur téléphone.
3. Un **lien de partage réel**, envoyé sur WhatsApp, qui s'affiche **avec son aperçu
   personnalisé** et se rouvre chez quelqu'un d'autre.
4. Depuis cette page partagée, un **bouton qui lance une nouvelle partie**.
5. Le dépôt propre sur `main`, avec `SPEC.md`, `CLAUDE.md` et `docs/`.

Les points 3 et 4 sont la définition du succès du sprint (`SPEC.md` §2). Ce sont eux qu'on
protège quand le temps manque, pas la beauté des écrans.

## 4. Plan jour par jour

### Lundi 7, ce soir — 45 minutes

Objectif unique : **prouver la chaîne de déploiement avant d'avoir quoi que ce soit à
déployer.**

- `create-next-app` (TypeScript, App Router, Tailwind), structure de `CLAUDE.md`.
- Une page d'accueil qui affiche le nom du produit, rien de plus.
- Dépôt connecté à Vercel, **déployé, URL ouverte sur un téléphone**.

Découvrir un problème de déploiement jeudi soir coûte le sprint. Le découvrir ce soir
coûte vingt minutes.

*Branche : `chore/init-projet` → `develop`.*

### Mardi 8 — S1 textes, puis S2 moteur

**Matin (boîte de temps stricte : 3 h).** Les huit nœuds et les huit fins, en version
définitive. Relecture à voix haute — si ça ne se dit pas, ça se réécrit. Choisir le pool
de 6-8 prénoms. **Trancher le nom du produit et vérifier le domaine** (`SPEC.md` §11) : ce
choix bloque la mise en ligne, il ne peut pas attendre jeudi.

Le minuteur compte. Ces textes seront réécrits après le sprint de toute façon ; ce qu'il
faut aujourd'hui, c'est une voix, pas la perfection.

**Après-midi.** Le moteur : types `Noeud` / `Variables`, interpolation, résolution de
`[masculin/féminin]`, `calculerFin`, et le contenu rempli dans `contenu/`. Tests
unitaires, dont celui qui vérifie qu'aucun texte rendu ne laisse traîner un `[` ou un `{`.

**Fin de journée, 20 minutes : la preuve de faisabilité de l'image OG.** Une image générée
en dur sur une page de test, déployée, passée au validateur de partage de Facebook. C'est
le point le plus risqué du sprint ; on veut le savoir mardi, pas jeudi soir.

*Livrable : `npm test` vert, un parcours complet démontrable en console, un aperçu OG qui
s'affiche dans un scraper réel.*
*Branches : `feat/s1-textes`, `feat/s2-moteur`.*

### Mercredi 9 — S2, les écrans

Accueil (grille de catégories, une active, les autres grisées « Bientôt »), écran prénom
(prénom, genre, prénom de l'autre facultatif), écran histoire (barre à cinq segments,
texte serif, boutons de choix), écran de fin (titre, morale, deux boutons).

Typographie posée : système pour l'interface, une seule serif pour la narration.

*Livrable de fin de journée : le parcours est **jouable de bout en bout sur un téléphone**,
en local, jusqu'à l'écran de fin. Sans base de données, sans partage — mais jouable.*
*Branche : `feat/s2-moteur` (suite).*

### Jeudi 10 — S3 le matin, S4 l'après-midi

**Matin.** Supabase : les deux tables, RLS activée sans policy, les routes
`POST /api/chroniques`, `POST /api/evenements`, la validation serveur, le recalcul de
`fin_id`. Puis la page `/chronique/[id]` en Server Component, en `noindex`.

**Après-midi.** L'image OG dynamique (le mécanisme est déjà prouvé depuis mardi, il ne
reste qu'à le brancher sur les vraies données), les métadonnées, le bouton de partage avec
son repli « copier le lien », et le CTA « Et toi, ça finit comment ? » sur la page
partagée.

*Livrable de fin de journée : **un lien envoyé sur WhatsApp depuis un téléphone, ouvert sur
un autre téléphone.** Si ça marche jeudi soir, le sprint est gagné.*
*Branches : `feat/s3-partage-lien`, `feat/s4-boucle-virale`.*

### Vendredi 11, 9h-13h — S5 terrain et livraison

- **9h00-10h00** — Test dans les navigateurs intégrés de WhatsApp et Facebook sur un vrai
  Android. C'est là que sortent les surprises : `100vh`, `navigator.share` absent,
  police qui ne charge pas.
- **10h00-11h00** — Poids de page (mesure sur le serveur de production, moins de 260 Ko
  dont 40 de code applicatif), vérification que les
  quatre événements arrivent bien en base, dernières corrections.
- **11h00** — **Gel.** Fusion de `develop` vers `main`, déploiement de production.
- **11h30-12h30** — Parcours complet sur l'URL de production, par quelqu'un qui n'a pas
  écrit le code. Partage réel. Relecture des textes à l'écran.
- **12h30-13h00** — Marge. Elle sert toujours.

## 5. Chemin critique

Un seul enchaînement porte réellement l'échéance :

> moteur → écran histoire → insertion en base → page partagée → **image OG** → CTA de retour

Tout le reste peut glisser sans faire tomber la livraison. L'**image OG** en est le maillon
le plus fragile parce qu'elle dépend d'un scraper externe qu'on ne contrôle pas — d'où la
preuve de faisabilité dès mardi soir, hors du chemin critique.

## 6. Liste de coupe, décidée maintenant

Si le retard s'installe, on coupe **dans cet ordre**, sans rediscuter :

1. **Le champ « prénom de l'autre »** — repli sur le tirage aléatoire seul. Économise la
   validation serveur et tout le sujet modération.
2. **La suppression par jeton** — on garde le `noindex` et la mention « fiction ».
3. **Les événements `partage_clique` et `lecture_partagee`** — on garde `demarrage` et
   `fin_atteinte`, le minimum pour calculer le taux de complétion.
4. **La transition en fondu.**
5. **L'écran d'accueil avec sa grille** — repli sur un titre et un bouton.

**Jamais coupés**, quoi qu'il arrive : l'image OG, la page partagée, le CTA de retour. Sans
eux, on livre un jouet qui ne se partage pas, c'est-à-dire pas le produit spécifié.

## 7. Risques et parades

| Risque | Parade |
|---|---|
| L'aperçu OG ne s'affiche pas dans le scraper Facebook | Preuve de faisabilité mardi soir, hors chemin critique |
| Les textes débordent sur l'après-midi | Boîte de temps de 3 h, minuteur, on ne repolit pas |
| RLS ou clé Supabase mal configurée | Tester l'insertion depuis la production, pas seulement en local |
| Pas de vrai téléphone Android sous la main vendredi | En prévoir un dès mardi ; sans test terrain, la livraison n'est pas vérifiée |
| Le nom du produit non tranché bloque le domaine | Décision mardi matin, avant d'écrire une ligne |
| Un correctif de dernière minute casse la production | Gel à 11h. Aucune exception. |

## 8. Checklist de livraison, à cocher avant 13h

- [ ] L'URL de production répond sur un téléphone qui n'a jamais visité le site
- [ ] Le parcours complet aboutit à une fin cohérente avec les choix faits
- [ ] Les huit fins sont atteignables (vérifier au moins quatre parcours différents)
- [ ] Aucun `[masculin/féminin]` ni `{prenom}` visible à l'écran
- [ ] Le lien partagé affiche son aperçu personnalisé dans WhatsApp **et** Facebook
- [ ] La page partagée s'ouvre chez quelqu'un d'autre et propose de jouer
- [ ] Le bouton « copier le lien » fonctionne quand le partage natif est absent
- [ ] Les événements sont en base (`select type, count(*) from evenements group by type`)
- [ ] Poids du premier affichage sous 260 Ko, dont moins de 40 Ko de code applicatif
- [ ] Aucune erreur en console
- [ ] `grep -r "NEXT_PUBLIC" app/ lib/ components/` ne montre que `NEXT_PUBLIC_SITE_URL`
- [ ] `main` est à jour et déployée

## 9. Démonstration — deux minutes

Répétée une fois jeudi soir, pas improvisée :

1. **Le problème** (15 s) — les chroniques cartonnent sur Facebook, mais on les lit, on n'y
   est pas.
2. **Le parcours** (45 s) — entrer un prénom en direct, faire deux choix, arriver à une fin.
3. **Le partage** (45 s) — envoyer le lien à quelqu'un dans la salle, **montrer l'aperçu
   avec son prénom**, le laisser l'ouvrir et lancer sa propre chronique. C'est le moment
   qui doit rester en tête.
4. **La suite** (15 s) — trois catégories prêtes à ouvrir, et ce qu'on mesure avant de les
   construire.
