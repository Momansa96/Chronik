import type { Categorie } from "@/types/narration";

/* Conventions d'écriture (SPEC.md §3) :

   - Première personne. Le joueur EST le personnage : « je me lève », pas
     « {prenom} se lève ». Les répliques portent une étiquette de locuteur,
     comme dans les chroniques Facebook dont le format est repris.
   - {prenom} et {amour} sont remplacés à l'affichage. {prenom} n'apparaît donc
     que dans la bouche des autres, jamais dans la narration.
   - Presque tout l'arbre se dédouble par `selon: "genre"`. Ce n'est pas une
     coquetterie : le récit parle d'un corps qui a porté des enfants et d'une
     dépendance économique, deux choses qui ne se transposent pas d'un genre à
     l'autre en changeant un accord.
     Côté féminin, l'époux est riche et la violence devient physique.
     Côté masculin, c'est l'épouse qui rapporte l'argent et la violence reste
     économique et publique — une épouse qui frappe son mari à la ceinture
     bascule dans un registre que le reste du récit ne tient pas.
   - Conséquence heureuse : à l'intérieur d'une branche de genre, le genre de
     {amour} est connu (c'est l'opposé de celui du joueur). On peut donc écrire
     « il » ou « elle » librement. La notation [masculin/féminin] ne sert plus
     que dans les rares nœuds non dédoublés.
   - Phrases courtes, présent de narration, du dialogue. Se relit à voix haute.
   - Pas d'émojis, jamais, y compris dans les répliques. */

export const poidsDuMariage: Categorie = {
  id: "poids-du-mariage",
  titre: "Le poids d'un mariage",

  avertissement:
    "Cette chronique raconte une histoire de tromperie et de violences dans le couple. " +
    "Certaines scènes sont dures.",

  aide:
    "En Côte d'Ivoire, la ligne verte 1308 accueille les victimes de violences, " +
    "gratuitement et à toute heure.",

  chapitres: [
    "Six heures trente",
    "L'anniversaire",
    "Ce qui est écrit",
    "Quatre mois",
    "Supporte",
    "Une seule journée",
    "Six ans",
  ],
  /* Livraison des chapitres 1 a 3. La suite est ecrite et vit dans
     contenu/le-poids-d-un-mariage-suite.ts, qui explique comment la publier. */
  livraison: { chapitres: 3, episodes: 12, derniers: ["la-promesse"] },

  pause: {
    titre: "La suite arrive",
    texte:
      "Vous venez de terminer le chapitre 3.\n\n" +
      "Ce que vaut cette promesse quatre mois plus tard, ce qu'on répond à " +
      "quelqu'un qui appelle au secours, et la seule journée qui aura suffi à " +
      "tout renverser : la suite sort chapitre par chapitre.\n\n" +
      "Revenez demain.",
    relance: "Nouveau chapitre demain",
  },

  noeudInitial: "matin",

  /* Le pool est choisi par le genre du joueur : on tire dans l'autre. */
  prenomsAmour: {
    h: ["Aminata", "Chantal", "Estelle", "Prisca", "Adjoua", "Bintou", "Solange"],
    f: ["Koffi", "Yao", "Serge", "Aristide", "Franck", "Hervé", "Wilfried"],
  },

  noeuds: [
    {
      id: "matin",
      titre: "Six heures trente",
      chapitre: 1,
      episode: 1,
      texte: {
        selon: "genre",
        cas: {
          f:
            "Abidjan ne dort jamais vraiment. À six heures, Cocody est déjà debout : les klaxons sur la grande route, le balai de la voisine sur son carrelage, une radio quelque part qui parle de la pluie.\n\n" +
            "Mais dans cette maison, ce n'est jamais la ville qui me réveille.\n\n" +
            "C'est ma fille.\n\n" +
            "J'ouvre les yeux, je tourne la tête vers le berceau posé contre le lit. Elle pleure. Deux mois, et déjà une voix qui porte.\n\n" +
            "Je la prends, je la serre contre moi.\n\n" +
            "Moi : Tu es réveillée, mon cœur ? Salut, toi...\n\n" +
            "Je l'embrasse sur le front et je m'installe pour lui donner le sein.\n\n" +
            "Mon réveil sonne pendant qu'elle tète. Six heures trente. Je regarde l'écran par-dessus sa tête et je souffle.\n\n" +
            "Moi : C'est l'heure du petit déjeuner de ton papa.\n\n" +
            "Je la berce jusqu'à ce qu'elle se rendorme, je la repose, je descends. Douche, pagne propre, cuisine. La maison est encore silencieuse. J'ai peut-être quarante minutes devant moi.\n\n" +
            "J'en ai dix.\n\n" +
            "{amour} : {prenom} ! {prenom} !\n\n" +
            "Je m'arrête net, le couteau en l'air. Deux secondes plus tard, le bébé pleure à l'étage. Je monte en courant.\n\n" +
            "Il est allongé sur le lit, un bras sur les yeux. Le berceau hurle à côté de lui.\n\n" +
            "{amour} : Prends le bébé. Je veux dormir.\n\n" +
            "Je ne réponds rien. Je prends ma fille.\n\n" +
            "Moi : Chut... maman est là.\n\n" +
            "Je la berce debout, au milieu de la chambre, pendant que son père se rendort. Quand elle se calme, je la repose et je redescends.\n\n" +
            "Dans l'escalier, des petits pas. Mon fils, deux ans, qui pleure sans rien expliquer.\n\n" +
            "Moi : Qu'est-ce qu'il y a, mon cœur ?\n\n" +
            "Il pleure encore. Je comprends avant qu'il parle. Je le remonte, je le change, je le rhabille, je le recouche.\n\n" +
            "Moi : Rendors-toi. Maman doit finir le petit déjeuner.\n\n" +
            "Il tend les bras. Il ne veut pas rester seul.\n\n" +
            "L'enfant : Maman.\n\n" +
            "Moi : Bon. Viens. Mais on ne réveille pas ta sœur.\n\n" +
            "Je le noue sur mon dos avec un pagne et je redescends finir la cuisine avec lui contre moi. Il se rendort avant que l'eau bouille.\n\n" +
            "Vers sept heures et demie, {amour} descend, le bébé dans les bras.\n\n" +
            "Moi : Bonjour, chéri.\n\n" +
            "{amour} : Bonjour. Elle ne fait que pleurer. Prends-la, je dois me préparer.\n\n" +
            "Je détache mon fils endormi, je l'allonge sur le canapé, je prends la petite. Il remonte.\n\n" +
            "Une heure plus tard, tout le monde est lavé, habillé, assis. Les deux grands devant leurs assiettes, la petite contre moi. La table est mise.\n\n" +
            "{amour} redescend en costume.\n\n" +
            "{amour} : J'y vais. Je déjeune au bureau.\n\n" +
            "Moi : Pourquoi ? J'ai préparé.\n\n" +
            "{amour} : Je suis pressé.\n\n" +
            "Moi : Alors attends, je t'emballe ça.\n\n" +
            "{amour} : Ce n'est pas la peine.\n\n" +
            "Moi : Ça ne me dérange pas.\n\n" +
            "Je mets tout dans une boîte, je reviens, je lui tends. Il la prend sans discuter.\n\n" +
            "Moi : Bonne journée.\n\n" +
            "{amour} : Merci.\n\n" +
            "Moi : Tu ne dis pas bonjour aux enfants ?\n\n" +
            "{amour} : Ah. Oui.\n\n" +
            "Il les embrasse un par un, vite. La porte claque.\n\n" +
            "Je reste deux secondes à regarder cette porte. Puis je me retourne vers mes enfants.\n\n" +
            "Voilà. Vingt-cinq ans, cinq ans de mariage, trois enfants en cinq ans. La grande a trois ans, le garçon deux, la petite deux mois. J'ai arrêté mes études à la première.\n\n" +
            "Et toutes mes matinées ressemblent à celle-là.",
          h:
            "Abidjan ne dort jamais vraiment. À six heures, Cocody est déjà debout : les klaxons sur la grande route, le balai de la voisine sur son carrelage, une radio quelque part qui parle de la pluie.\n\n" +
            "Mais dans cette maison, ce n'est jamais la ville qui me réveille.\n\n" +
            "C'est ma fille.\n\n" +
            "J'ouvre les yeux, je tourne la tête vers le berceau posé contre le lit. Elle pleure. Deux mois, et déjà une voix qui porte.\n\n" +
            "Je la prends, je la serre contre moi.\n\n" +
            "Moi : Tu es réveillée, mon cœur ? Salut, toi...\n\n" +
            "Je l'embrasse sur le front et je descends chauffer un biberon, elle contre mon épaule, en tenant la rampe d'une main.\n\n" +
            "Mon téléphone sonne pendant qu'elle boit. Six heures trente. Je regarde l'écran par-dessus sa tête et je souffle.\n\n" +
            "Moi : C'est l'heure du petit déjeuner de ta maman.\n\n" +
            "Je la berce jusqu'à ce qu'elle se rendorme, je la remonte, je la repose. Puis je redescends à la cuisine. La maison est encore silencieuse. J'ai peut-être quarante minutes devant moi.\n\n" +
            "J'en ai dix.\n\n" +
            "{amour} : {prenom} ! {prenom} !\n\n" +
            "Je m'arrête net, le couteau en l'air. Deux secondes plus tard, le bébé pleure à l'étage. Je monte en courant.\n\n" +
            "Elle est allongée sur le lit, un bras sur les yeux. Le berceau hurle à côté d'elle.\n\n" +
            "{amour} : Prends le bébé. Je veux dormir.\n\n" +
            "Je ne réponds rien. Je prends ma fille.\n\n" +
            "Moi : Chut... papa est là.\n\n" +
            "Je la berce debout, au milieu de la chambre, pendant que sa mère se rendort. Quand elle se calme, je la repose et je redescends.\n\n" +
            "Dans l'escalier, des petits pas. Mon fils, deux ans, qui pleure sans rien expliquer.\n\n" +
            "Moi : Qu'est-ce qu'il y a, mon cœur ?\n\n" +
            "Il pleure encore. Je comprends avant qu'il parle. Je le remonte, je le change, je le rhabille, je le recouche.\n\n" +
            "Moi : Rendors-toi. Papa doit finir le petit déjeuner.\n\n" +
            "Il tend les bras. Il ne veut pas rester seul.\n\n" +
            "L'enfant : Papa.\n\n" +
            "Moi : Bon. Viens. Mais on ne réveille pas ta sœur.\n\n" +
            "Je le cale sur ma hanche et je redescends finir la cuisine avec lui contre moi. Il se rendort avant que l'eau bouille.\n\n" +
            "Vers sept heures et demie, {amour} descend, le bébé dans les bras.\n\n" +
            "Moi : Bonjour, chérie.\n\n" +
            "{amour} : Bonjour. Elle ne fait que pleurer. Prends-la, je dois me préparer.\n\n" +
            "Je pose mon fils endormi sur le canapé, je prends la petite. Elle remonte.\n\n" +
            "Une heure plus tard, tout le monde est lavé, habillé, assis. Les deux grands devant leurs assiettes, la petite contre moi. La table est mise.\n\n" +
            "{amour} redescend en tailleur.\n\n" +
            "{amour} : J'y vais. Je déjeune au bureau.\n\n" +
            "Moi : Pourquoi ? J'ai préparé.\n\n" +
            "{amour} : Je suis pressée.\n\n" +
            "Moi : Alors attends, je t'emballe ça.\n\n" +
            "{amour} : Ce n'est pas la peine.\n\n" +
            "Moi : Ça ne me dérange pas.\n\n" +
            "Je mets tout dans une boîte, je reviens, je lui tends. Elle la prend sans discuter.\n\n" +
            "Moi : Bonne journée.\n\n" +
            "{amour} : Merci.\n\n" +
            "Moi : Tu ne dis pas bonjour aux enfants ?\n\n" +
            "{amour} : Ah. Oui.\n\n" +
            "Elle les embrasse un par un, vite. La porte claque.\n\n" +
            "Je reste deux secondes à regarder cette porte. Puis je me retourne vers mes enfants.\n\n" +
            "Voilà. Vingt-huit ans, cinq ans de mariage, trois enfants en cinq ans. La grande a trois ans, le garçon deux, la petite deux mois.\n\n" +
            "J'ai arrêté de travailler à la naissance de la première. On avait calculé ensemble : sa paie couvrait tout, la mienne aurait à peine payé la nounou dont on n'aurait alors plus eu besoin. C'était logique. Tout le monde a trouvé ça logique.\n\n" +
            "Et toutes mes matinées ressemblent à celle-là.",
        },
      },
      suivant: "gateau",
    },
    {
      id: "gateau",
      titre: "Un gâteau en avance",
      chapitre: 1,
      episode: 2,
      texte:
        "Les deux grands mangent tranquillement devant moi. La petite dort. Je les regarde et je souris toute seule, bêtement.\n\n" +
        "On frappe à la porte.\n\n" +
        "Moi : C'est {amour} ? <Il/Elle> a oublié ses clés ?\n\n" +
        "J'ouvre. C'est ma cousine, un grand gâteau dans les mains.\n\n" +
        "Moi : Dalanda !\n\n" +
        "Elle se met à chanter avant même d'entrer.\n\n" +
        "Dalanda : Joyeux anniversaire ! Joyeux anniversaire !\n\n" +
        "Moi : Merci, cousine... Mais mon anniversaire, c'est demain.\n\n" +
        "Dalanda : Je sais. J'ai pris de l'avance. Il n'y a aucun mal à ça, non ?\n\n" +
        "Elle embrasse les trois enfants un par un avant de poser le gâteau sur la table. On le coupe, on en goûte une part debout, comme des voleuses.\n\n" +
        "Moi : Merci vraiment. Ça me fait plaisir.\n\n" +
        "Dalanda : Je n'allais quand même pas laisser passer ton anniversaire sans rien faire.\n\n" +
        "Je dresse la table pendant qu'elle regarde autour d'elle.\n\n" +
        "Dalanda : {amour} est là ?\n\n" +
        "Moi : Non. <Parti/Partie> au travail.\n\n" +
        "Dalanda : Ah.\n\n" +
        "On s'installe. Elle mange trois bouchées, puis elle me regarde avec ce petit sourire qu'elle a quand elle a décidé d'attaquer.\n\n" +
        "Dalanda : Je me demande bien ce que ton <mari/épouse> avare a prévu pour demain.\n\n" +
        "Moi : Dalanda.\n\n" +
        "Dalanda : Quoi ? C'est la vérité. <Il est riche, il est/Elle est riche, elle est> avare.\n\n" +
        "Moi : Tu dis ça à cause de l'histoire de la nounou. Mais c'est moi qui n'en veux pas.\n\n" +
        "Dalanda : Tu dis ça aujourd'hui pour me donner tort. Je me souviens très bien de ce que tu m'as dit quand tu en avais deux. Tu m'as dit que tu prendrais quelqu'un pour t'aider parce que tu n'y arrivais plus. Et maintenant tu en as trois.\n\n" +
        "Elle regarde les enfants.\n\n" +
        "Dalanda : La grande ne parle pas encore correctement. Le deuxième est un bébé. Et la troisième, n'en parlons même pas.\n\n" +
        "Moi : J'ai changé d'avis. Je veux m'occuper de mes enfants moi-même. Et puis, je n'ai rien d'autre à faire.\n\n" +
        "Dalanda : Rien d'autre à faire. Tu t'entends ?\n\n" +
        "Elle pose sa fourchette.\n\n" +
        "Dalanda : Quelqu'un pour t'aider, ça te permettrait aussi de reprendre là où tu t'es [arrêté/arrêtée].\n\n" +
        "Moi : Avec trois enfants ? Non. J'ai tout ce qu'il me faut ici. Je me suis [marié/mariée] jeune, d'accord, mais je l'ai fait avec la personne que j'aime. Je suis [heureux/heureuse].\n\n" +
        "Dalanda me regarde une seconde de trop.\n\n" +
        "Dalanda : En tout cas, tu n'en as pas l'air.\n\n" +
        "Le mot tombe au milieu de la table et personne ne le ramasse. Les enfants mâchent. Le ventilateur tourne.\n\n" +
        "Et moi, je sens quelque chose monter — je ne sais même pas si c'est de la colère ou de la fatigue.",
      question: "Qu'est-ce que je réponds ?",
      choix: [
        {
          libelle: "Je lui dis qu'elle n'a pas à parler de mon couple.",
          pose: { posture: "face" },
          suivant: "la-dispute",
        },
        {
          libelle: "Je laisse passer. Je parle d'autre chose.",
          pose: { posture: "silence" },
          suivant: "la-dispute",
        },
      ],
    },
    {
      id: "la-dispute",
      titre: "Ce qu'elle vient de dire",
      chapitre: 1,
      episode: 3,
      texte: {
        selon: "posture",
        cas: {
          face:
            "Moi : Répète ce que tu viens de dire.\n\n" +
            "Dalanda : {prenom}...\n\n" +
            "Moi : Non. On a grandi ensemble, on est cousines, on est plus que ça. Mais ça ne te donne pas le droit de parler de mon couple comme ça.\n\n" +
            "Dalanda : Je n'ai rien dit de mal.\n\n" +
            "Moi : Tu as dit que je n'avais pas l'air [heureux/heureuse]. Ça veut dire quoi, exactement ? Tu ne l'aimes pas à cause de cette vieille histoire, c'est ça ?\n\n" +
            "Dalanda ne baisse pas les yeux. C'est ce qui m'énerve le plus chez elle : elle ne baisse jamais les yeux.\n\n" +
            "Dalanda : Tu as raison, je ne l'aime pas. Mais je <le/la> respecte. Ce qui s'est passé il y a quelques mois, tu m'as dit toi-même que c'était une fausse information, et que <c'était sa collègue/c'était son collègue>. J'ai accepté ta parole. C'est pour ça que je n'en ai plus jamais reparlé jusqu'à aujourd'hui.\n\n" +
            "Elle marque une pause.\n\n" +
            "Dalanda : Alors pourquoi c'est toi qui remets ça sur la table maintenant ? Je n'en parlais même pas.\n\n" +
            "Je m'arrête net. Elle a raison. Elle n'en parlait pas.\n\n" +
            "Je pose mes deux mains sur mon visage et je reste comme ça quelques secondes.\n\n" +
            "Dalanda : Qu'est-ce qui ne va pas ? Vous vous êtes disputés ?\n\n" +
            "Moi : Non. Pas du tout.\n\n" +
            "Je relève la tête.\n\n" +
            "Moi : C'est les enfants. Ils courent partout, ils mettent tout par terre, je passe mes journées à parler, à surveiller, à ramasser. Je ne dors plus correctement. Je suis devenue nerveuse. Et je viens de m'en prendre à toi alors que tu n'as rien fait.\n\n" +
            "Moi : Pardon, ma chérie.\n\n" +
            "Dalanda : Ce n'est rien. Je comprends.\n\n" +
            "Elle réfléchit quelques secondes.\n\n" +
            "Dalanda : J'ai une idée. Tu vas dormir autant que tu veux. Moi, je m'occupe d'eux.\n\n" +
            "Moi : Tu ferais ça ?\n\n" +
            "Dalanda : Tu es ma sœur. Donc ce sont aussi mes enfants. Allez, file.",
          silence:
            "Je ne réponds pas tout de suite.\n\n" +
            "Je prends le plat au milieu de la table et je le rapproche d'elle, alors qu'elle n'a rien demandé.\n\n" +
            "Moi : Tu reprends un peu de riz ?\n\n" +
            "Dalanda : {prenom}.\n\n" +
            "Moi : Il en reste beaucoup. Ça va se perdre.\n\n" +
            "Elle me regarde. Elle sait exactement ce que je suis en train de faire, et je sais qu'elle le sait, et on continue quand même.\n\n" +
            "Dalanda : D'accord. Un peu.\n\n" +
            "Je la sers. Elle mange. Les enfants font tomber une cuillère et on se lève toutes les deux en même temps, ce qui nous donne quelque chose à faire.\n\n" +
            "Quand on se rassoit, elle a changé de sujet elle-même.\n\n" +
            "Dalanda : La grande ressemble de plus en plus à ta mère. Tu as vu ça ?\n\n" +
            "Moi : Tout le monde me le dit.\n\n" +
            "Dalanda : Parce que c'est vrai.\n\n" +
            "On parle de sa mère à elle, du marché de Cocody qui a encore augmenté, d'une histoire de mariage dans la famille. Une heure passe. Le mot qu'elle a lâché tout à l'heure reste posé quelque part entre nous, et aucune de nous deux n'y touche.\n\n" +
            "Je commence à débarrasser. Elle m'arrête.\n\n" +
            "Dalanda : Laisse.\n\n" +
            "Moi : Mais...\n\n" +
            "Dalanda : Pas de mais. Je débarrasse, je m'occupe des enfants, et toi tu vas dormir. Tu as une tête à faire peur.\n\n" +
            "Moi : Je vais bien.\n\n" +
            "Dalanda : Je n'ai pas dit le contraire. J'ai dit que tu allais dormir.\n\n" +
            "Elle me pousse vers l'escalier avec le dos de la main, comme on chasse une poule.\n\n" +
            "Dalanda : File.",
        },
      },
      suivant: "la-carte",
    },
    {
      id: "la-carte",
      titre: "Ce qui tombe de la poche",
      chapitre: 1,
      episode: 4,
      texte:
        "Je m'allonge sur le lit et je regarde le plafond. Demain, c'est mon anniversaire. Je me demande ce que {amour} a prévu. Un cadeau ? Une sortie ? Une surprise ?\n\n" +
        "Je souris toute seule à cette idée. Et je m'endors.\n\n" +
        "Quand je rouvre les yeux, j'attrape mon téléphone sur la table de chevet.\n\n" +
        "Dix-huit heures.\n\n" +
        "Moi : Quoi ?\n\n" +
        "Je me redresse d'un coup. Je me suis [couché/couchée] à dix heures. J'ai dormi huit heures d'affilée, en plein jour, pour la première fois depuis trois ans.\n\n" +
        "Je descends en courant. Les trois enfants dorment sur le canapé. Dalanda est devant la télévision, les pieds repliés sous elle.\n\n" +
        "Dalanda : Déjà [réveillé/réveillée] ?\n\n" +
        "Moi : Tu ne m'as même pas réveillée !\n\n" +
        "Dalanda : Pourquoi je t'aurais réveillée ? Tu as dormi huit heures. C'est ce que font les gens normaux, tu sais.\n\n" +
        "Elle regarde les enfants.\n\n" +
        "Dalanda : On a joué, on a ri, ils se sont écroulés. Et tu n'as pas besoin de les laver, c'est déjà fait.\n\n" +
        "Moi : Sérieusement ?\n\n" +
        "Dalanda : Sérieusement.\n\n" +
        "Je souffle si fort qu'elle rit.\n\n" +
        "Moi : Tu ne sais même pas ce que ça me soulage.\n\n" +
        "Dalanda : Si. C'est exactement pour ça que je suis venue.\n\n" +
        "Elle rentre chez elle vers dix-neuf heures. Je referme la porte derrière elle, je monte me brosser les dents, je récupère mon téléphone.\n\n" +
        "Aucun appel. Aucun message.\n\n" +
        "Je regarde l'écran un moment. Puis je souris.\n\n" +
        "C'est peut-être exprès. Demain, c'est mon anniversaire. <Il prépare/Elle prépare> peut-être quelque chose et <il veut/elle veut> tenir jusqu'au bout.\n\n" +
        "Moi : On verra bien.\n\n" +
        "Je pose le téléphone sur la table de la cuisine et je vais chercher quelque chose à manger.\n\n" +
        "Le reste de la soirée, je le passe par terre au salon avec les enfants. On joue, ils courent, la grande me grimpe dessus. Je ne me souviens pas d'avoir autant ri depuis longtemps. Huit heures de sommeil, apparemment, ça change une personne.\n\n" +
        "Vingt-trois heures. Toujours personne. Je prends mon téléphone pour appeler.\n\n" +
        "La porte s'ouvre.\n\n" +
        "Moi : Bonsoir, <chéri/chérie>.\n\n" +
        "{amour} : Bonsoir.\n\n" +
        "Moi : Ta journée ?\n\n" +
        "{amour} : Bien. Et toi ?\n\n" +
        "Moi : Super.\n\n" +
        "Les deux grands se précipitent en criant. <Il les prend/Elle les prend> dans ses bras, <il les écoute/elle les écoute> raconter leur journée à leur manière, c'est-à-dire sans une seule phrase complète.\n\n" +
        "J'en profite pour réchauffer le repas et le servir. Le bébé pleure ; je monte, je la nourris, je redescends.\n\n" +
        "Quand j'entre dans la chambre, {amour} est déjà [allongé/allongée], les yeux presque fermés.\n\n" +
        "Moi : Tu dors déjà ?\n\n" +
        "{amour} : Je suis [crevé/crevée]. La journée a été dure.\n\n" +
        "Moi : Tu ne manges pas ? J'ai réchauffé.\n\n" +
        "{amour} : Pas faim. Et il est tard.\n\n" +
        "Moi : Tu veux un massage ?\n\n" +
        "Je souris en le disant. {amour} ne rouvre même pas les yeux.\n\n" +
        "{amour} : Non. J'ai juste besoin de dormir.\n\n" +
        "Moi : D'accord. Bonne nuit. Je t'aime.\n\n" +
        "{amour} : Bonne nuit. Je t'aime aussi.\n\n" +
        "Je couche les enfants, je redescends ranger l'assiette intacte dans le frigo, je remonte avec la petite. Elle s'endort dans mes bras. Je la pose dans le berceau.\n\n" +
        "Et en me retournant, je vois les vêtements par terre, au pied du lit.\n\n" +
        "Moi : Eh bien... on peut dire que quelqu'un est vraiment fatigué.\n\n" +
        "Je me penche pour les ramasser. Autant les ranger correctement.\n\n" +
        "Quand je soulève le pantalon, quelque chose glisse d'une poche et tombe sur le carrelage.\n\n" +
        "Une petite carte. Je la ramasse. Je la retourne entre mes doigts.\n\n" +
        "Sofitel Abidjan Hôtel Ivoire.\n\n" +
        "Je ne bouge plus. Je la relis. Je n'arrive pas à comprendre ce qu'elle faisait dans cette poche.",
      suivant: "le-jour",
    },
    {
      id: "le-jour",
      titre: "Un jour pas comme les autres",
      chapitre: 2,
      episode: 5,
      texte:
        "La nuit a été courte. La petite m'a réveillé[/e] trois fois. Mais la routine ne demande pas comment on a dormi : petit déjeuner, bains, enfants habillés, maison rangée, table mise.\n\n" +
        "{amour} descend au moment où je finis.\n\n" +
        "{amour} : Bonjour, <chéri/chérie>.\n\n" +
        "Moi : Bonjour, mon amour.\n\n" +
        "On s'installe. Je laisse passer quelques bouchées.\n\n" +
        "Moi : Tu as prévu quelque chose aujourd'hui ?\n\n" +
        "{amour} : Comme quoi ?\n\n" +
        "Moi : Je ne sais pas. Je demande.\n\n" +
        "{amour} : Comme d'habitude. Je vais au travail et je rentre le soir retrouver ma famille.\n\n" +
        "Moi : Ah. D'accord.\n\n" +
        "Je repose ma fourchette. Je réfléchis deux secondes.\n\n" +
        "Moi : On est quel jour aujourd'hui ?\n\n" +
        "{amour} : Vendredi.\n\n" +
        "Son téléphone vibre. <Il regarde/Elle regarde> l'écran. Et <il sourit/elle sourit>.\n\n" +
        "{amour} : Enfin... ce sera peut-être un jour pas comme les autres.\n\n" +
        "Mon cœur fait un petit bond. Je vais poser une autre question, mais le téléphone sonne pour de bon. <Il se lève/Elle se lève>, <il s'éloigne/elle s'éloigne> de deux mètres, <il parle/elle parle> à voix basse. Puis <il revient/elle revient>.\n\n" +
        "{amour} : Bon, j'y vais. Bonne journée.\n\n" +
        "Moi : Tu n'as pas fini ton assiette.\n\n" +
        "{amour} : Je suis [rassasié/rassasiée].\n\n" +
        "Moi : D'accord. Bonne journée. Je t'aime.\n\n" +
        "{amour} : Je t'aime aussi.\n\n" +
        "<Il embrasse/Elle embrasse> les enfants et <il sort/elle sort>.\n\n" +
        "Je me retourne vers mes trois enfants avec un sourire que je ne contrôle plus.\n\n" +
        "Moi : Vous avez entendu ce que <papa a/maman a> dit ?\n\n" +
        "Ils me regardent sans comprendre. La grande a du pain plein la bouche.\n\n" +
        "Moi : <Il a dit/Elle a dit> qu'aujourd'hui, ce serait peut-être un jour pas comme les autres.\n\n" +
        "Je me redresse.\n\n" +
        "Moi : Vous avez compris ? Cette année, <il n'a pas/elle n'a pas> oublié.\n\n" +
        "Je me mets à danser au milieu du salon, toute seule, devant trois enfants qui me regardent comme si j'avais perdu la tête. La grande finit par taper dans ses mains.\n\n" +
        "J'appelle Dalanda. Elle décroche à la deuxième sonnerie.\n\n" +
        "Moi : Dalanda. Je crois qu'on me prépare une surprise aujourd'hui.\n\n" +
        "Dalanda : Sérieux ?\n\n" +
        "Moi : Sérieux.\n\n" +
        "Dalanda : Et c'est quoi ?\n\n" +
        "Moi : Aucune idée. J'ai juste compris qu'il se passait quelque chose.\n\n" +
        "Dalanda : Ça te ferait du bien de sortir un peu. Tu es au travail, là ?\n\n" +
        "Moi : Non, c'est toi qui es au travail. Justement. Tu peux garder les enfants si on m'appelle ?\n\n" +
        "Dalanda : Bien sûr. Mais je ne rentre qu'à dix-huit heures.\n\n" +
        "Moi : Ce n'est pas grave. Si c'est plus tôt, j'appellerai ma mère.\n\n" +
        "Dalanda : Fais comme ça. Et tu me tiens au courant.\n\n" +
        "Moi : Promis.\n\n" +
        "Dalanda : Et surtout, fais-toi beau. Tu as quelque chose à te mettre, au moins ?\n\n" +
        "Moi : Je trouverai dans l'armoire.\n\n" +
        "Dalanda : Mmh. Bon. Et demain, on sort avec les enfants pour fêter ça.\n\n" +
        "Moi : Tu en as déjà assez fait.\n\n" +
        "Dalanda : Je n'ai encore rien fait du tout. Attends demain.\n\n" +
        "Un autre appel entre. C'est ma mère.\n\n" +
        "Moi : Je te laisse, maman m'appelle.\n\n" +
        "Dalanda : Salue-la pour moi.\n\n" +
        "Je bascule.\n\n" +
        "Maman : Bonjour, mon enfant. Comment tu vas ?\n\n" +
        "Moi : Je vais bien, maman. Et toi ?\n\n" +
        "Maman : Ça va. Et les petits ?\n\n" +
        "Moi : Ils vont bien.\n\n" +
        "Maman : Quand est-ce que tu viens nous voir ? Tu nous manques ici.\n\n" +
        "Moi : Bientôt, maman. Très bientôt.\n\n" +
        "On parle encore dix minutes. De son commerce, de mes frères, de la petite qui a encore grandi.\n\n" +
        "Et je ne lui demande pas de venir garder les enfants ce soir.\n\n" +
        "Je ne sais pas pourquoi. Les mots sont là, prêts, et ils ne sortent pas. Quelque chose me retient et je ne veux pas savoir quoi.\n\n" +
        "Je raccroche. Je retourne à mes enfants.\n\n" +
        "Et j'attends.\n\n" +
        "La journée passe. Aucun appel. J'essaie trois fois, quatre fois. Ça sonne dans le vide.\n\n" +
        "À vingt heures, je mets la belle tenue quand même. À vingt-deux heures, je l'enlève.\n\n" +
        "Je finis par m'endormir sur le canapé du salon, mes trois enfants autour de moi.",
      suivant: "l-appel",
    },
    {
      id: "l-appel",
      titre: "Minuit",
      chapitre: 2,
      episode: 6,
      texte: {
        selon: "posture",
        cas: {
          face:
            "C'est la porte qui me réveille. J'ouvre les yeux. Minuit passé.\n\n" +
            "{amour} : Bonsoir.\n\n" +
            "Moi : Bonsoir. Tu étais où ?\n\n" +
            "{amour} : Au travail.\n\n" +
            "Je me redresse sur le canapé. Les enfants dorment contre moi et je baisse la voix, mais je ne lâche pas.\n\n" +
            "Moi : Au travail. Il est minuit. Tu finis à dix-neuf heures.\n\n" +
            "{amour} : Je t'ai déjà expliqué. Quand je rentre tard, c'est que je fais des heures supplémentaires.\n\n" +
            "Moi : Alors explique-moi encore, parce que je n'ai pas compris. Cinq heures d'heures supplémentaires un vendredi, sans un seul appel, sans un seul message, alors que tu as regardé ton téléphone toute la matinée en souriant.\n\n" +
            "<Il souffle/Elle souffle>. Fort. Pour que je l'entende.\n\n" +
            "{amour} : Depuis ce matin tu ne fais que poser des questions. Je suis [fatigué/fatiguée]. Je veux dormir.\n\n" +
            "Moi : Ce matin je n'ai posé qu'une question. Tu as répondu que ce serait un jour pas comme les autres.\n\n" +
            "{amour} : Et alors ?\n\n" +
            "Moi : Et alors rien. J'ai attendu.\n\n" +
            "Il y a un silence. Le genre de silence où l'autre cherche quoi dire et ne trouve rien, et décide que ne rien trouver, c'est encore une réponse.\n\n" +
            "{amour} : Bonne nuit.\n\n" +
            "Et <il monte/elle monte>.\n\n" +
            "Je reste assise sur le canapé, la bouche encore ouverte sur une phrase que je n'ai pas dite.\n\n" +
            "La petite se met à pleurer. Je la prends.\n\n" +
            "Moi : Chut. Je suis là, ma chérie.\n\n" +
            "Je couche les deux grands l'un après l'autre. Je monte avec le bébé. Dans la chambre, {amour} dort déjà, ou fait semblant, ce qui revient au même.\n\n" +
            "Je m'allonge à côté. Je fixe le plafond.\n\n" +
            "Je repense à la carte du Sofitel dans la poche du pantalon. Je repense à ce que Dalanda m'a dit hier midi. Je repense à ce qu'elle croyait avoir vu, il y a quelques mois, et que j'ai défendu bec et ongles.\n\n" +
            "Et pour la première fois, je n'arrive pas à me convaincre toute seule.",
          silence:
            "C'est la porte qui me réveille. J'ouvre les yeux. Minuit passé.\n\n" +
            "{amour} : Bonsoir.\n\n" +
            "Moi : Bonsoir.\n\n" +
            "Je ne demande pas où. Je ne demande pas pourquoi. J'ai répété la question toute la soirée dans ma tête et, maintenant qu'il y a quelqu'un en face, elle ne sort pas.\n\n" +
            "Moi : Il reste à manger. Je réchauffe ?\n\n" +
            "{amour} : Non.\n\n" +
            "Moi : Ça prend deux minutes.\n\n" +
            "{amour} : J'ai dit non.\n\n" +
            "Je hoche la tête. Je me lève pour rien, je repousse une chaise qui était déjà en place.\n\n" +
            "Et c'est là que ça part tout seul.\n\n" +
            "{amour} : Et qu'est-ce qu'il y a encore ?\n\n" +
            "Moi : Rien.\n\n" +
            "{amour} : Tu fais une tête depuis que je suis [rentré/rentrée].\n\n" +
            "Moi : Je n'ai rien dit.\n\n" +
            "{amour} : C'est pire.\n\n" +
            "<Il me regarde/Elle me regarde> deux secondes.\n\n" +
            "{amour} : Je suis [fatigué/fatiguée]. La journée a été longue. Épargne-moi ça.\n\n" +
            "Et <il monte/elle monte>.\n\n" +
            "Je reste debout au milieu du salon, à me faire reprocher une phrase que je n'ai pas prononcée.\n\n" +
            "La petite se met à pleurer. Je la prends.\n\n" +
            "Moi : Chut. Je suis là, ma chérie.\n\n" +
            "Je couche les deux grands l'un après l'autre. Je monte avec le bébé. Dans la chambre, {amour} dort déjà, ou fait semblant, ce qui revient au même.\n\n" +
            "Je m'allonge à côté. Je fixe le plafond.\n\n" +
            "Je repense à la carte du Sofitel dans la poche du pantalon. Je repense à ce que Dalanda m'a dit hier midi, et que je n'ai pas relevé. Je repense à ce qu'elle croyait avoir vu, il y a quelques mois, et que j'ai défendu bec et ongles.\n\n" +
            "Et pour la première fois, je n'arrive pas à me convaincre toute seule.",
        },
      },
      suivant: "trois-femmes",
    },
    {
      id: "trois-femmes",
      titre: "Trois conversations",
      chapitre: 2,
      episode: 7,
      texte: {
        selon: "genre",
        cas: {
          f:
            "Le téléphone de {amour} vibre sur la table de chevet.\n\n" +
            "Je tourne la tête. Quelques minutes passent. Il vibre encore. {amour} dort.\n\n" +
            "Je me lève, je vais jusqu'à la salle de bain pour m'occuper les mains. Je reviens.\n\n" +
            "Et là ce n'est plus une vibration. C'est un appel.\n\n" +
            "Une fois.\n\n" +
            "Deux fois.\n\n" +
            "Trois fois. Je regarde mon mari. Il ne bouge pas. C'est peut-être une urgence.\n\n" +
            "Je prends le téléphone et je décroche. Je n'ai pas le temps de dire un mot.\n\n" +
            "La voix : Mon amour... j'ai besoin de toi, s'il te plaît. Reviens. Je ne me sens pas bien. Je suis toujours à l'hôtel.\n\n" +
            "Je ne bouge plus.\n\n" +
            "Une voix de femme. Jeune. Qui pleurniche un peu.\n\n" +
            "Je regarde le numéro affiché. Je remets le téléphone contre mon oreille.\n\n" +
            "La voix : Pourquoi tu ne parles pas ? Ta femme est à côté de toi ? Si tu ne peux pas parler, réponds au moins à mes messages.\n\n" +
            "Ma main tremble. Je raccroche.\n\n" +
            "Je reste assise au bord du lit, le téléphone dans la main, pendant un temps que je ne saurais pas mesurer. Les larmes coulent toutes seules, sans un bruit.\n\n" +
            "Je tourne la tête vers lui. Il dort paisiblement. Vraiment paisiblement.\n\n" +
            "Le téléphone vibre encore. Un message.\n\n" +
            "Une partie de moi dit : repose ça. C'est son téléphone. C'est sa vie privée.\n\n" +
            "L'autre partie a déjà ouvert.\n\n" +
            "Elle : Bébé, s'il te plaît, j'ai besoin de toi. J'ai mal au ventre...\n\n" +
            "Elle : Réponds-moi, mon amour.\n\n" +
            "Je fais défiler. Je remonte.\n\n" +
            "Ce n'est pas trois semaines. Ce n'est pas trois mois.\n\n" +
            "Deux ans.\n\n" +
            "Deux ans de messages. Deux ans de bonjour, de bonne nuit, de rendez-vous, de photos. Deux ans pendant lesquels j'ai fait trois enfants à un homme qui écrivait tous les soirs à quelqu'un d'autre.\n\n" +
            "Je remonte encore. Et je tombe sur ce qu'il dit de moi.\n\n" +
            "Qu'il ne m'aime plus.\n\n" +
            "Qu'il reste pour les enfants.\n\n" +
            "Et puis les mots sur mon corps. Que je me suis laissée aller. Que je ne ressemble plus à rien. Qu'avec ce ventre, je suis devenue une grosse vache.\n\n" +
            "Je mets la main devant ma bouche pour ne pas faire de bruit.\n\n" +
            "Une grosse vache. Ce ventre, c'est trois enfants. Le dernier a deux mois.\n\n" +
            "Je sors de la conversation. Et c'est là qu'un autre nom m'arrête.\n\n" +
            "J'ouvre. Une autre femme. Et celle-là, à la façon dont elle écrit, ne sait même pas qu'il est marié. Ils se voient depuis plusieurs mois.\n\n" +
            "Deux femmes.\n\n" +
            "Je devrais m'arrêter. Je devrais poser ce téléphone. Je le sais pendant que mon pouce descend encore.\n\n" +
            "Un troisième nom. J'ouvre avec les mains qui tremblent. Celle-là non plus ne sait rien. Celle-là non plus n'est pas d'hier.\n\n" +
            "Et dans les trois conversations, la même chose revient : de l'argent. Il envoie. Régulièrement. Des sommes qui me coupent le souffle.\n\n" +
            "Moi, je ne demande jamais rien. Je n'ai pas un franc à moi.\n\n" +
            "Trois femmes.\n\n" +
            "Moi : Non... ce n'est pas possible.\n\n" +
            "Je repose le téléphone. Je sors de la chambre. Je m'assois par terre, dans le couloir, le dos contre le mur, et j'éclate en sanglots dans mes deux mains pour que personne n'entende.\n\n" +
            "Toute la journée, j'ai cru qu'on me préparait une surprise.\n\n" +
            "Ce sont les pleurs de ma fille qui me font relever la tête.",
          h:
            "Le téléphone de {amour} vibre sur la table de chevet.\n\n" +
            "Je tourne la tête. Quelques minutes passent. Il vibre encore. {amour} dort.\n\n" +
            "Je me lève, je vais jusqu'à la salle de bain pour m'occuper les mains. Je reviens.\n\n" +
            "Et là ce n'est plus une vibration. C'est un appel.\n\n" +
            "Une fois.\n\n" +
            "Deux fois.\n\n" +
            "Trois fois. Je regarde ma femme. Elle ne bouge pas. C'est peut-être une urgence.\n\n" +
            "Je prends le téléphone et je décroche. Je n'ai pas le temps de dire un mot.\n\n" +
            "La voix : Mon amour... reviens, s'il te plaît. Je ne me sens pas bien. Je suis toujours à l'hôtel.\n\n" +
            "Je ne bouge plus.\n\n" +
            "Une voix d'homme. Basse. Qui traîne un peu sur les syllabes.\n\n" +
            "Je regarde le numéro affiché. Je remets le téléphone contre mon oreille.\n\n" +
            "La voix : Pourquoi tu ne parles pas ? Ton mari est à côté de toi ? Si tu ne peux pas parler, réponds au moins à mes messages.\n\n" +
            "Ma main tremble. Je raccroche.\n\n" +
            "Je reste assis au bord du lit, le téléphone dans la main, pendant un temps que je ne saurais pas mesurer. Les larmes coulent toutes seules, sans un bruit.\n\n" +
            "Je tourne la tête vers elle. Elle dort paisiblement. Vraiment paisiblement.\n\n" +
            "Le téléphone vibre encore. Un message.\n\n" +
            "Une partie de moi dit : repose ça. C'est son téléphone. C'est sa vie privée.\n\n" +
            "L'autre partie a déjà ouvert.\n\n" +
            "Lui : Bébé, tu me manques. Je t'attends.\n\n" +
            "Lui : Réponds-moi, mon amour.\n\n" +
            "Je fais défiler. Je remonte.\n\n" +
            "Ce n'est pas trois semaines. Ce n'est pas trois mois.\n\n" +
            "Deux ans.\n\n" +
            "Deux ans de messages. Deux ans de bonjour, de bonne nuit, de rendez-vous, de photos. Deux ans pendant lesquels j'ai élevé trois enfants pour une femme qui écrivait tous les soirs à quelqu'un d'autre.\n\n" +
            "Je remonte encore. Et je tombe sur ce qu'elle dit de moi.\n\n" +
            "Qu'elle ne m'aime plus.\n\n" +
            "Qu'elle reste pour les enfants.\n\n" +
            "Et puis les mots sur ce que je suis devenu. Que je ne rapporte rien. Que je passe mes journées en pagne à la maison. Qu'elle nourrit un homme de plus, sauf que celui-là, il faut en plus le supporter au réveil.\n\n" +
            "Je mets la main devant ma bouche pour ne pas faire de bruit.\n\n" +
            "Un homme qu'elle nourrit. J'ai arrêté de travailler parce qu'on avait calculé ensemble. Le dernier bébé a deux mois.\n\n" +
            "Je sors de la conversation. Et c'est là qu'un autre nom m'arrête.\n\n" +
            "J'ouvre. Un autre homme. Et celui-là, à la façon dont il écrit, ne sait même pas qu'elle est mariée. Ils se voient depuis plusieurs mois.\n\n" +
            "Deux hommes.\n\n" +
            "Je devrais m'arrêter. Je devrais poser ce téléphone. Je le sais pendant que mon pouce descend encore.\n\n" +
            "Un troisième nom. J'ouvre avec les mains qui tremblent. Celui-là non plus ne sait rien. Celui-là non plus n'est pas d'hier.\n\n" +
            "Et dans les trois conversations, la même chose revient : de l'argent. Elle envoie. Régulièrement. Des sommes qui me coupent le souffle.\n\n" +
            "Moi, il faut que je demande. Pour le marché, pour les couches, pour le taxi chez le pédiatre. Et il faut que je justifie.\n\n" +
            "Trois hommes.\n\n" +
            "Moi : Non... ce n'est pas possible.\n\n" +
            "Je repose le téléphone. Je sors de la chambre. Je m'assois par terre, dans le couloir, le dos contre le mur, et j'éclate en sanglots dans mes deux mains pour que personne n'entende.\n\n" +
            "Toute la journée, j'ai cru qu'on me préparait une surprise.\n\n" +
            "Ce sont les pleurs de ma fille qui me font relever la tête.",
        },
      },
      suivant: "le-lendemain",
    },
    {
      id: "le-lendemain",
      titre: "Tu as touché à mon téléphone",
      chapitre: 3,
      episode: 8,
      texte: {
        selon: "posture",
        cas: {
          face:
            "La nuit a été longue. Je me suis [endormi/endormie] vers le matin, une heure, peut-être deux.\n\n" +
            "Quand j'ouvre les yeux, la place à côté est vide. J'entends l'eau dans la salle de bain.\n\n" +
            "Je prends la petite, je lui donne son biberon, et j'attends.\n\n" +
            "{amour} sort, s'habille, sans un regard. Puis <il s'arrête/elle s'arrête>.\n\n" +
            "{amour} : Tu as touché à mon téléphone ?\n\n" +
            "Moi : Oui.\n\n" +
            "<Il se retourne/Elle se retourne>. <Il ne s'attendait/Elle ne s'attendait> pas à ça.\n\n" +
            "Moi : J'ai décroché parce que ça sonnait trois fois de suite à une heure du matin et que j'ai cru que c'était grave. C'était grave, d'ailleurs. Juste pas pour les raisons que je croyais.\n\n" +
            "{amour} : {prenom}...\n\n" +
            "Moi : Hier, c'était mon anniversaire.\n\n" +
            "Ma voix tient. Je ne sais pas comment, mais elle tient.\n\n" +
            "Moi : Comme l'année dernière. Comme celle d'avant. Trois ans que tu oublies et que tu promets une surprise incroyable pour rattraper. Trois ans que j'attends cette surprise.\n\n" +
            "Je baisse les yeux vers ma fille.\n\n" +
            "Moi : Je viens de comprendre qu'elle n'arrivera jamais. Parce que tu n'as pas fini de collectionner dehors.\n\n" +
            "<Il s'approche/Elle s'approche>. <Il me pointe/Elle me pointe> du doigt.\n\n" +
            "{amour} : Ne me parle pas comme ça pour un anniversaire insignifiant.\n\n" +
            "Moi : Insignifiant.\n\n" +
            "Moi : [Trois hommes/Trois femmes], {amour}. Pas [un/une]. Trois. Et [l'un des trois m'a appelé/l'une des trois m'a appelée] cette nuit pour te réclamer à l'hôtel.\n\n" +
            "Là, quelque chose bascule dans son visage. Ce n'est pas de la honte.\n\n" +
            "C'est de la colère.",
          silence:
            "La nuit a été longue. Je me suis [endormi/endormie] vers le matin, une heure, peut-être deux.\n\n" +
            "Quand j'ouvre les yeux, la place à côté est vide. J'entends l'eau dans la salle de bain.\n\n" +
            "Je prends la petite, je lui donne son biberon, et je regarde le mur.\n\n" +
            "J'ai décidé de ne rien dire. Pas ce matin. Pas avec les enfants qui vont descendre. Je vais faire comme d'habitude, et je verrai plus tard.\n\n" +
            "{amour} sort, s'habille, sans un regard. Puis <il s'arrête/elle s'arrête>.\n\n" +
            "{amour} : Tu as touché à mon téléphone ?\n\n" +
            "Je ne réponds pas.\n\n" +
            "{amour} : Je te pose une question.\n\n" +
            "Moi : Pourquoi tu me demandes ça ?\n\n" +
            "<Il ne répond pas/Elle ne répond pas>. <Il continue/Elle continue> de boutonner <sa chemise/son chemisier>, tranquillement, comme si la conversation était déjà finie.\n\n" +
            "Et c'est ce calme qui casse quelque chose en moi.\n\n" +
            "Moi : Hier, c'était mon anniversaire.\n\n" +
            "Ma voix part tout de suite. Elle ne tient pas deux mots.\n\n" +
            "Moi : Comme l'année dernière. Comme celle d'avant. Trois ans que tu oublies et que tu promets une surprise incroyable pour rattraper. Trois ans que j'attends.\n\n" +
            "Je baisse les yeux vers ma fille.\n\n" +
            "Moi : Et cette nuit, j'ai compris pourquoi elle n'arrive jamais.\n\n" +
            "<Il s'approche/Elle s'approche>. <Il me pointe/Elle me pointe> du doigt.\n\n" +
            "{amour} : Ne me parle pas comme ça pour un anniversaire insignifiant.\n\n" +
            "Moi : Insignifiant.\n\n" +
            "Moi : Oui, j'ai touché à ton téléphone. Je ne sais même pas si c'est Dieu ou le hasard. Mais j'ai tout vu.\n\n" +
            "Moi : [Trois hommes/Trois femmes], {amour}. Pas [un/une]. Trois.\n\n" +
            "Là, quelque chose bascule dans son visage. Ce n'est pas de la honte.\n\n" +
            "C'est de la colère.",
        },
      },
      suivant: "ce-qui-est-ecrit",
    },
    {
      id: "ce-qui-est-ecrit",
      titre: "Ce qui est écrit",
      chapitre: 3,
      episode: 9,
      texte: {
        selon: "genre",
        cas: {
          f:
            "{amour} : À partir de maintenant, tu ne touches plus jamais à mon téléphone.\n\n" +
            "Moi : Pourquoi ? Pour que je ne découvre pas les suivantes ?\n\n" +
            "{amour} : J'ai dit : tu ne touches plus à mon téléphone.\n\n" +
            "Moi : Mais quel genre d'homme tu es, {amour} ? Je ne te reconnais plus.\n\n" +
            "{amour} : Je suis un homme. Tu crois vraiment qu'un homme se contente d'une seule femme ?\n\n" +
            "Je reste sans voix. Ce n'est pas une excuse qu'il cherche. C'est une évidence qu'il énonce.\n\n" +
            "Moi : Après tout ce que je viens de découvrir, c'est ça que tu trouves à me dire ?\n\n" +
            "{amour} : Arrête de jouer l'innocente. Si je vais voir ailleurs, c'est qu'il y a une raison.\n\n" +
            "Moi : Une raison. C'est moi qui t'ai demandé d'aller voir ailleurs ?\n\n" +
            "{amour} : Tu ne fais aucun effort.\n\n" +
            "Moi : Aucun effort ? Je passe mes journées dans cette maison et sur tes enfants.\n\n" +
            "{amour} : Et alors ? Tu crois que ça suffit ?\n\n" +
            "Moi : J'ai lu ce que tu écris sur moi.\n\n" +
            "{amour} : Et alors ?\n\n" +
            "Je le regarde. Il ne dit pas ça pour blesser. Il le dit parce que ça ne lui coûte rien.\n\n" +
            "Moi : Tu as parlé de mon corps. Tu m'as traitée de grosse vache devant une autre femme. Tu sais ce que c'est, comme humiliation ?\n\n" +
            "{amour} : Parce que c'est la vérité. Tu manges n'importe comment. Regarde-toi. Regarde ce ventre. Tu ne prends plus soin de toi. Tu es devenue vilaine, et ça ne me plaît pas.\n\n" +
            "Mes larmes redoublent, et ma voix monte avec.\n\n" +
            "Moi : Tu oses me dire ça après ce que mon corps a traversé ?\n\n" +
            "{amour} : Arrête de chercher des excuses.\n\n" +
            "Moi : Des excuses ?\n\n" +
            "Moi : J'ai mis trois enfants au monde, {amour} ! Trois ! Et j'en ai perdu un quatrième en chemin ! Le dernier a deux mois ! Deux ! Tu crois qu'un corps qui a porté trois vies redevient comme avant en deux mois ?\n\n" +
            "{amour} : D'autres femmes sont fraîches un mois après leur accouchement.\n\n" +
            "Moi : Tu me compares encore.\n\n" +
            "{amour} : Oui. Parce que certaines savent s'occuper d'elles. Pas toi.\n\n" +
            "Je secoue la tête. Je n'arrive plus à formuler.\n\n" +
            "{amour} : Et puis soyons honnêtes. Tu ne me satisfais plus.\n\n" +
            "Je me fige.\n\n" +
            "Moi : Alors c'est ça. Tu me trompes, tu m'humilies, et maintenant tout est de ma faute.\n\n" +
            "{amour} : Je ne te fais rien croire. Je te dis ce que je pense.\n\n" +
            "Moi : Non. Tu cherches à justifier ce que tu fais.\n\n" +
            "{amour} : Pense ce que tu veux.\n\n" +
            "Et il détourne le regard. Comme si cette conversation ne pesait rien.\n\n" +
            "Il attrape ses affaires et se dirige vers la porte.\n\n" +
            "Moi : Tu pars la retrouver, c'est ça ?\n\n" +
            "Il ne répond pas. Il sort. La porte claque.\n\n" +
            "Je reste debout au milieu de la chambre avec ma fille contre moi. Puis mes jambes lâchent et je m'assois par terre.\n\n" +
            "La petite se met à pleurer dans mes bras. Je baisse les yeux sur elle et je la regarde pleurer, sans pouvoir m'arrêter moi-même.\n\n" +
            "Moi : Ne pleure pas, mon bébé. Maman est là.\n\n" +
            "Des petits pas dans le couloir. Mon fils apparaît à la porte, les yeux pleins de larmes. Il court vers moi.\n\n" +
            "Je les serre tous les deux contre moi.\n\n" +
            "Moi : Maman est là. Ne pleurez pas. Maman est là.",
          h:
            "{amour} : À partir de maintenant, tu ne touches plus jamais à mon téléphone.\n\n" +
            "Moi : Pourquoi ? Pour que je ne découvre pas les suivants ?\n\n" +
            "{amour} : J'ai dit : tu ne touches plus à mon téléphone.\n\n" +
            "Moi : Mais tu es qui, en fait ? Je ne te reconnais plus.\n\n" +
            "{amour} : Je suis celle qui paie cette maison. Voilà qui je suis. Et à un moment, quand on paie tout, on prend aussi ce qu'on veut.\n\n" +
            "Je reste sans voix. Ce n'est pas une excuse qu'elle cherche. C'est une évidence qu'elle énonce.\n\n" +
            "Moi : Après tout ce que je viens de découvrir, c'est ça que tu trouves à me dire ?\n\n" +
            "{amour} : Arrête de jouer l'innocent. Si je vais voir ailleurs, c'est qu'il y a une raison.\n\n" +
            "Moi : Une raison. C'est moi qui t'ai demandé d'aller voir ailleurs ?\n\n" +
            "{amour} : Tu ne fais aucun effort.\n\n" +
            "Moi : Aucun effort ? Je passe mes journées dans cette maison et sur tes enfants.\n\n" +
            "{amour} : Et alors ? Tu crois que ça suffit ?\n\n" +
            "Moi : J'ai lu ce que tu écris sur moi.\n\n" +
            "{amour} : Et alors ?\n\n" +
            "Je la regarde. Elle ne dit pas ça pour blesser. Elle le dit parce que ça ne lui coûte rien.\n\n" +
            "Moi : Tu as écrit que tu nourrissais un homme de plus. À un homme que tu paies, en plus. Tu sais ce que c'est, comme humiliation ?\n\n" +
            "{amour} : Parce que c'est la vérité. Regarde-toi. Tu es là, en pagne, à onze heures du matin. Tu ne rapportes rien, tu ne construis rien, tu ne décides rien. Tu es devenu transparent, et ça ne me plaît pas.\n\n" +
            "Mes larmes redoublent, et ma voix monte avec.\n\n" +
            "Moi : Tu oses me dire ça ? C'est toi qui as fait le calcul ! C'est toi qui as dit que ça ne valait pas le coup que je travaille !\n\n" +
            "{amour} : Arrête de chercher des excuses.\n\n" +
            "Moi : Des excuses ?\n\n" +
            "Moi : J'ai élevé trois enfants, {amour} ! Trois ! Le dernier a deux mois ! J'ai lavé, nourri, veillé, seul, toutes les nuits, pendant que tu dormais à côté ! Tu crois que ça ne s'appelle pas travailler ?\n\n" +
            "{amour} : D'autres hommes tiennent une maison et une carrière.\n\n" +
            "Moi : Tu me compares encore.\n\n" +
            "{amour} : Oui. Parce que certains valent quelque chose. Pas toi.\n\n" +
            "Je secoue la tête. Je n'arrive plus à formuler.\n\n" +
            "{amour} : Et puis soyons honnêtes. Tu ne me fais plus rien.\n\n" +
            "Je me fige.\n\n" +
            "Moi : Alors c'est ça. Tu me trompes, tu m'humilies, et maintenant tout est de ma faute.\n\n" +
            "{amour} : Je ne te fais rien croire. Je te dis ce que je pense.\n\n" +
            "Moi : Non. Tu cherches à justifier ce que tu fais.\n\n" +
            "{amour} : Pense ce que tu veux.\n\n" +
            "Et elle détourne le regard. Comme si cette conversation ne pesait rien.\n\n" +
            "Elle attrape ses affaires et se dirige vers la porte.\n\n" +
            "Moi : Tu pars le retrouver, c'est ça ?\n\n" +
            "Elle ne répond pas. Elle sort. La porte claque.\n\n" +
            "Je reste debout au milieu de la chambre avec ma fille contre moi. Puis mes jambes lâchent et je m'assois par terre.\n\n" +
            "La petite se met à pleurer dans mes bras. Je baisse les yeux sur elle et je la regarde pleurer, sans pouvoir m'arrêter moi-même.\n\n" +
            "Moi : Ne pleure pas, mon bébé. Papa est là.\n\n" +
            "Des petits pas dans le couloir. Mon fils apparaît à la porte, les yeux pleins de larmes. Il court vers moi.\n\n" +
            "Je les serre tous les deux contre moi.\n\n" +
            "Moi : Papa est là. Ne pleurez pas. Papa est là.",
        },
      },
      suivant: "l-hotel",
    },
    {
      id: "l-hotel",
      titre: "De l'autre côté",
      chapitre: 3,
      episode: 10,
      texte:
        "Sofitel Abidjan Hôtel Ivoire. Chambre 412. Ce qui suit, je ne l'apprendrai que bien plus tard. Mais autant le raconter maintenant, pendant que je pleure par terre dans une chambre à Cocody.\n\n" +
        "{amour} pousse la porte.\n\n" +
        "{amour} : Qu'est-ce qui t'a pris de m'appeler à cette heure-là ?\n\n" +
        "[Landry/Sarah] : Si tu avais parlé quand tu as décroché, tu aurais compris. Ou alors tu aurais lu mes messages.\n\n" +
        "{amour} : Ce n'est pas moi qui ai décroché. C'était {prenom}.\n\n" +
        "[Landry/Sarah] : Quoi ? Donc [il est au courant/elle est au courant] pour nous ?\n\n" +
        "{amour} : Oui.\n\n" +
        "[Landry/Sarah] : Ça alors.\n\n" +
        "{amour} : Je t'avais dit de ne jamais m'appeler quand je suis à la maison.\n\n" +
        "[Il hausse/Elle hausse] les épaules et va s'asseoir au bord du lit.\n\n" +
        "[Landry/Sarah] : Et alors ? C'est une bonne chose, non ? Tu ne m'as pas dit que tu ne l'aimais plus ?\n\n" +
        "{amour} : Si.\n\n" +
        "[Landry/Sarah] : Alors pourquoi [il est/elle est] encore chez toi ?\n\n" +
        "Silence.\n\n" +
        "[Landry/Sarah] : Tu m'as promis le mariage. Deux ans que tu me répètes que tu vas divorcer. Vous êtes toujours ensemble. Et pendant ce temps, vous avez fait deux enfants de plus.\n\n" +
        "{amour} : [Landry/Sarah]...\n\n" +
        "[Landry/Sarah] : Non. Écoute-moi. Si tu ne divorces pas pour m'épouser, je te quitte.\n\n" +
        "{amour} : Tu ne peux pas faire ça.\n\n" +
        "[Landry/Sarah] : Bien sûr que si.\n\n" +
        "[Il se lève/Elle se lève].\n\n" +
        "[Landry/Sarah] : Je ne veux plus partager. Même quand j'ai besoin de toi, tu n'es pas là. Je suis [fatigué/fatiguée] de cette situation.\n\n" +
        "{amour} s'approche.\n\n" +
        "{amour} : Calme-toi. Je vais bientôt me séparer.\n\n" +
        "[Landry/Sarah] : Tu me le promets encore ?\n\n" +
        "{amour} : Oui. De toute façon je n'ai plus aucun sentiment.\n\n" +
        "Cette phrase-là, elle est dite dans une chambre d'hôtel, à midi, par quelqu'un qui m'a dit « je t'aime aussi » avant-hier soir, dans le noir, en tournant le dos.\n\n" +
        "[Landry/Sarah] : D'accord, mon amour. Je t'aime.\n\n" +
        "{amour} : Je t'aime aussi.\n\n" +
        "Et puis, parce qu'il faut bien que la scène soit complète :\n\n" +
        "{amour} : Tu es vraiment [beau/belle] aujourd'hui.\n\n" +
        "[Landry/Sarah] : Seulement aujourd'hui ?\n\n" +
        "{amour} : Non. Tout le temps. Toujours bien [habillé/habillée], toujours [soigné/soignée].\n\n" +
        "[Landry/Sarah] : Tu sais parler, toi.\n\n" +
        "{amour} : Je dis ce que je vois.\n\n" +
        "[Landry/Sarah] : Alors aujourd'hui, tu es à moi. C'est samedi, tu ne travailles pas.\n\n" +
        "{amour} : Pourquoi pas.\n\n" +
        "Voilà. Pendant que je ramassais mes enfants par terre.",
      suivant: "dalanda-devine",
    },
    {
      id: "dalanda-devine",
      titre: "J'ai dû avoir quelque chose dans l'œil",
      chapitre: 3,
      episode: 11,
      texte:
        "Je lave les enfants. Je les installe à table. Je m'assois en face d'eux et je les regarde manger.\n\n" +
        "Mes yeux sont encore rouges. J'essuie, ça revient, j'essuie encore.\n\n" +
        "On frappe. Je passe les mains sur mon visage, je respire un coup, et j'ouvre.\n\n" +
        "Dalanda : Bonjour, ma chérie !\n\n" +
        "Moi : Bonjour...\n\n" +
        "J'évite son regard tout de suite. Mauvaise idée : c'est exactement ce qu'il ne faut pas faire avec elle.\n\n" +
        "Dalanda : Où est ton téléphone ? Je t'ai appelé[/e] quatre fois.\n\n" +
        "Moi : Dans la chambre.\n\n" +
        "Elle entre. Elle regarde autour d'elle. Puis elle me regarde, moi.\n\n" +
        "Dalanda : Attends. Tu as pleuré ?\n\n" +
        "Moi : J'ai dû avoir quelque chose dans l'œil.\n\n" +
        "Dalanda : Quelque chose dans l'œil.\n\n" +
        "Moi : Qu'est-ce qui t'amène ?\n\n" +
        "Dalanda : Tu te moques de moi ? On devait sortir avec les enfants. Pour ton anniversaire.\n\n" +
        "Moi : Ah oui. J'avais oublié.\n\n" +
        "Dalanda : Ça ne m'étonne pas.\n\n" +
        "Elle pose son sac. Elle regarde encore autour d'elle.\n\n" +
        "Dalanda : Et {amour} ?\n\n" +
        "Moi : <Sorti/Sortie>.\n\n" +
        "Dalanda : Sorti[/e] ? Depuis quand <il travaille/elle travaille> le samedi ?\n\n" +
        "Je ne réponds pas. Je me lève pour rien.\n\n" +
        "Moi : Tu manges un peu ? Il y a du riz.\n\n" +
        "Dalanda : Non merci, j'ai mangé avant de venir.\n\n" +
        "Elle fait un pas, puis elle s'arrête. Elle me prend doucement par le bras et elle me regarde en face.\n\n" +
        "Dalanda : {prenom}. Qu'est-ce qui ne va pas ?\n\n" +
        "Moi : Rien.\n\n" +
        "Dalanda : Je ne te crois pas.\n\n" +
        "Moi : Je vais bien.\n\n" +
        "Dalanda : Vous vous êtes disputés ?\n\n" +
        "Je me tais.\n\n" +
        "Dalanda : Bon. Dans ce cas j'appelle {amour}.\n\n" +
        "Elle sort son téléphone. Je lui attrape le poignet.\n\n" +
        "Moi : Non. Ne <l'appelle/l'appelle> pas.\n\n" +
        "Dalanda : Alors parle.\n\n" +
        "Moi : On s'est disputés. Ce n'est rien d'important.\n\n" +
        "Dalanda : Si ce n'était rien d'important, tu n'aurais pas ces yeux-là.\n\n" +
        "Moi : Je t'assure.\n\n" +
        "Elle me regarde longtemps. Puis elle hoche la tête, lentement, et elle recule d'un pas. C'est pire que si elle insistait.\n\n" +
        "Dalanda : D'accord. Tu ne veux rien me dire, ce n'est pas grave.\n\n" +
        "Dalanda : Mais retiens une chose. Si {amour} lève un jour la main sur toi, <il aura/elle aura> affaire à moi.\n\n" +
        "Moi : Ça n'arrivera jamais.\n\n" +
        "Dalanda : D'accord.\n\n" +
        "Elle soupire.\n\n" +
        "Dalanda : Je voulais te demander comment s'était passé ton anniversaire. Vu ta tête, j'ai ma réponse.\n\n" +
        "Moi : Dalanda, s'il te plaît. Rentre chez toi. Je n'ai pas la tête à sortir. J'ai besoin d'être seul[/e].\n\n" +
        "Dalanda : Je peux rester et m'occuper d'eux pendant que tu te reposes.\n\n" +
        "Moi : Non. S'il te plaît. Je t'en supplie.\n\n" +
        "Elle finit par attraper son sac.\n\n" +
        "Dalanda : Si tu as besoin de moi, ou si tu décides de parler, tu appelles. À n'importe quelle heure.\n\n" +
        "Moi : D'accord.\n\n" +
        "Dalanda : Prends soin de toi.\n\n" +
        "Elle sort. Je referme la porte et je reste appuyé[/e] dessus.\n\n" +
        "Moi : Qu'est-ce que je fais, maintenant ?\n\n" +
        "Je passe la journée avec cette question. Est-ce que je pardonne ? Est-ce que je fais comme si je ne savais rien ? Est-ce que je demande de choisir ?\n\n" +
        "Je pleure en silence pour que les enfants ne voient pas. Je souris devant eux avec le cœur en morceaux.\n\n" +
        "Moi : Et si je perds ce mariage, je deviens quoi ?\n\n" +
        "La nuit tombe sur Abidjan. Il est tard quand j'entends enfin la porte.",
      suivant: "la-promesse",
    },
    {
      id: "la-promesse",
      titre: "Une dernière chance",
      chapitre: 3,
      episode: 12,
      texte: {
        selon: "genre",
        cas: {
          f:
            "Il entre comme si de rien n'était.\n\n" +
            "{amour} : Bonsoir.\n\n" +
            "Moi : Bonsoir.\n\n" +
            "Les enfants se précipitent. Il les prend l'un après l'autre, il les embrasse. Je reste assise à regarder cet homme être un bon père pendant quarante secondes par jour.\n\n" +
            "{amour} : Couche les enfants et rejoins-moi dans la chambre. Je veux qu'on parle.\n\n" +
            "Je ne réponds pas.\n\n" +
            "Une demi-heure plus tard, les deux grands dorment. La petite est encore contre moi, et je n'ai pas bougé du canapé. Je n'ai aucune envie de monter dans cette chambre.\n\n" +
            "J'entends ses pas dans l'escalier.\n\n" +
            "{amour} : Qu'est-ce que tu fais encore ici ? Je t'ai demandé de monter.\n\n" +
            "Moi : On n'a rien à se dire.\n\n" +
            "Je garde les yeux sur ma fille.\n\n" +
            "Moi : J'ai assez entendu aujourd'hui pour comprendre que tout ce que j'ai donné à cette famille n'a jamais valu ce que je croyais.\n\n" +
            "Ma voix tremble, mais elle sort.\n\n" +
            "Moi : J'ai arrêté mes études. J'ai donné mes journées, mes nuits, mon corps. Et pendant ce temps tu avais une autre vie, avec trois femmes.\n\n" +
            "Je serre la petite un peu plus fort.\n\n" +
            "Moi : Ce que je n'aurais jamais imaginé, c'est que tu me rabaisses sur mon physique.\n\n" +
            "Moi : Avant toi, j'étais une femme complète. Tu sais combien d'hommes me tournaient autour. Tu le sais mieux que personne, tu étais l'un d'eux. Et parmi tous, c'est toi que j'ai choisi.\n\n" +
            "Je baisse les yeux sur ma fille endormie.\n\n" +
            "Moi : Si mon corps a changé, c'est parce qu'il a fabriqué les tiens. Ce ventre que tu trouves laid, c'est trois enfants. Ces marques, c'est eux.\n\n" +
            "Je relève la tête.\n\n" +
            "Moi : Et je n'en ai pas honte. J'en suis fière. Je suis fière de ce corps.\n\n" +
            "Moi : Alors entendre l'homme que j'aime me comparer à d'autres femmes à cause de ça, ça me détruit. Je pensais que tu regarderais ces marques et que tu verrais la femme qui a construit une famille avec toi. Pas une raison de me trouver moins belle.\n\n" +
            "Il ne dit rien pendant quelques secondes. Puis quelque chose change sur son visage. Il s'approche. Il s'assoit à côté de moi.\n\n" +
            "{amour} : Je suis désolé, {prenom}. J'étais en colère parce que tu avais lu mes messages. Je ne pensais pas ce que j'ai dit.\n\n" +
            "Moi : Tu ne le pensais pas ? Tu l'as écrit à ta maîtresse. Avant la colère. C'est ça qui me fait le plus mal.\n\n" +
            "{amour} : Tu n'as plus besoin d'avoir mal. J'ai compris. J'ai tout arrêté.\n\n" +
            "Je relève lentement les yeux.\n\n" +
            "Moi : Tu es sérieux ?\n\n" +
            "{amour} : Il n'y a plus personne. J'ai tout arrêté ce matin.\n\n" +
            "Moi : Comment tu veux que je te croie ? Deux ans, {amour}. Deux ans à me regarder dans les yeux tous les soirs.\n\n" +
            "{amour} : Je sais que j'ai fait des erreurs.\n\n" +
            "Moi : Des erreurs ? Tu ne m'as pas trompée une fois. Tu l'as fait pendant des années, avec plusieurs femmes.\n\n" +
            "{amour} : Je reconnais tout. Je te demande une dernière chance. Je veux redevenir le mari que tu mérites.\n\n" +
            "Je le regarde sans répondre. Une partie de moi veut y croire. L'autre sait déjà.\n\n" +
            "{amour} : On oublie cette histoire et on avance. Donne-moi la petite, je la couche.\n\n" +
            "Moi : Qu'on oublie.\n\n" +
            "Je le laisse prendre notre fille. Je monte derrière lui. Il la pose dans le berceau, il remonte la couverture correctement, ce qu'il n'a jamais fait, et il vient s'allonger.\n\n" +
            "Moi : {amour}. Dis-moi que c'est vraiment fini. Je ne veux pas te perdre.\n\n" +
            "{amour} : Regarde-moi. C'est terminé. Je te le jure. Il n'y aura plus personne. C'est toi que je veux.\n\n" +
            "Il essuie mes larmes avec le pouce.\n\n" +
            "{amour} : Je t'aime.\n\n" +
            "Moi : Je t'aime aussi.\n\n" +
            "Cette nuit-là, pour la première fois depuis mon accouchement, on se retrouve.\n\n" +
            "Et je m'endors en pensant que c'est reparti.",
          h:
            "Elle entre comme si de rien n'était.\n\n" +
            "{amour} : Bonsoir.\n\n" +
            "Moi : Bonsoir.\n\n" +
            "Les enfants se précipitent. Elle les prend l'un après l'autre, elle les embrasse. Je reste assis à regarder cette femme être une bonne mère pendant quarante secondes par jour.\n\n" +
            "{amour} : Couche les enfants et rejoins-moi dans la chambre. Je veux qu'on parle.\n\n" +
            "Je ne réponds pas.\n\n" +
            "Une demi-heure plus tard, les deux grands dorment. La petite est encore contre moi, et je n'ai pas bougé du canapé. Je n'ai aucune envie de monter dans cette chambre.\n\n" +
            "J'entends ses pas dans l'escalier.\n\n" +
            "{amour} : Qu'est-ce que tu fais encore ici ? Je t'ai demandé de monter.\n\n" +
            "Moi : On n'a rien à se dire.\n\n" +
            "Je garde les yeux sur ma fille.\n\n" +
            "Moi : J'ai assez entendu aujourd'hui pour comprendre que tout ce que j'ai donné à cette famille n'a jamais valu ce que je croyais.\n\n" +
            "Ma voix tremble, mais elle sort.\n\n" +
            "Moi : J'ai arrêté de travailler. J'ai donné mes journées, mes nuits, mes cinq années. Et pendant ce temps tu avais une autre vie, avec trois hommes.\n\n" +
            "Je serre la petite un peu plus fort.\n\n" +
            "Moi : Ce que je n'aurais jamais imaginé, c'est que tu me rabaisses sur ce que je rapporte.\n\n" +
            "Moi : Avant toi, j'avais un travail. J'avais des projets, j'avais un salaire, je payais mon loyer. Et c'est toi qui as posé la calculette sur la table le jour où la grande est née. C'est toi qui as dit que ça ne valait pas le coup.\n\n" +
            "Je baisse les yeux sur ma fille endormie.\n\n" +
            "Moi : Alors oui, je n'ai plus de fiche de paie. Mais regarde cette maison. Elle tient parce que je la tiens. Tes enfants sont propres, nourris et calmes parce que quelqu'un se lève quatre fois par nuit. Ce quelqu'un, c'est moi.\n\n" +
            "Je relève la tête.\n\n" +
            "Moi : Et je n'en ai pas honte. J'en suis fier.\n\n" +
            "Moi : Alors entendre la femme que j'aime écrire qu'elle nourrit un homme de plus, ça me détruit. Je pensais que tu regarderais cette maison et que tu verrais l'homme qui a construit une famille avec toi. Pas une charge.\n\n" +
            "Elle ne dit rien pendant quelques secondes. Puis quelque chose change sur son visage. Elle s'approche. Elle s'assoit à côté de moi.\n\n" +
            "{amour} : Je suis désolée, {prenom}. J'étais en colère parce que tu avais lu mes messages. Je ne pensais pas ce que j'ai dit.\n\n" +
            "Moi : Tu ne le pensais pas ? Tu l'as écrit à ton amant. Avant la colère. C'est ça qui me fait le plus mal.\n\n" +
            "{amour} : Tu n'as plus besoin d'avoir mal. J'ai compris. J'ai tout arrêté.\n\n" +
            "Je relève lentement les yeux.\n\n" +
            "Moi : Tu es sérieuse ?\n\n" +
            "{amour} : Il n'y a plus personne. J'ai tout arrêté ce matin.\n\n" +
            "Moi : Comment tu veux que je te croie ? Deux ans, {amour}. Deux ans à me regarder dans les yeux tous les soirs.\n\n" +
            "{amour} : Je sais que j'ai fait des erreurs.\n\n" +
            "Moi : Des erreurs ? Tu ne m'as pas trompé une fois. Tu l'as fait pendant des années, avec plusieurs hommes.\n\n" +
            "{amour} : Je reconnais tout. Je te demande une dernière chance. Je veux redevenir la femme que tu mérites.\n\n" +
            "Je la regarde sans répondre. Une partie de moi veut y croire. L'autre sait déjà.\n\n" +
            "{amour} : On oublie cette histoire et on avance. Donne-moi la petite, je la couche.\n\n" +
            "Moi : Qu'on oublie.\n\n" +
            "Je la laisse prendre notre fille. Je monte derrière elle. Elle la pose dans le berceau, elle remonte la couverture correctement, ce qu'elle n'a jamais fait, et elle vient s'allonger.\n\n" +
            "Moi : {amour}. Dis-moi que c'est vraiment fini. Je ne veux pas te perdre.\n\n" +
            "{amour} : Regarde-moi. C'est terminé. Je te le jure. Il n'y aura plus personne. C'est toi que je veux.\n\n" +
            "Elle essuie mes larmes avec le pouce.\n\n" +
            "{amour} : Je t'aime.\n\n" +
            "Moi : Je t'aime aussi.\n\n" +
            "Cette nuit-là, pour la première fois depuis la naissance de la petite, on se retrouve.\n\n" +
            "Et je m'endors en pensant que c'est reparti.",
        },
      },
      question: "Est-ce que j'y crois vraiment ?",
      choix: [
        {
          libelle: "J'y crois. J'ai besoin d'y croire.",
          suivant: "quatre-mois",
        },
        {
          libelle: "Non. Mais je fais comme si.",
          suivant: "quatre-mois",
        },
      ],
    },
  ],

  fins: [
    {
      id: "face_appui_justice",
      titre: "Devant toute la cour",
      texte:
        "Moi : Oui. C'est bien moi.\n\n" +
        "Je ne baisse pas la voix. Je ne l'ai jamais baissée, même quand ça m'a coûté.\n\n" +
        "Moi : Et ça tombe bien, parce qu'il me manque une signature.\n\n" +
        "{amour} : Une signature ?\n\n" +
        "Moi : L'autorisation de sortie du territoire. Pour les trois. Tu es toujours <leur père/leur mère> sur les papiers, c'est bien la seule chose que tu n'aies jamais perdue.\n\n" +
        "<Il rit/Elle rit>. Mal.\n\n" +
        "{amour} : Et pourquoi je signerais ?\n\n" +
        "Ma mère est arrivée derrière moi sans que je l'entende. Elle ne dit rien. Elle se contente d'être là, et c'est exactement ce qu'il faut.\n\n" +
        "Moi : Parce qu'il y a un dossier. Les photos prises le soir où tu m'as [frappé/frappée]. Le certificat du dispensaire, daté. Et deux témoins qui étaient dans cette maison.\n\n" +
        "Moi : Il dort depuis six ans. Il peut continuer à dormir. Ou pas.\n\n" +
        "Autour de nous, la musique tourne toujours, mais trois tables se sont tues. Le quartier écoute. Le quartier écoute toujours.\n\n" +
        "Il y a six ans, cette idée m'aurait terrorisée. Ce soir, c'est mon meilleur argument.\n\n" +
        "{amour} regarde ma mère. Puis Dalanda. Puis les tables.\n\n" +
        "{amour} : Envoie les papiers.\n\n" +
        "Moi : Ils sont dans ma voiture.\n\n" +
        "<Il signe/Elle signe> sur le capot, à la lumière d'un téléphone, avec un stylo que Nel est allé chercher à l'intérieur.\n\n" +
        "Puis <il part/elle part>, et personne ne <le/la> raccompagne.\n\n" +
        "Ma mère me prend le bras pour rentrer dans la cour.\n\n" +
        "Maman : Tu as bien parlé.\n\n" +
        "Moi : J'ai toujours bien parlé, maman. C'est juste que maintenant, il y a quelqu'un derrière moi.\n\n" +
        "Quatre mois plus tard, Soukeyna, Rahim et Ayana descendaient d'un avion.",
      morale:
        "{prenom} n'a jamais su se taire. Il aura fallu six ans et une famille debout derrière pour que ça devienne une force.",
    },
    {
      id: "face_appui_oubli",
      titre: "Deux mots, pas un de plus",
      texte:
        "Moi : Oui. C'est bien moi.\n\n" +
        "Et c'est tout.\n\n" +
        "Je le regarde attendre la suite. Parce qu'il y a toujours eu une suite. Pendant cinq ans, j'ai répondu, expliqué, argumenté, pleuré, crié. J'ai toujours donné la suite.\n\n" +
        "Pas ce soir.\n\n" +
        "{amour} : Tu... tu vis où maintenant ?\n\n" +
        "Je bois une gorgée. Je regarde par-dessus son épaule, vers la table où ma mère discute avec la voisine de Dalanda.\n\n" +
        "{amour} : Les enfants vont bien ?\n\n" +
        "Celle-là, elle aurait pu me faire mal. Elle glisse.\n\n" +
        "Moi : Excuse-moi. On m'attend.\n\n" +
        "Je contourne. Je ne le frôle même pas.\n\n" +
        "Ma mère lève les yeux quand je m'assois à côté d'elle. Elle a tout vu, évidemment.\n\n" +
        "Maman : Tu ne lui as rien dit ?\n\n" +
        "Moi : Deux mots.\n\n" +
        "Maman : Après tout ce qu'<il t'a fait/elle t'a fait> ?\n\n" +
        "Moi : Justement, maman. Après tout ça, deux mots, c'est déjà beaucoup.\n\n" +
        "Elle me regarde longtemps. Et puis elle me sert du riz, parce que c'est comme ça qu'elle dit les choses.\n\n" +
        "L'autorisation est arrivée sept mois plus tard, par le tribunal, sans que j'aie jamais eu à <le/la> revoir. Ça a été plus long. Ça a été plus cher.\n\n" +
        "Ça valait chaque semaine d'attente.\n\n" +
        "Parce que le jour où mes enfants sont descendus de l'avion, il n'y avait pas une seule scène à leur raconter.",
      morale:
        "{prenom} a passé cinq ans à chercher les mots. Ce soir-là, la phrase la plus forte a été celle que {prenom} n'a pas dite.",
    },
    {
      id: "face_solitude_justice",
      titre: "Le dossier que personne n'a jamais vu",
      texte:
        "Moi : Oui. C'est bien moi.\n\n" +
        "Je ne baisse pas la voix. Je ne l'ai jamais baissée, même quand j'étais toute seule à parler.\n\n" +
        "Et ce soir-là, comme les autres soirs, je suis seul[/e]. Ma mère n'est pas dans cette cour. Elle n'y a jamais été. Elle ne m'a pas ouvert sa porte le soir où j'en avais besoin, et je ne le lui ai jamais reproché à voix haute, parce qu'on ne reproche pas à quelqu'un d'avoir eu peur.\n\n" +
        "Alors je fais ce que j'ai appris à faire : toute seule.\n\n" +
        "Moi : Il me manque une signature. L'autorisation de sortie du territoire, pour les trois.\n\n" +
        "{amour} : Et pourquoi je signerais ?\n\n" +
        "Moi : Parce qu'il existe un dossier.\n\n" +
        "Moi : Les photos que j'ai prises moi-même, ce soir-là, dans la salle de bain, avec le téléphone posé en équilibre sur le lavabo. Le certificat que je suis allé[/e] chercher au dispensaire toute seule le lendemain, en portant le bébé.\n\n" +
        "Moi : Je l'ai gardé six ans. Je n'ai jamais su si je m'en servirais un jour.\n\n" +
        "Je m'avance d'un pas.\n\n" +
        "Moi : Je le sais maintenant.\n\n" +
        "<Il regarde/Elle regarde> autour de <lui/elle>, par réflexe, pour voir qui est derrière moi.\n\n" +
        "Il n'y a personne derrière moi. Il n'y a jamais eu personne.\n\n" +
        "Et c'est précisément ce qui <le/la> fait signer, je crois : comprendre que je n'ai eu besoin de personne.\n\n" +
        "<Il signe/Elle signe> sur le capot de ma voiture et <il s'en va/elle s'en va>.\n\n" +
        "Je range les papiers dans la boîte à gants. Je reste deux minutes assis[/e] au volant avant de retourner à la fête.\n\n" +
        "Puis j'y retourne, et je danse.\n\n" +
        "Quatre mois plus tard, mes trois enfants descendaient d'un avion.",
      morale:
        "Personne n'est venu quand {prenom} a appelé. {prenom} a tout construit sans, et c'est ce qui rend la signature si facile à obtenir.",
    },
    {
      id: "face_solitude_oubli",
      titre: "Je n'ai plus rien à te dire",
      texte:
        "Moi : Oui. C'est bien moi.\n\n" +
        "{amour} : Tu as changé. Tu es...\n\n" +
        "Moi : Je sais.\n\n" +
        "Et je me tais.\n\n" +
        "C'est la chose la plus étrange de toute ma vie. Moi qui ai toujours répondu, toujours argumenté, toujours voulu avoir le dernier mot, je me tiens devant cette personne avec six ans de phrases préparées dans la tête, et aucune ne vaut le coup d'être sortie.\n\n" +
        "Parce qu'il faudrait quelqu'un à qui les dire.\n\n" +
        "Et en le regardant attendre, je comprends qu'il n'y a personne. Il n'y a qu'un costume qui a une saison de retard et un pouce qu'on s'arrache en attendant.\n\n" +
        "{amour} : Les enfants vont bien ?\n\n" +
        "Moi : Bonne soirée.\n\n" +
        "Je contourne. Je traverse la cour. Je m'assois à une table où trois personnes rient d'une histoire que je n'ai pas entendue, et je ris avec elles.\n\n" +
        "Personne ne vient me demander ce qui s'est passé. Personne dans cette cour ne sait ce que j'ai vécu il y a six ans. Je ne l'ai raconté à personne à l'époque, parce que personne n'était là pour l'entendre.\n\n" +
        "Et ce soir, pour la première fois, ça ne me manque pas.\n\n" +
        "L'autorisation est arrivée sept mois plus tard, par le tribunal. Sans que j'aie jamais eu à <le/la> revoir. J'ai payé l'avocat avec deux mois de salaire.\n\n" +
        "Je les ai payés avec joie.",
      morale:
        "{prenom} a tout traversé sans témoin. Il n'y a donc personne à qui raconter cette soirée-là — et {prenom} a découvert que ça n'avait aucune importance.",
    },
    {
      id: "silence_appui_justice",
      titre: "La signature",
      texte:
        "Je ne réponds pas tout de suite.\n\n" +
        "Toute ma vie, j'ai laissé passer. J'ai changé de sujet, j'ai proposé du riz, j'ai regardé mes mains. Ça m'a coûté cinq ans.\n\n" +
        "Ce soir, je ne change pas de nature. Je me tais encore.\n\n" +
        "Mais je sors mon téléphone et j'envoie un message de trois mots à Dalanda, à quinze mètres de moi.\n\n" +
        "Trente secondes plus tard, elle est là. Ma mère aussi.\n\n" +
        "Dalanda : Bonsoir, {amour}.\n\n" +
        "Il comprend en une seconde.\n\n" +
        "Dalanda : {prenom} a besoin d'une autorisation de sortie du territoire pour les trois enfants. Tu vas signer ce soir.\n\n" +
        "{amour} : Et pourquoi je ferais ça ?\n\n" +
        "Maman : Parce que j'ai vu son dos, moi, le lundi d'après. Et parce que je suis prête à le dire à quelqu'un en robe.\n\n" +
        "Je n'ai pas dit un mot. Je n'en dirai pas un seul de toute la conversation.\n\n" +
        "Je me rends compte, debout à côté d'elles, que c'est exactement ce qui me manquait il y a six ans. Pas du courage. Pas des phrases. Deux personnes qui parlent quand je n'y arrive pas.\n\n" +
        "<Il signe/Elle signe> sur le capot de la voiture de Nel.\n\n" +
        "Quand <il est parti/elle est partie>, Dalanda me prend par les épaules.\n\n" +
        "Dalanda : Tu n'as rien dit.\n\n" +
        "Moi : Non.\n\n" +
        "Dalanda : Ce n'est pas grave.\n\n" +
        "Moi : Je sais. C'est bien ça qui est nouveau.\n\n" +
        "Quatre mois plus tard, Soukeyna, Rahim et Ayana descendaient d'un avion.",
      morale:
        "{prenom} n'a jamais su hausser la voix. {prenom} a fini par comprendre qu'on peut gagner sans, à condition de ne plus être seul[/e].",
    },
    {
      id: "silence_appui_oubli",
      titre: "Le dos que je lui tourne",
      texte:
        "Je ne réponds pas.\n\n" +
        "Pas par stratégie. Pas pour le punir. Simplement parce que rien ne vient, et que pour la première fois de ma vie, je ne cherche pas à combler le vide avec une phrase polie.\n\n" +
        "{amour} : {prenom} ? Je te parle.\n\n" +
        "Je repose mon verre sur la table à côté de moi.\n\n" +
        "Et je me retourne, et je marche vers la cour.\n\n" +
        "Derrière moi, il dit encore quelque chose. Je ne sais pas quoi. C'est la première fois en onze ans que je n'écoute pas jusqu'au bout.\n\n" +
        "Je m'assois à côté de ma mère. Elle me sert à manger sans rien demander. Dalanda vient s'installer de l'autre côté et pose sa main sur ma cuisse, deux secondes, puis reprend sa conversation.\n\n" +
        "Elles ne me demandent rien. Elles savent que si je veux parler, je parlerai, et que sinon, ce n'est pas grave.\n\n" +
        "C'est ça que je n'avais pas, avant. Pas une personne à qui tout raconter. Une table où on peut se taire.\n\n" +
        "Plus tard dans la soirée, je vois {amour} partir seul[/e], et personne ne se lève.\n\n" +
        "L'autorisation est arrivée sept mois plus tard, par le tribunal. Ma mère a fait le déplacement deux fois. Elle n'a pas raté une seule convocation.\n\n" +
        "Le jour où mes trois enfants sont descendus de l'avion, elle était sur le trottoir avec moi.",
      morale:
        "{prenom} s'est [tu/tue] pendant cinq ans par peur. Ce soir-là, {prenom} s'est [tu/tue] par choix — et cette fois, quelqu'un l'attendait à table.",
    },
    {
      id: "silence_solitude_justice",
      titre: "Ce que j'avais gardé",
      texte:
        "Je ne réponds pas tout de suite.\n\n" +
        "Toute ma vie, j'ai laissé passer. Et toute ma vie, j'ai été seul[/e] à laisser passer — personne n'est venu quand j'ai appelé, ma propre mère m'a dit de supporter.\n\n" +
        "Alors j'ai pris l'habitude de ne rien dire, et de tout garder.\n\n" +
        "Tout, c'est-à-dire vraiment tout.\n\n" +
        "Moi : J'ai besoin d'une autorisation de sortie du territoire. Pour les trois.\n\n" +
        "Ma voix est basse. Elle a toujours été basse.\n\n" +
        "{amour} : Et pourquoi je signerais ?\n\n" +
        "Je sors mon téléphone. Je fais défiler. Je tourne l'écran vers <lui/elle>.\n\n" +
        "Les photos du soir où tu m'as [frappé/frappée]. Le certificat du dispensaire, photographié. Et un fichier audio d'une minute quarante, daté d'une heure du matin, où [Landry/Sarah] explique en riant que tu m'as [corrigé/corrigée] pour [lui/elle].\n\n" +
        "Ce soir-là, j'avais bluffé. Je n'enregistrais rien. Mais le lendemain, j'ai rappelé ce numéro, et cette fois j'enregistrais.\n\n" +
        "Six ans que c'est dans un dossier dans un téléphone dans un tiroir.\n\n" +
        "Moi : Je n'ai jamais rien dit à personne. Ça ne veut pas dire que je n'ai rien gardé.\n\n" +
        "<Il me regarde/Elle me regarde> comme si <il me voyait/elle me voyait> pour la première fois.\n\n" +
        "C'est peut-être vrai, d'ailleurs.\n\n" +
        "<Il signe/Elle signe> sur le capot de ma voiture, sans un mot.\n\n" +
        "Je range le téléphone. Je retourne à la fête. Je ne le raconte à personne, ce soir-là ni jamais.\n\n" +
        "Quatre mois plus tard, mes trois enfants descendaient d'un avion.",
      morale:
        "On a pris le silence de {prenom} pour de la faiblesse pendant cinq ans. C'était un classement.",
    },
    {
      id: "silence_solitude_oubli",
      titre: "La sortie par la cour",
      texte:
        "Je ne réponds pas.\n\n" +
        "{amour} : {prenom} ? Je te parle.\n\n" +
        "Je repose mon verre.\n\n" +
        "Et je pars.\n\n" +
        "Pas en courant. Pas en claquant quoi que ce soit. Je traverse la cour, je salue Dalanda d'un signe, je récupère mon sac et je sors par le portail de derrière, celui qui donne sur la ruelle.\n\n" +
        "Personne dans cette cour ne saura jamais ce qui vient de se passer. Comme personne n'a jamais su ce qui s'est passé dans cette maison de Cocody il y a six ans.\n\n" +
        "Je n'ai rien raconté à l'époque. J'ai appelé ma mère une fois, elle m'a dit de supporter, et je n'ai plus jamais rappelé personne.\n\n" +
        "Je marche dans la ruelle. La sono continue derrière moi, de plus en plus loin.\n\n" +
        "Je m'attends à pleurer. Ça ne vient pas.\n\n" +
        "J'arrive à la voiture. Je m'assois au volant et je reste là, les mains sur le volant, à écouter les klaxons d'Abidjan.\n\n" +
        "Et je me rends compte que la seule chose que je ressens, c'est que j'ai envie de rentrer voir mes enfants dormir.\n\n" +
        "Pas de revanche. Pas de colère. Rien de grand.\n\n" +
        "Juste envie de rentrer.\n\n" +
        "L'autorisation est arrivée neuf mois plus tard, par le tribunal, sans que j'aie jamais eu à <le/la> revoir ni à parler à qui que ce soit de tout ça.\n\n" +
        "Ça a été long. J'ai fait toutes les démarches seul[/e], comme le reste.\n\n" +
        "Le jour où Soukeyna, Rahim et Ayana sont descendus de l'avion, il n'y avait personne sur le trottoir à part moi.\n\n" +
        "C'était largement suffisant.",
      morale:
        "{prenom} n'a rien dit à personne, hier comme ce soir. Il n'y a donc rien à expliquer, rien à raconter, et rien qui traîne. C'est ce qui rend la sortie si simple.",
    },
  ],
};
