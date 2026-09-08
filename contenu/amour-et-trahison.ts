import type { Categorie } from "@/types/narration";

/* Conventions d'écriture (SPEC.md §3) :
   - {prenom} et {amour} sont remplacés à l'affichage.
   - [masculin/féminin] s'accorde TOUJOURS sur le joueur, jamais sur {amour}.
     Aucun texte ne doit accorder sur {amour} : son genre est l'opposé de celui
     du joueur, et une seconde notation ne produirait que des accords faux.
   - On écrit d'abord pour éviter l'accord ; la notation est l'exception.
   - Phrases courtes, présent de narration, du dialogue. Se relit à voix haute. */

export const amourEtTrahison: Categorie = {
  id: "amour-et-trahison",
  titre: "Amour et trahison",

  /* Un chapitre est une nuit : tout ce qui compte dans une chronique arrive
     apres la tombee du jour (docs/DIRECTION-ARTISTIQUE.md §1). */
  chapitres: [
    "Le premier soir",
    "Les semaines d'après",
    "Le signal",
    "Ce que tout le monde savait",
    "La confrontation",
  ],
  episodes: 7,

  noeudInitial: "intro",

  /* Le pool est choisi par le genre du joueur : on tire dans l'autre. */
  prenomsAmour: {
    h: ["Sènami", "Chimène", "Ornella", "Fabiola", "Nadège", "Mariam", "Sylvie"],
    f: ["Cédric", "Rodrigue", "Wilfried", "Ulrich", "Anicet", "Landry", "Serge"],
  },

  noeuds: [
    {
      id: "intro",
      titre: "Un seul regard",
      chapitre: 1,
      episode: 1,
      texte:
        "Cotonou, vendredi soir.\n\n" +
        "{prenom} n'avait rien prévu. Passer, saluer, rentrer.\n\n" +
        "Et puis il y a eu ce mariage improvisé dans la cour d'à côté. La sono trop forte, les chaises en plastique alignées n'importe comment, tout le quartier debout.\n\n" +
        "C'est là que {amour} a traversé la foule.\n\n" +
        "Un regard. Un seul.\n\n" +
        "{prenom} a su, à cet instant précis, que la soirée n'allait pas se passer comme prévu.",
      suivant: "posture",
    },
    {
      id: "posture",
      titre: "Trois mètres",
      chapitre: 1,
      episode: 2,
      texte: "La musique baisse d'un cran. {amour} est toujours là, à trois mètres.",
      question: "Comment {prenom} joue le coup ?",
      choix: [
        {
          libelle: "Droit au but. Le charme, assumé.",
          pose: { posture: "charme" },
          suivant: "montee",
        },
        {
          libelle: "Doucement. Observer d'abord.",
          pose: { posture: "prudence" },
          suivant: "montee",
        },
      ],
    },
    {
      id: "montee",
      titre: "La montée",
      chapitre: 2,
      episode: 3,
      texte: {
        selon: "posture",
        cas: {
          charme:
            "{prenom} n'a pas perdu de temps.\n\n" +
            "Trois semaines, et ils sont de toutes les sorties. Les baptêmes, les anniversaires, les dimanches au maquis. Tout le quartier a compris.\n\n" +
            "« Vous formez un beau couple hein. »\n\n" +
            "{prenom} sourit à chaque fois. {prenom} y croit.",
          prudence:
            "{prenom} a pris son temps.\n\n" +
            "Des messages jusqu'à deux heures du matin. Des « tu dors ? » auxquels on répond toujours non.\n\n" +
            "Trois semaines sans que personne ne sache rien.\n\n" +
            "Et c'est justement ça qui rend la chose si bonne.",
        },
      },
      suivant: "signal",
    },
    {
      id: "signal",
      titre: "Le prénom sur l'écran",
      chapitre: 3,
      episode: 4,
      tirage: "doute",
      texte: {
        selon: "doute",
        cas: {
          oui:
            "Un soir, chez {amour}, le téléphone se met à vibrer sur la table.\n\n" +
            "Une fois. Deux fois. Six fois.\n\n" +
            "{prenom} ne cherchait rien. L'écran s'allume tout seul, juste là.\n\n" +
            "Un prénom. Encore. Et encore.\n\n" +
            "{amour} retourne le téléphone, l'air de rien.\n\n" +
            "« C'est le boulot. »\n\n" +
            "À onze heures du soir.",
          non:
            "Les semaines passent, et rien ne cloche.\n\n" +
            "{amour} appelle le matin, écrit le soir, présente {prenom} à sa mère un dimanche après la messe.\n\n" +
            "{prenom} n'a jamais été aussi tranquille dans une histoire. Vraiment jamais.\n\n" +
            "C'est peut-être ça, le problème.",
        },
      },
      suivant: "avertissement",
    },
    {
      id: "avertissement",
      titre: "Ouvre les yeux",
      chapitre: 4,
      episode: 5,
      texte:
        "Rachida n'a rien demandé. Elle a regardé {prenom} un long moment, puis elle a lâché :\n\n" +
        "« Je dis rien, hein. Je dis juste : ouvre les yeux. »",
      question: "Que fait {prenom} ?",
      /* Choix d'immersion : les deux options mènent au même nœud et ne posent
         aucune variable (SPEC.md §3, N5). */
      choix: [
        { libelle: "Balayer. Faire confiance.", suivant: "revelation" },
        { libelle: "Poser des questions, mine de rien.", suivant: "revelation" },
      ],
    },
    {
      id: "revelation",
      titre: "Six mois",
      chapitre: 4,
      episode: 6,
      texte: {
        selon: "doute",
        cas: {
          oui:
            "Le prénom sur l'écran avait un visage.\n\n" +
            "Une amie les a vus sortir d'un maquis, un mardi, en plein après-midi. Elle a pris la photo avant même de réfléchir.\n\n" +
            "Six mois. Ça durait depuis six mois.\n\n" +
            "Et tout le monde savait, sauf {prenom}.",
          non:
            "Une conversation restée ouverte. Un téléphone posé sur le lit, un écran qui ne s'éteint pas assez vite.\n\n" +
            "{prenom} n'a lu que trois lignes.\n\n" +
            "Trois lignes ont suffi.\n\n" +
            "Personne n'aurait pu deviner. Pas un signe, pas un soupçon. Rien.",
        },
      },
      suivant: "confrontation",
    },
    {
      id: "confrontation",
      titre: "Plus rien à expliquer",
      chapitre: 5,
      episode: 7,
      texte:
        "{prenom} pose le téléphone.\n\n" +
        "{amour} ne dit rien. Il n'y a plus rien à expliquer.",
      question: "Face à la vérité, que fait {prenom} ?",
      choix: [
        {
          libelle: "Pardonner. Essayer de recoller.",
          pose: { verdict: "pardon" },
          suivant: "fin",
        },
        {
          libelle: "Rompre. Ce soir. Définitif.",
          pose: { verdict: "rupture" },
          suivant: "fin",
        },
      ],
    },
  ],

  /* id = posture_doute_verdict. La fin est calculée, jamais choisie. */
  fins: [
    {
      id: "charme_serein_pardon",
      titre: "Une seconde chance, en public",
      texte:
        "Ils sont restés ensemble. Tout le quartier l'a su, comme il avait su le reste.\n\n" +
        "Certains ont dit que {prenom} était [fou/folle]. D'autres n'ont rien dit du tout.\n\n" +
        "{prenom} a choisi de ne pas écouter.",
      morale:
        "{prenom} a tout vécu devant les autres, y compris ça. Recommencer, c'est encore une façon d'y croire.",
    },
    {
      id: "charme_serein_rupture",
      titre: "Le prix de la confiance",
      texte:
        "{prenom} est [parti/partie] le soir même, sans un mot de plus.\n\n" +
        "Le quartier, qui les avait vus arriver ensemble à toutes les fêtes, les a vus s'éviter aux suivantes.\n\n" +
        "On ne pose pas de questions. On regarde, c'est tout.",
      morale:
        "Aimer fort et vite, ça ne protège de rien. {prenom} l'a appris en une soirée.",
    },
    {
      id: "charme_doute_pardon",
      titre: "Le pardon devant tout le monde",
      texte:
        "{prenom} a pardonné. Publiquement, comme tout le reste.\n\n" +
        "Mais désormais, chaque fois que le téléphone de {amour} vibre, il y a un silence de deux secondes dans la pièce.\n\n" +
        "Deux secondes que personne ne commente.",
      morale:
        "{prenom} pardonne. Le quartier jugera, comme toujours. Mais le doute, lui, ne repart jamais vraiment.",
    },
    {
      id: "charme_doute_rupture",
      titre: "La rupture au grand jour",
      texte:
        "{prenom} avait vu le prénom sur l'écran. La suite n'était qu'une question de date.\n\n" +
        "La rupture a été brève, nette, sans un cri.\n\n" +
        "En sortant, {prenom} a respiré un grand coup. Ça faisait des semaines que ça n'était pas arrivé.",
      morale:
        "{prenom} avait vu venir la trahison et n'a pas fait semblant. La rupture est nette. Presque libératrice.",
    },
    {
      id: "prudence_serein_pardon",
      titre: "Recommencer en silence",
      texte:
        "Personne n'a jamais rien su de cette histoire. Personne ne saura non plus qu'elle a failli s'arrêter.\n\n" +
        "{prenom} a pardonné un mardi soir, sans témoin, comme tout le reste.\n\n" +
        "Ils ont continué.",
      morale:
        "{prenom} a construit cette histoire loin des regards. {prenom} la répare de la même façon, sans rien demander à personne.",
    },
    {
      id: "prudence_serein_rupture",
      titre: "Le calme d'après",
      texte:
        "{prenom} n'a pas crié. {prenom} a juste cessé de répondre.\n\n" +
        "Trois jours, puis une semaine, puis plus rien.\n\n" +
        "Il n'y a eu personne à prévenir : personne ne savait.",
      morale:
        "Personne ne savait pour eux. Personne ne saura pour la rupture. {prenom} referme l'histoire comme {prenom} l'avait ouverte : en silence.",
    },
    {
      id: "prudence_doute_pardon",
      titre: "Le doute qu'on garde pour soi",
      texte:
        "{prenom} n'en a parlé à personne. Pas même à Rachida, qui avait pourtant prévenu.\n\n" +
        "Ils sont restés ensemble et, de l'extérieur, rien n'a changé — parce que de l'extérieur, il n'y avait jamais rien eu à voir.\n\n" +
        "{prenom} regarde l'heure quand {amour} rentre tard. C'est tout. C'est déjà beaucoup.",
      morale:
        "{prenom} pardonne en silence, comme {prenom} a aimé : sans témoin. Le doute reste, lui aussi, sans témoin.",
    },
    {
      id: "prudence_doute_rupture",
      titre: "La sortie discrète",
      texte:
        "{prenom} a rendu ce qu'il y avait à rendre, effacé ce qu'il y avait à effacer, et c'était fini.\n\n" +
        "Rachida a compris toute seule. Elle n'a rien dit.\n\n" +
        "Personne d'autre n'a rien remarqué, parce qu'il n'y avait jamais rien eu à remarquer.",
      morale:
        "{prenom} n'avait rien dit à personne. Il n'y a donc rien à expliquer. C'est ce qui rend la rupture si simple.",
    },
  ],
};
