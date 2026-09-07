# Chroniques — spec du projet (sprint MVP)

## 1. Concept

Une PWA de chroniques interactives personnalisées : l'utilisateur choisit une catégorie d'histoire, entre son prénom, devient le personnage principal, et vit une histoire à embranchements (choix + événements aléatoires) qui se termine sur l'une de plusieurs fins possibles. À la fin, il peut partager sa chronique via un lien unique, relisible par d'autres sans pouvoir la modifier.

Inspiration assumée : le format des "chroniques" très populaires sur Facebook en Afrique francophone (histoires en épisodes, souvent romantiques/dramatiques, ton direct, parfois osé, avec une morale de fin).

## 2. Objectif du sprint (une semaine)

Sortir une seule catégorie complète et jouable de bout en bout, avec le mécanisme de partage fonctionnel. Pas de compte utilisateur, pas de plusieurs catégories actives, pas de personnalisation du second prénom.

**Définition du succès pour le sprint** : un utilisateur peut arriver sur le site, choisir la catégorie, entrer son prénom, vivre l'histoire jusqu'à une fin, et partager un lien qui affiche exactement sa chronique à quelqu'un d'autre.

## 3. Catégorie retenue pour le MVP : "Amour et trahison"

Les autres catégories (Action, Success story, Piquant) apparaissent en grisé sur l'écran d'accueil avec la mention "Bientôt" — visibles mais non cliquables.

### Variables du parcours

| Variable | Type | Origine |
|---|---|---|
| `prenom` | texte | saisi par l'utilisateur |
| `amour` | texte | tiré aléatoirement dans un pool de 6-8 prénoms au démarrage |
| `posture` | `charme` / `prudence` | choix A |
| `doute` | booléen | événement aléatoire (tirage 50/50) |
| `verdict` | `pardon` / `rupture` | choix C |

### Arbre narratif

**N1 — Intro (fixe)**
> Cotonou, un vendredi soir. {prenom} n'avait pas prévu de tomber sur {amour} ce soir-là — et pourtant, tout a commencé par un simple regard échangé dans la foule d'un mariage improvisé.

→ N2

**N2 — Choix A (posture)**
Question : "Comment {prenom} réagit-il/elle à cette rencontre ?"
- "Va droit au but, charme assumé" → `posture = charme`
- "Reste discret(ète), observe d'abord" → `posture = prudence`

→ N3

**N3 — Montée de la relation** (texte varie selon `posture`)
- Si `charme` : "Les choses sont allées vite. En quelques semaines, {prenom} et {amour} étaient de tous les événements ensemble, au vu et au su de tout le quartier."
- Si `prudence` : "{prenom} a pris son temps. Des messages échangés tard le soir, une complicité qui grandissait loin des regards."

→ N4

**N4 — Événement aléatoire (50/50)**
- Résultat A → `doute = true` : "Un soir, le téléphone de {amour} vibre sans arrêt. {prenom} aperçoit un prénom inconnu s'afficher, encore et encore."
- Résultat B → `doute = false` : "Les semaines passent, tranquilles. {prenom} n'a jamais été aussi serein(e) dans une relation."

→ N5

**N5 — Choix B (immersion, sans impact sur les variables)**
Question : "Un ami proche met en garde {prenom}. Comment réagit-il/elle ?"
- "Balaie le doute, fait confiance"
- "Pose discrètement des questions"

→ N6 (les deux options mènent au même nœud)

**N6 — Le secret éclate** (texte varie selon `doute`)
- Si `doute = true` : "Le prénom sur l'écran avait un visage. {amour} voit quelqu'un d'autre depuis des mois."
- Si `doute = false` : "Rien n'avait laissé présager ça. {prenom} découvre un message resté ouvert par erreur — une trahison silencieuse."

→ N7

**N7 — Choix C (confrontation)**
Question : "Face à la vérité, que fait {prenom} ?"
- "Pardonner et tenter de reconstruire" → `verdict = pardon`
- "Rompre, sans retour possible" → `verdict = rupture`

→ N8

**N8 — Fin (calculée)**

| `doute` | `verdict` | Titre de la fin | Morale |
|---|---|---|---|
| false | pardon | Une seconde chance | "Certaines histoires nous apprennent à aimer. Celle de {prenom} aura choisi d'y croire encore." |
| false | rupture | Le prix de la vérité | "La confiance aveugle a un prix, même quand tout semblait parfait." |
| true | pardon | Le pardon fragile | "{prenom} pardonne, mais le doute ne disparaît jamais vraiment." |
| true | rupture | La rupture annoncée | "{prenom} avait vu venir la trahison. La rupture est nette, presque libératrice." |

## 4. Écrans (flux UI/UX)

1. **Accueil** — nom de l'app, grille de catégories (2 colonnes), une seule active, bouton "Commencer"
2. **Prénom** — question courte, champ de saisie, bouton "Démarrer l'histoire"
3. **Histoire** — barre de progression façon story (5 segments), texte narratif en police éditoriale, boutons de choix quand applicable
4. **Fin** — titre de la fin, morale en italique, bouton principal "Partager ma chronique", bouton secondaire "Recommencer"

### Principes UI/UX retenus
- Distinction visuelle claire entre le texte narratif (police éditoriale/serif) et les éléments d'interface (police standard)
- Barre de progression visible pendant toute l'histoire pour renforcer la sensation de "jeu" plutôt que de simple lecture
- Catégories non disponibles visibles mais grisées, avec mention "Bientôt" — donne une impression de contenu à débloquer
- Le partage est toujours l'action visuellement principale sur l'écran de fin

*(La direction artistique détaillée — palette, typographies, ton visuel — reste à définir séparément.)*

## 5. Modèle de données

Une seule table nécessaire pour le MVP :

```
table: chroniques
- id (identifiant court, ex: nanoid 8 caractères) — clé primaire, utilisé dans l'URL /chronique/[id]
- prenom (texte)
- amour (texte)
- posture (texte)
- doute (booléen)
- verdict (texte)
- fin_id (texte — identifiant de la fin obtenue)
- created_at (timestamp)
```

Pas de table utilisateur, pas d'authentification. L'arbre narratif lui-même (textes, embranchements) peut rester en dur côté code (JSON ou objet JS), pas besoin de le stocker en base.

## 6. Architecture technique

- **Frontend** : Next.js, PWA (manifest + service worker basique pour l'installabilité)
- **Backend léger** : Supabase (une seule table, pas d'Auth nécessaire)
- **Hébergement** : Vercel
- **Génération du lien de partage** : à la fin du parcours, insertion dans `chroniques`, redirection/affichage de l'URL `/chronique/[id]`
- **Page de lecture partagée** (`/chronique/[id]`) : route en lecture seule qui recharge les variables depuis la base et réaffiche le texte interpolé correspondant à la fin obtenue, sans possibilité de rejouer les choix

## 7. Hors scope pour ce sprint

- Personnalisation du prénom de l'intérêt amoureux par l'utilisateur
- Catégories Action, Success story, Piquant (prévues, pas construites)
- Compte utilisateur / historique des chroniques jouées
- Direction artistique finale (à traiter séparément par la suite)
- Mode hors-ligne complet (au-delà de l'installabilité PWA de base)
- Troisième option "vengeance" au choix de confrontation

## 8. Prochaines étapes après le sprint

- Mesurer le taux de complétion et de partage de la première catégorie avant d'investir dans les suivantes
- Définir la direction artistique complète (palette, typographies, illustrations éventuelles)
- Étendre l'arbre narratif ou ouvrir une deuxième catégorie selon les retours
