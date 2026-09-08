# Vérifier l'aperçu de partage

Ce que voit un contact dans WhatsApp ou Facebook avant de cliquer. C'est le maillon dont
dépend la boucle du produit : il se vérifie, il ne se suppose pas.

## En local — procédure éprouvée le 8 septembre 2026

`next build` puis `next start` : le serveur de développement ne sert pas les images
d'aperçu dans les mêmes conditions, et depuis Turbopack `next build` n'affiche plus les
tailles.

```bash
npm run build && npm start          # sert sur http://127.0.0.1:3000
```

**L'image générique** (celle de l'accueil, et le repli de toute chronique introuvable) :

```bash
curl -s -o /tmp/og.png -w "%{http_code} %{content_type} %{size_download}\n" \
  http://127.0.0.1:3000/opengraph-image
```

Attendu : `200 image/png` et environ 60 Ko. Ouvrir le fichier — une image de 0 octet ou
une police de repli signalent que `components/Lora-SemiBold.ttf` n'a pas été lu.

**L'image d'une chronique**, avec un enregistrement de test créé puis supprimé :

```bash
# Creation — retourne {"id":"...","jetonSuppression":"..."}
curl -s -X POST http://127.0.0.1:3000/api/chroniques \
  -H "Content-Type: application/json" \
  -d '{"prenom":"Awa","genre":"f","amour":"Kofi","amourSaisi":true,
       "posture":"charme","doute":true,"verdict":"pardon"}'

# Image — attendu 200, et cache-control immutable
curl -s -D - -o /tmp/og-chronique.png http://127.0.0.1:3000/chronique/<id>/opengraph-image \
  | grep -i "cache-control"

# Metadonnees servies dans le HTML, robot d'apercu compris
curl -s http://127.0.0.1:3000/chronique/<id> | grep -o '<meta property="og:[^>]*>'

# Purge — les donnees de test ne restent jamais en base
curl -s -o /dev/null -w "%{http_code}\n" -X DELETE \
  "http://127.0.0.1:3000/api/chroniques/<id>?jeton=<jetonSuppression>"
```

**Pièges rencontrés :**

- `og:image` doit sortir en **URL absolue**. Sans `metadataBase` (posé dans
  `app/layout.tsx` depuis `lib/site.ts`), Next produit une URL relative que le robot
  d'aperçu ne suit pas — le lien arrive nu, et personne ne clique.
- La police de l'image n'est importée par aucun module : elle est déclarée dans
  `outputFileTracingIncludes` (`next.config.ts`). La retirer de là ne casse rien en local
  et casse tout en production.
- Le `cache-control` doit être `immutable` pour une chronique existante et court
  (`max-age=60`) pour l'image générique. Un aperçu générique figé un an, c'est une
  chronique dont l'image ne reviendra jamais si la lecture a échoué une fois.

## En ligne — reste à faire (S5)

Bloqué tant que le déploiement Vercel répond 404 (`docs/JOURNAL.md`).

1. Validateur de partage de Facebook : coller l'URL d'une vraie chronique, vérifier
   l'image, le titre et la description. Le scraper met en cache — utiliser « Scrape
   again » après toute correction.
2. Envoi WhatsApp réel de téléphone à téléphone : c'est le seul test qui compte, WhatsApp
   ayant ses propres règles de taille et de cache d'aperçu.
3. Ouvrir le lien reçu **dans le navigateur intégré** de WhatsApp puis de Facebook, et
   dérouler jusqu'au CTA « Et toi, ça finit comment ? ».
