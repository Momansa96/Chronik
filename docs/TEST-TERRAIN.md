# Test terrain — ce qui ne se prouve que sur un téléphone

Section S5. Tout ce qui suit demande un vrai Android et une vraie conversation : rien de
tout cela ne se vérifie en `curl`, et rien de tout cela n'a été vérifié à ce jour.

Le contexte visé est explicite (`SPEC.md` §2) : Android d'entrée de gamme, data chère et
lente, navigateur intégré de WhatsApp et de Facebook. **C'est là qu'il faut tester, pas
dans Chrome sur ordinateur.**

## Avant de commencer

Le déploiement doit être complet. Vérification en une commande, sans écrire en base :

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X DELETE \
  "https://chronik-ochre.vercel.app/api/chroniques/zzzzzzzz?jeton=inexistant"
```

`404` : la base répond, on peut tester. `500` : `SUPABASE_URL` ou
`SUPABASE_SERVICE_ROLE_KEY` manque côté Vercel, **inutile d'aller plus loin** — aucune
chronique ne sera enregistrée et toute page partagée répondra 500.

## Le parcours, sur le téléphone

1. Ouvrir le site, choisir « Amour et trahison », entrer un prénom, choisir le genre.
2. Dérouler l'histoire jusqu'à une fin. Vérifier au passage :
   - la barre de progression avance à chaque nœud ;
   - aucun marqueur (`{prenom}`, `[fort/forte]`) ne reste visible dans le texte ;
   - le texte s'affiche sans attendre le réseau ;
   - le bas de l'écran n'est pas mangé par la barre d'adresse.
3. Sur l'écran de fin : le lien n'apparaît **qu'après** l'enregistrement. Si le message
   « la chronique n'a pas pu être enregistrée » s'affiche, noter ce que dit la console.

## Le partage, le vrai test

4. Appuyer sur « Partager ma chronique ». Sur Android, la feuille de partage native doit
   s'ouvrir. Si elle ne s'ouvre pas, le bouton « Copier le lien » doit rester utilisable —
   il est là dans tous les cas.
5. Envoyer le lien sur WhatsApp, **depuis le téléphone**, à un autre téléphone.
   - L'aperçu s'affiche-t-il ? Image, titre de la fin, morale.
   - Combien de temps met-il à apparaître ? WhatsApp abandonne vite sur réseau lent.
6. Refaire l'envoi dans Facebook Messenger, puis en publication Facebook.
7. Passer l'URL au débogueur de partage de Facebook. Le scraper garde son cache : après
   toute correction, utiliser « Scrape again ».

## Le retour de boucle

8. **Ouvrir le lien reçu dans le navigateur intégré de WhatsApp** (appui direct sur
   l'aperçu, sans « ouvrir dans le navigateur »).
   - la chronique se lit en entier ;
   - le CTA « Et toi, ça finit comment ? » est visible sans chercher ;
   - il mène bien à `/jouer?depuis=<id>` et une partie démarre.
9. Refaire depuis le navigateur intégré de Facebook.

## Ce qu'il faut mesurer pendant le test

- **Poids réel de la page**, mesuré depuis le téléphone en 3G bridée. Budget :
  moins de 260 Ko au premier affichage (`SPEC.md` §2). Mesuré en production le 8 septembre
  2026 : accueil 222,9 Ko, `/jouer` 225,4 Ko. La page partagée n'a pas pu être mesurée,
  la base ne répondant pas.
- **Les quatre événements** doivent apparaître en base après le parcours complet :
  `demarrage`, `fin_atteinte`, `partage_clique`, `lecture_partagee` — et le `demarrage`
  déclenché par le CTA porte l'identifiant de la chronique lue (`docs/BACKEND.md` §6).

## Après le test

Purger les chroniques et les événements créés pendant les essais : ils faussent les taux
qui décideront de la suite du produit. La chronique se supprime par sa route
(`DELETE /api/chroniques/<id>?jeton=<jeton>`), les événements directement en base.

**Les deux tables, pas seulement `chroniques`.** La clé étrangère est en `on delete set
null` : supprimer une chronique laisse ses événements derrière elle, `chronique_id` à
`null`, et ils continuent de compter dans les taux. Purger dans la séance qui les crée —
trois semaines plus tard, plus personne ne saura lesquels étaient des essais.
