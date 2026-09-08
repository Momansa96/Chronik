import type { Categorie } from "@/types/narration";

/* Conventions d'écriture (SPEC.md §3) :
   - {prenom} et {amour} sont remplacés à l'affichage.
   - [masculin/féminin] s'accorde TOUJOURS sur le joueur, jamais sur {amour}.
     Aucun texte ne doit accorder sur {amour} : son genre est l'opposé de celui
     du joueur, et une seconde notation ne produirait que des accords faux.
     Conséquence concrète sur les dialogues : {amour} ne dit jamais « je suis
     venu », ne se voit jamais attribuer un pronom il/elle, et n'est jamais
     qualifié par un adjectif qui s'accorde. Présent, verbes pleins, prénom
     répété. C'est contraignant à l'écriture et invisible à la lecture.
   - La troisième personne — celle du prénom sur l'écran — n'est jamais nommée
     ni genrée. Ce n'est pas une pudeur : un prénom fixe imposerait un genre
     que le parcours ne connaît pas, et « le prénom sur l'écran » fait un
     meilleur fantôme qu'un nom.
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
  episodes: 12,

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
        "Cotonou. Vendredi. Le courant est revenu vers dix-huit heures et tout le quartier a rallumé quelque chose en même temps.\n\n" +
        "{prenom} n'avait rien prévu ce soir-là. Passer chez Tantine Véronique, déposer le sachet, saluer, rentrer. Trente minutes, pas plus.\n\n" +
        "Sauf que dans la cour d'à côté, il y avait un mariage.\n\n" +
        "Pas un mariage de salle climatisée avec cartons d'invitation. Un mariage de cour. Les bâches bleues tendues entre deux manguiers, les chaises en plastique alignées n'importe comment, la sono posée sur un tabouret et poussée trois crans trop haut. Tout le quartier debout.\n\n" +
        "« Entre, entre. » Tantine Véronique tire {prenom} par le poignet. « Tu vas pas rester dehors comme ça. »\n\n" +
        "« Tantine, je connais même pas les mariés. »\n\n" +
        "« Et moi je les connais ? »\n\n" +
        "Elle rit. Elle rit toujours de ses propres phrases. Elle pousse une chaise du pied, essuie l'assise avec un pan de son pagne, et {prenom} s'assoit, parce qu'on ne discute pas avec Tantine Véronique.\n\n" +
        "Le DJ enchaîne. Un morceau, deux morceaux. La mariée danse avec un oncle qui ne connaît aucun pas. Quelqu'un renverse une caisse de sucreries et toute la cour applaudit comme si c'était prévu au programme.\n\n" +
        "Et puis le DJ lance ce morceau-là. Celui que tout le monde connaît. La cour se lève d'un bloc, les chaises raclent le ciment, et pendant trois secondes il n'y a plus personne d'assis.\n\n" +
        "Sauf {prenom}.\n\n" +
        "C'est là que {amour} traverse.\n\n" +
        "Pas vite. Pas lentement. {amour} traverse la cour en diagonale, un gobelet à la main, en se penchant pour éviter la corde de la bâche. Et au milieu du passage, {amour} tourne la tête.\n\n" +
        "Un regard. Un seul. Deux secondes, peut-être trois.\n\n" +
        "Puis {amour} continue, dit bonsoir à quelqu'un, se fait avaler par la foule.\n\n" +
        "Tantine Véronique se penche vers {prenom}, la bouche pleine.\n\n" +
        "« Tu as vu quoi là ? »\n\n" +
        "« Rien. »\n\n" +
        "« Rien du tout ? »\n\n" +
        "« Rien du tout, Tantine. »\n\n" +
        "Elle mâche. Elle regarde droit devant elle.\n\n" +
        "« Bon. Continue de mentir. »",
      suivant: "posture",
    },
    {
      id: "posture",
      titre: "Trois mètres",
      chapitre: 1,
      episode: 2,
      texte:
        "La musique baisse d'un cran. Le DJ parle dans le micro, remercie une famille, puis une autre, puis quelqu'un qui n'est même pas venu.\n\n" +
        "{amour} est là. À trois mètres. Debout près de la glacière, le gobelet toujours à la main, en train d'écouter une vieille dame raconter une histoire qui dure.\n\n" +
        "Rachida s'assoit à côté de {prenom} sans prévenir. Rachida fait toujours ça : elle apparaît au moment exact où on préférerait être seul.\n\n" +
        "« Depuis tantôt tu regardes là-bas. »\n\n" +
        "« Je regarde la glacière. »\n\n" +
        "« La glacière. »\n\n" +
        "« Il fait chaud. »\n\n" +
        "Rachida hoche la tête, lentement, comme un médecin qui a déjà le diagnostic. Elle prend une sucrerie dans le carton, décapsule avec le bord de la table.\n\n" +
        "« Écoute-moi bien. Dans cinq minutes, on appelle tout le monde pour la photo. Après la photo, la cour se vide. Après ça tu rentres, tu te couches, et demain matin tu m'appelles pour me raconter ce que tu aurais dû faire. »\n\n" +
        "« Rachida. »\n\n" +
        "« Je dis ce que je vois. »\n\n" +
        "Elle boit une gorgée. Elle repose la bouteille sur le ciment.\n\n" +
        "« Trois mètres. C'est tout ce qu'il y a entre toi et là-bas. Trois mètres et ta fierté. »\n\n" +
        "Le DJ appelle les invités pour la photo de famille. La cour se met à bouger.\n\n" +
        "{prenom} pose son gobelet.",
      question: "Comment {prenom} joue le coup ?",
      choix: [
        {
          libelle: "Droit au but. Le charme, assumé.",
          pose: { posture: "charme" },
          suivant: "approche",
        },
        {
          libelle: "Doucement. Observer d'abord.",
          pose: { posture: "prudence" },
          suivant: "approche",
        },
      ],
    },
    {
      id: "approche",
      titre: "Le premier mot",
      chapitre: 1,
      episode: 3,
      texte: {
        selon: "posture",
        cas: {
          charme:
            "{prenom} ne traverse pas les trois mètres. {prenom} les marche comme si la cour lui appartenait.\n\n" +
            "« Bonsoir. »\n\n" +
            "{amour} lève les yeux. Ne recule pas.\n\n" +
            "« Bonsoir. »\n\n" +
            "« Tu es de la famille de la mariée, ou du marié ? »\n\n" +
            "« Ni l'un ni l'autre. J'habite la maison bleue, deux cours plus loin. Et toi ? »\n\n" +
            "« Moi je suis là pour un sachet d'eau. »\n\n" +
            "{amour} rit. Un vrai rire, pas un rire poli. La vieille dame qui racontait son histoire comprend qu'elle a perdu son public et s'en va vers les enceintes.\n\n" +
            "« Donc on est deux à ne connaître personne. »\n\n" +
            "« Et on est deux à être restés. »\n\n" +
            "« Je reste parce qu'il y a à manger », dit {amour}.\n\n" +
            "« Moi je reste parce qu'il y a toi. »\n\n" +
            "Voilà. C'est sorti. {prenom} n'a même pas eu le temps de se demander si c'était trop.\n\n" +
            "{amour} ne répond pas tout de suite. {amour} regarde le gobelet, fait tourner ce qui reste dedans.\n\n" +
            "« Tu dis ça à tout le monde ? »\n\n" +
            "« Tu vois beaucoup de monde autour de moi ? »\n\n" +
            "Le photographe passe en criant que la famille se rassemble. Quelqu'un pousse {prenom} dans le dos. La cour entière se déplace vers les bâches et pendant dix secondes il n'y a plus qu'à suivre le mouvement.\n\n" +
            "Quand ça se calme, {amour} est toujours là. C'est ça, le vrai signe : {amour} n'a pas bougé.\n\n" +
            "« Donne ton téléphone. »\n\n" +
            "« Pour quoi faire ? »\n\n" +
            "« Pour que demain tu ne racontes pas à ton amie là-bas que tu as parlé à quelqu'un dont tu n'as même pas le numéro. »\n\n" +
            "{amour} se retourne vers Rachida, qui regarde ailleurs avec beaucoup trop d'application.\n\n" +
            "Puis {amour} sort le téléphone de sa poche et le tend, écran déverrouillé, sans un mot.\n\n" +
            "{prenom} tape le numéro. Appelle. Laisse sonner une fois. Raccroche.\n\n" +
            "« Voilà. Maintenant tu as le mien aussi. »",
          prudence:
            "{prenom} ne traverse pas. {prenom} regarde.\n\n" +
            "Il y a des gens qui parlent fort pour qu'on les entende. {amour} n'est pas de ceux-là. {amour} écoute la vieille dame jusqu'au bout de son histoire, relance au bon endroit, ne regarde pas son téléphone une seule fois.\n\n" +
            "Ça, {prenom} le note.\n\n" +
            "Rachida se penche : « Tu attends quoi ? Le mariage des enfants ? »\n\n" +
            "« J'attends. »\n\n" +
            "« Tu attends. »\n\n" +
            "Le photographe appelle la famille. La cour se déplace d'un bloc vers les bâches. Dans le mouvement, la glacière se retrouve seule, et la caisse de sucreries à côté aussi.\n\n" +
            "{prenom} se lève, va jusqu'à la caisse, décapsule deux bouteilles. Une pour soi. L'autre, {prenom} la pose sur la glacière, à côté du gobelet vide.\n\n" +
            "Sans rien dire. Et {prenom} retourne s'asseoir.\n\n" +
            "Il se passe une minute. Deux.\n\n" +
            "Puis quelqu'un tire la chaise d'à côté.\n\n" +
            "« C'est toi la bouteille ? »\n\n" +
            "« Quelle bouteille ? »\n\n" +
            "{amour} sourit, s'assoit, pose la bouteille entre eux deux.\n\n" +
            "« D'accord. Donc c'est toi. »\n\n" +
            "« Je n'ai rien dit. »\n\n" +
            "« Tu n'as rien dit depuis le début de la soirée. Tu es la seule personne qui ne s'est pas levée quand le DJ a mis le morceau. »\n\n" +
            "{prenom} ne savait pas qu'on regardait. C'est bizarre, ce que ça fait, d'apprendre qu'on a été [regardé/regardée] pendant qu'on regardait.\n\n" +
            "« Tu comptes les gens assis ? »\n\n" +
            "« Je compte ceux qui ne font pas comme les autres. Ça va vite. »\n\n" +
            "Ils restent là. La photo dure, la sono reprend, la cour redevient bruyante autour d'eux, et ils parlent de rien pendant quarante minutes.\n\n" +
            "À la fin, {amour} se lève, remet la chaise en place, et laisse tomber, très simplement :\n\n" +
            "« Il te manque mon numéro. »\n\n" +
            "« Je sais. »\n\n" +
            "« Alors demande. »",
        },
      },
      suivant: "montee",
    },
    {
      id: "montee",
      titre: "Trois semaines",
      chapitre: 2,
      episode: 4,
      texte: {
        selon: "posture",
        cas: {
          charme:
            "{prenom} n'a pas perdu de temps.\n\n" +
            "Trois semaines, et ils sont de toutes les sorties. Le baptême du petit de Gildas. L'anniversaire à la buvette du carrefour. Les dimanches au maquis, la même table, les mêmes brochettes, le même serveur qui ne demande plus la commande.\n\n" +
            "Tout le quartier a compris avant même qu'ils annoncent quoi que ce soit. Il n'y a rien à annoncer, d'ailleurs. Ici, on n'annonce pas : on est vu, et c'est fait.\n\n" +
            "« Vous formez un beau couple hein », dit Tantine Véronique, chaque fois qu'ils passent devant sa table.\n\n" +
            "« Merci Tantine. »\n\n" +
            "« Je dis pas ça pour te faire plaisir. Je dis ce que je vois. »\n\n" +
            "Et {prenom} sourit. Chaque fois. {prenom} y croit.\n\n" +
            "Un mardi, au maquis, Gildas se penche par-dessus la table, la bouteille à la main.\n\n" +
            "« Sérieux, tu as fait comment ? »\n\n" +
            "« Comment quoi ? »\n\n" +
            "« En trois semaines. Moi ça fait deux ans que je fatigue avec la mère de mon fils. »\n\n" +
            "« J'ai rien fait. J'ai parlé. »\n\n" +
            "« Tu as parlé. »\n\n" +
            "« J'ai traversé trois mètres, Gildas. C'est tout. »\n\n" +
            "{amour} revient de l'intérieur avec deux sachets d'eau, en pose un devant {prenom} sans qu'on ait demandé, et se rassoit.\n\n" +
            "Gildas regarde le sachet. Gildas regarde {prenom}.\n\n" +
            "« Ah non. Toi tu es [foutu/foutue]. »\n\n" +
            "Le soir, quand ils rentrent à pied parce que les zémidjans ont augmenté, {amour} demande, sans regarder :\n\n" +
            "« Ça te dérange, que tout le monde sache ? »\n\n" +
            "« Pourquoi ça me dérangerait ? »\n\n" +
            "« Parce que le jour où ça se gâte, tout le monde saura aussi. »\n\n" +
            "{prenom} rit. C'est la seule chose à faire quand on entend une phrase pareille et qu'on n'a pas envie de l'entendre.\n\n" +
            "« Ça ne va pas se gâter. »\n\n" +
            "« D'accord », dit {amour}.",
          prudence:
            "{prenom} a pris son temps.\n\n" +
            "Des messages jusqu'à deux heures du matin. Des « tu dors ? » auxquels on répond toujours non. Des appels qui commencent par « je te dérange ? » et qui durent une heure quarante.\n\n" +
            "Trois semaines, et personne ne sait rien.\n\n" +
            "Ils ne se voient pas au maquis du carrefour, mais dans celui de Godomey, où personne ne connaît personne. Ils n'arrivent jamais ensemble. Ils repartent à dix minutes d'intervalle. C'est ridicule et ils le savent tous les deux.\n\n" +
            "« On dirait deux voleurs », dit {amour} un soir, dans la voiture arrêtée en bas de chez {prenom}, moteur coupé.\n\n" +
            "« Deux voleurs de quoi ? »\n\n" +
            "« De temps. »\n\n" +
            "Le silence, dans une voiture à l'arrêt, ça ne ressemble à aucun autre silence.\n\n" +
            "« Ça te gêne ? » demande {prenom}.\n\n" +
            "« Non. Ça me plaît. C'est ça qui me gêne. »\n\n" +
            "Rachida, elle, ne sait rien. Elle appelle un samedi.\n\n" +
            "« Tu fais quoi ? »\n\n" +
            "« Rien. Je suis à la maison. »\n\n" +
            "« Depuis trois semaines tu es à la maison. Tu es devenu quoi, un fonctionnaire à la retraite ? »\n\n" +
            "« Je me repose, Rachida. »\n\n" +
            "« Mmh. »\n\n" +
            "Ce « mmh »-là, {prenom} l'a déjà entendu. Il ne veut pas dire d'accord. Il veut dire : je note, et je reviendrai.\n\n" +
            "Et le pire, c'est que c'est bon. C'est exactement ça qui rend la chose si bonne. Une histoire que personne ne commente, que personne ne juge, que personne ne compare à rien. Une histoire qui n'appartient qu'à deux personnes.\n\n" +
            "Un soir, {amour} pose la question, comme ça, en cherchant les clés :\n\n" +
            "« Et si on arrêtait de se cacher ? »\n\n" +
            "{prenom} met trois secondes de trop à répondre.\n\n" +
            "« On se cache pas. On prend notre temps. »\n\n" +
            "« C'est ce que je dis. »\n\n" +
            "{amour} trouve les clés, ouvre la portière, et n'en reparle plus.",
        },
      },
      suivant: "dimanche",
    },
    {
      id: "dimanche",
      titre: "Le dimanche de trop",
      chapitre: 2,
      episode: 5,
      texte:
        "Un dimanche, après la messe de dix heures, {amour} appelle.\n\n" +
        "« Ma mère fait à manger aujourd'hui. »\n\n" +
        "« D'accord. »\n\n" +
        "« Non, tu n'as pas compris. Ma mère fait à manger, et elle a demandé pour combien de personnes. »\n\n" +
        "{prenom} s'assoit sur le bord du lit.\n\n" +
        "Chez nous, ce n'est pas une invitation à déjeuner. C'est un dossier qui monte d'un cran. On ne va pas manger chez la mère de quelqu'un par hasard, et on ne repart jamais de chez elle sans que le quartier entier soit au courant avant le soir.\n\n" +
        "« Elle a demandé, ou tu as proposé ? »\n\n" +
        "« Elle a demandé. »\n\n" +
        "« Et tu as dit quoi ? »\n\n" +
        "« J'ai dit que j'allais appeler. »\n\n" +
        "Le riz est trop bon, ce qui est toujours mauvais signe : ça veut dire qu'on a cuisiné pour impressionner. La mère de {amour} pose les questions dans l'ordre. D'où viennent tes parents. Tu travailles dans quoi. Tu comptes rester à Cotonou.\n\n" +
        "Puis, en débarrassant, sans prévenir :\n\n" +
        "« Mon enfant a un bon cœur. Un peu trop bon, même. »\n\n" +
        "« Maman », dit {amour} depuis la cuisine.\n\n" +
        "« Je discute. »\n\n" +
        "Elle essuie une assiette. Elle prend son temps.\n\n" +
        "« Tu sais ce que je dis toujours ? Quand quelqu'un est gentil avec tout le monde, il faut regarder deux fois avec qui il est le plus gentil. »\n\n" +
        "« Maman ! »\n\n" +
        "« Quoi ? Je donne un conseil de vieille. Ça ne coûte rien. »\n\n" +
        "Sur le chemin du retour, {amour} conduit sans rien dire pendant un kilomètre.\n\n" +
        "« Ma mère parle beaucoup. »\n\n" +
        "« Elle a l'air bien. »\n\n" +
        "« Elle a l'air bien parce qu'elle t'aime déjà. Tu ne l'as pas vue quand elle n'aime pas. »",
      question: "Que fait {prenom} de la phrase de la mère ?",
      /* Choix d'immersion : les deux options mènent au même nœud et ne posent
         aucune variable (SPEC.md §3, N5). */
      choix: [
        { libelle: "En rire. C'est une mère, elle protège.", suivant: "installation" },
        { libelle: "La garder. Sans rien dire.", suivant: "installation" },
      ],
    },
    {
      id: "installation",
      titre: "Ce qui devient normal",
      chapitre: 2,
      episode: 6,
      texte:
        "Il y a un moment, dans une histoire, où on arrête de compter les jours.\n\n" +
        "Une brosse à dents reste. Puis un chargeur. Puis un pagne plié sur la chaise, dont personne ne parle et que personne ne range.\n\n" +
        "{prenom} connaît maintenant l'ordre des choses. {amour} se réveille avant le réveil et laisse le téléphone sonner quand même. {amour} met deux cuillères de sucre, jamais une, jamais trois. {amour} ne supporte pas qu'on parle pendant le journal de vingt heures.\n\n" +
        "Le quartier aussi s'est habitué. La vendeuse du coin met deux sachets sans qu'on demande. Le zémidjan du carrefour appelle {prenom} par son prénom.\n\n" +
        "Un soir, coupure de courant. Tout le quartier dans le noir d'un coup, et cette seconde de silence complet avant que les groupes électrogènes se mettent à tousser partout.\n\n" +
        "Ils sont sur le balcon, assis par terre, dos au mur.\n\n" +
        "« Tu vois, dit {amour}, c'est le seul moment où on voit les étoiles à Cotonou. »\n\n" +
        "« Il faut qu'il y ait une panne pour voir quelque chose. »\n\n" +
        "« Exactement. »\n\n" +
        "{amour} laisse passer un temps.\n\n" +
        "« Tu ne trouves pas que ça va trop bien ? »\n\n" +
        "« Comment ça, trop bien ? »\n\n" +
        "« Je ne sais pas. Depuis que je te connais, il ne m'est rien arrivé de mauvais. Ça ne m'était jamais arrivé. »\n\n" +
        "{prenom} tourne la tête. Dans le noir, on ne voit qu'une silhouette.\n\n" +
        "« Et c'est un problème ? »\n\n" +
        "« Non. Mais quand ça va bien longtemps, moi j'attends. »\n\n" +
        "« Tu attends quoi ? »\n\n" +
        "« La facture. Il y a toujours une facture. »\n\n" +
        "Le courant revient. Le ventilateur repart, la télé des voisins hurle, les étoiles disparaissent d'un coup comme si on les avait débranchées.\n\n" +
        "{amour} se lève, tend la main.\n\n" +
        "« Viens. Il fait frais dedans maintenant. »",
      suivant: "signal",
    },
    {
      id: "signal",
      titre: "Le prénom sur l'écran",
      chapitre: 3,
      episode: 7,
      tirage: "doute",
      texte: {
        selon: "doute",
        cas: {
          oui:
            "C'est un mardi. Rien du tout, un mardi.\n\n" +
            "Ils sont chez {amour}. La télé est allumée sur une série que personne ne regarde. Le téléphone est posé sur la table basse, face contre bois.\n\n" +
            "Il vibre.\n\n" +
            "{amour} ne bouge pas.\n\n" +
            "Il vibre encore. Deux fois. Trois fois. Ce n'est pas un message : c'est un appel. Un appel qui insiste.\n\n" +
            "« Tu ne réponds pas ? »\n\n" +
            "« C'est rien. »\n\n" +
            "Ça s'arrête. Ça repart dans la seconde. Quatre fois, cinq fois, six fois.\n\n" +
            "{prenom} ne cherchait rien. {prenom} allait prendre la télécommande, c'est tout. Et l'écran s'allume tout seul, juste là, à trente centimètres.\n\n" +
            "Un prénom.\n\n" +
            "L'appel tombe. Le prénom revient. Il tombe. Il revient.\n\n" +
            "{amour} se penche, retourne le téléphone contre la table, l'air de rien.\n\n" +
            "« C'est le boulot. »\n\n" +
            "Il est vingt-trois heures dix.\n\n" +
            "« Ah bon. »\n\n" +
            "« Il y a un dossier à rendre demain. Ils paniquent. »\n\n" +
            "« D'accord. »\n\n" +
            "{prenom} regarde la série. {prenom} ne voit rien de la série.\n\n" +
            "Il y a une chose bizarre avec les mensonges : ce n'est pas le mensonge qui prévient, c'est le corps. La façon dont {amour} se penche trop vite pour retourner un téléphone. La façon dont la phrase est sortie déjà prête, comme une phrase qu'on a répétée.\n\n" +
            "« Tu veux que je te laisse travailler ? »\n\n" +
            "« Non. Reste. »\n\n" +
            "Ce « reste » est dit trop fort.\n\n" +
            "Plus tard, dans le noir, le téléphone vibre encore une fois, une seule, contre le bois. {amour} respire comme quelqu'un qui dort. Trop régulièrement pour quelqu'un qui dort vraiment.\n\n" +
            "{prenom} fixe le plafond jusqu'à trois heures du matin, et se répète la même phrase, en boucle :\n\n" +
            "« C'est le boulot. C'est le boulot. C'est le boulot. »",
          non:
            "Les semaines passent, et rien ne cloche. Vraiment rien.\n\n" +
            "{amour} appelle le matin. Écrit à midi. Passe le soir sans prévenir avec des sachets d'eau et des bananes, parce que « tu ne manges pas quand tu travailles ».\n\n" +
            "Le téléphone de {amour} traîne partout. Sur la table, sur le lit, sur le rebord du lavabo. Écran en l'air, jamais retourné. Une fois, {amour} le laisse même sur le canapé et part acheter du crédit, et il reste là quinze minutes, à vibrer pour un groupe WhatsApp de la famille.\n\n" +
            "{prenom} n'y touche pas. Il n'y a rien à toucher.\n\n" +
            "Un vendredi, Rachida appelle.\n\n" +
            "« Tu vis avec la personne, maintenant ? »\n\n" +
            "« On ne vit pas ensemble. »\n\n" +
            "« Mmh. Et ça va ? »\n\n" +
            "« Ça va. »\n\n" +
            "« Ça va comment ? »\n\n" +
            "« Rachida, ça va bien. »\n\n" +
            "Il y a un silence au téléphone. Rachida n'est pas quelqu'un qui fait des silences.\n\n" +
            "« Bon », dit-elle enfin. « Tant mieux. »\n\n" +
            "Le dimanche suivant, {amour} présente {prenom} à la grande sœur, aux cousins, à toute la maison, un après-midi entier, sans que ce soit préparé.\n\n" +
            "Sur le chemin, {prenom} regarde la route et fait un constat que personne n'a envie de faire à voix haute :\n\n" +
            "{prenom} n'a jamais été aussi tranquille dans une histoire. Jamais. Pas une fois en dix ans.\n\n" +
            "Et cette tranquillité-là, au lieu de reposer, occupe la tête. Elle tourne le soir. Elle réveille la nuit.\n\n" +
            "« Tu dors pas ? » demande {amour} dans le noir.\n\n" +
            "« Si si. »\n\n" +
            "« Tu penses à quoi ? »\n\n" +
            "« À rien. »\n\n" +
            "C'est peut-être ça, le problème.",
        },
      },
      suivant: "lendemain",
    },
    {
      id: "lendemain",
      titre: "Le lendemain",
      chapitre: 3,
      episode: 8,
      texte: {
        selon: "doute",
        cas: {
          oui:
            "Le lendemain matin, {amour} fait comme si de rien n'était. Café, deux sucres, journal de sept heures.\n\n" +
            "« Tu as fini ton dossier ? »\n\n" +
            "« Quel dossier ? »\n\n" +
            "Une seconde. Une seule.\n\n" +
            "« Ah, oui. Oui. C'est bon. »\n\n" +
            "Voilà. C'est tout. C'est une seconde de trop et un « quel dossier » de trop, et à partir de ce matin-là quelque chose ne se referme plus.\n\n" +
            "{prenom} part travailler. Et toute la journée, la tête fait ce qu'elle fait toujours dans ces cas-là : elle recompte.\n\n" +
            "Le samedi où {amour} devait passer et n'est pas passé. Les deux heures sans réponse un dimanche après-midi. Le « je suis avec un ami » dit trop précisément, alors que d'habitude on dit juste « je suis dehors ». La fois où le téléphone était en mode avion et que {amour} a dit « ah bon ? » sans le regarder.\n\n" +
            "Pris un par un, ce n'est rien. Chaque élément se défend. C'est ça qui rend la chose insupportable.\n\n" +
            "Le soir, {prenom} essaie une phrase, préparée toute l'après-midi, lancée le plus légèrement possible :\n\n" +
            "« Au fait, c'était qui hier soir ? »\n\n" +
            "{amour} ne lève pas les yeux de l'assiette.\n\n" +
            "« Je te l'ai dit. Le boulot. »\n\n" +
            "« Un collègue ? »\n\n" +
            "« {prenom}. »\n\n" +
            "Le prénom, dit comme ça, sans rien autour, ferme la conversation mieux qu'une porte.\n\n" +
            "« Je demande, c'est tout. »\n\n" +
            "« Tu ne demandes pas. Tu vérifies. Ce n'est pas pareil. »\n\n" +
            "Et le pire, c'est que c'est vrai.\n\n" +
            "{prenom} s'excuse. {prenom} s'excuse vraiment, avec cette honte particulière de celui qui se sent petit d'avoir posé une question normale.\n\n" +
            "La soirée reprend. Ils rient même, à un moment.\n\n" +
            "Mais quand {amour} va prendre sa douche, le téléphone part avec, dans la salle de bain.\n\n" +
            "Ça n'était jamais arrivé.",
          non:
            "Il n'y a pas de lendemain particulier. C'est ça, la vérité : il ne se passe rien.\n\n" +
            "Les jours s'empilent, tranquilles, et {prenom} finit par lâcher prise. On ne peut pas se méfier indéfiniment de quelqu'un qui ne donne aucune raison de se méfier. À un moment, on baisse les bras et on accepte d'être [heureux/heureuse].\n\n" +
            "{amour} laisse une clé un mardi soir, posée sur la table, sans discours.\n\n" +
            "« C'est pour quoi ? »\n\n" +
            "« Pour que tu arrêtes de m'attendre en bas quand je suis en retard. »\n\n" +
            "« C'est une clé. »\n\n" +
            "« Oui. C'est une clé. »\n\n" +
            "Ils en parlent le dimanche au maquis avec Gildas, qui trouve ça très drôle.\n\n" +
            "« Une clé. En quatre mois. »\n\n" +
            "« Et alors ? »\n\n" +
            "« Rien, rien. Moi j'ai un fils et je n'ai pas la clé. Continue. »\n\n" +
            "{amour} revient avec les brochettes, en pose une devant {prenom}, se rassoit.\n\n" +
            "« Vous parlez de quoi ? »\n\n" +
            "« De rien », dit Gildas. « De la vie. »\n\n" +
            "Sur la route du retour, il pleut. Cette pluie de Cotonou qui tombe d'un coup et transforme la rue en rivière en quatre minutes. Ils s'abritent sous une devanture avec six autres personnes, serrés, à regarder l'eau monter.\n\n" +
            "« Je suis bien », dit {amour}. « Je le dis parce que je ne le dis jamais. »\n\n" +
            "{prenom} ne répond pas. {prenom} n'a pas besoin de répondre.\n\n" +
            "Il y a des soirs comme ça où on se dit qu'on a de la chance, et où on a l'imprudence de se le dire à voix haute dans sa tête.\n\n" +
            "Personne ne se doute de rien. Personne ne peut se douter de rien.\n\n" +
            "Il n'y a rien à voir.",
        },
      },
      suivant: "avertissement",
    },
    {
      id: "avertissement",
      titre: "Ouvre les yeux",
      chapitre: 4,
      episode: 9,
      texte:
        "Rachida a demandé à voir {prenom}. Pas au téléphone. En vrai.\n\n" +
        "Déjà, ça, ce n'est pas normal.\n\n" +
        "Rendez-vous à la buvette du carrefour — Rachida n'a jamais laissé personne choisir le lieu —, celle où on est mal assis et où on ne reste jamais longtemps. Rachida commande deux sucreries et n'y touche pas.\n\n" +
        "« Ça fait combien de temps maintenant ? »\n\n" +
        "« Quatre mois. »\n\n" +
        "« Quatre mois. »\n\n" +
        "Elle tourne la bouteille sur la table. Un tour. Deux tours.\n\n" +
        "« Rachida, dis ce que tu as à dire. »\n\n" +
        "« Je n'ai rien à dire. »\n\n" +
        "« Alors pourquoi tu m'as fait venir ? »\n\n" +
        "Elle lève enfin les yeux. Et {prenom} comprend, à cet instant, que Rachida n'est pas venue en amie qui taquine. Rachida est venue en amie qui a peur.\n\n" +
        "« Je ne vais rien te dire, parce que si je te dis quelque chose et que je me trompe, tu ne me le pardonneras jamais. Et si je te dis quelque chose et que j'ai raison, tu ne me le pardonneras pas non plus. C'est comme ça, ces affaires-là. »\n\n" +
        "« Rachida. »\n\n" +
        "« Non. Laisse-moi finir. »\n\n" +
        "Elle pose les deux mains à plat sur la table.\n\n" +
        "« Je dis rien, hein. Je dis juste : ouvre les yeux. »\n\n" +
        "Un zémidjan passe et klaxonne pour rien. La vendeuse crie après un enfant. La vie continue autour, exactement comme avant, alors que quelque chose vient de se casser sur cette table.\n\n" +
        "« Tu as vu quelque chose ? »\n\n" +
        "« J'ai dit ce que j'avais à dire. »\n\n" +
        "« Rachida. Tu as vu quelque chose ? »\n\n" +
        "Elle prend son sac. Elle laisse un billet sous la bouteille alors qu'elle n'a rien bu.\n\n" +
        "« Je t'aime bien, {prenom}. C'est pour ça que je ne réponds pas. »\n\n" +
        "Et elle s'en va.",
      question: "Que fait {prenom} en rentrant ?",
      /* Choix d'immersion : les deux options mènent au même nœud et ne posent
         aucune variable (SPEC.md §3, N5). */
      choix: [
        { libelle: "Balayer. Faire confiance.", suivant: "revelation" },
        { libelle: "Poser des questions, mine de rien.", suivant: "revelation" },
      ],
    },
    {
      id: "revelation",
      titre: "Ce que tout le monde savait",
      chapitre: 4,
      episode: 10,
      texte: {
        selon: "doute",
        cas: {
          oui:
            "Le prénom sur l'écran avait un visage.\n\n" +
            "Ça arrive un jeudi, à quatorze heures, par une photo.\n\n" +
            "Une amie de Rachida — pas même une amie de {prenom}, une amie de Rachida — les voit sortir d'un maquis de Fidjrossè. En plein après-midi. Un mardi. Elle prend la photo avant même de réfléchir à pourquoi elle la prend.\n\n" +
            "La photo est mauvaise. Floue, prise de loin, à travers un pare-brise. On voit une main dans le dos de quelqu'un. C'est tout. Ce n'est rien.\n\n" +
            "Sauf que sur cette photo floue, {prenom} reconnaît la chemise. Celle du mardi. Celle du « je suis en réunion jusqu'à seize heures ».\n\n" +
            "Et alors les langues se délient, comme toujours, toutes en même temps, comme si elles n'attendaient qu'un signal.\n\n" +
            "Gildas, au téléphone, la voix mal assurée : « Écoute, moi j'ai vu une fois, mais j'étais pas sûr, et je me suis dit que c'était pas à moi de... »\n\n" +
            "« Ça fait combien de temps que tu sais, Gildas ? »\n\n" +
            "« Attends, je savais pas vraiment... »\n\n" +
            "« Combien de temps. »\n\n" +
            "Un silence.\n\n" +
            "« Trois mois. Peut-être quatre. »\n\n" +
            "Tantine Véronique, elle, ne se cache même pas : « Mon enfant, je t'ai dit de faire attention. »\n\n" +
            "« Tantine, tu ne m'as jamais dit ça. »\n\n" +
            "« Je te l'ai dit avec les yeux. »\n\n" +
            "Six mois. En recoupant les dates, en remontant les messages, en additionnant les mardis : six mois. Ça a commencé avant même la maison de la mère. Avant le riz du dimanche. Avant la clé.\n\n" +
            "Six mois pendant lesquels {prenom} racontait cette histoire à qui voulait l'entendre.\n\n" +
            "Le plus dur n'est pas la trahison. Le plus dur, c'est le nombre.\n\n" +
            "Combien de personnes ont dit bonsoir à {prenom} en sachant ? Combien ont ri à table, ont partagé les brochettes, ont dit « vous formez un beau couple » avec la chose dans la bouche ?\n\n" +
            "Tout le monde savait.\n\n" +
            "Tout le monde. Sauf {prenom}.",
          non:
            "Ça se joue en onze secondes.\n\n" +
            "Un mercredi soir, chez {amour}. Une soirée comme les autres. {amour} est sous la douche, l'eau coule, la radio marche dans la cuisine.\n\n" +
            "Le téléphone est sur le lit. Il s'allume parce qu'un message arrive, et il reste allumé parce qu'un deuxième arrive derrière.\n\n" +
            "{prenom} n'a pas déverrouillé. {prenom} n'a pas cherché. {prenom} n'a même pas tendu la main.\n\n" +
            "Les deux messages tiennent sur l'écran de veille. Trois lignes.\n\n" +
            "Trois lignes ont suffi.\n\n" +
            "Il n'y a pas de prénom en haut, juste une lettre. Il n'y a pas de photo. Il n'y a rien à interpréter non plus : ce sont trois lignes qui ne peuvent pas vouloir dire autre chose, et qui parlent d'un endroit et d'une heure, et de la semaine dernière.\n\n" +
            "L'eau s'arrête dans la salle de bain.\n\n" +
            "{prenom} ne bouge pas du lit, et pendant ces quelques secondes-là il se passe une chose étrange : la tête cherche encore. Elle cherche une version, n'importe laquelle, qui rendrait ces trois lignes acceptables.\n\n" +
            "Elle ne trouve pas. Elle ne trouvera pas.\n\n" +
            "Il n'y avait rien eu. Aucun signe. Pas un retard suspect, pas un téléphone retourné, pas une phrase de travers en quatre mois. Rien qu'une personne présente, tous les jours, à l'heure.\n\n" +
            "C'est ça qui glace : {prenom} n'a rien raté. Il n'y avait rien à rater.\n\n" +
            "Plus tard, Rachida dira au téléphone, très bas :\n\n" +
            "« Moi je ne savais rien non plus. Je le sentais, c'est tout. »\n\n" +
            "« Tu sentais quoi ? »\n\n" +
            "« Que c'était trop propre. »\n\n" +
            "La porte de la salle de bain s'ouvre.",
        },
      },
      suivant: "la-nuit",
    },
    {
      id: "la-nuit",
      titre: "La nuit d'avant",
      chapitre: 5,
      episode: 11,
      texte:
        "Cette nuit-là, {prenom} ne dort pas.\n\n" +
        "Ce n'est pas la nuit blanche de quelqu'un qui pleure. C'est l'autre nuit blanche : celle où on reste dans le noir, très calme, et où la tête travaille toute seule.\n\n" +
        "Elle rejoue tout. Elle a le temps.\n\n" +
        "Le mariage dans la cour. Les trois mètres. La bouteille sur la glacière, le numéro tapé, tout ce qui semblait être un début et qui était peut-être déjà autre chose.\n\n" +
        "« Quand quelqu'un est gentil avec tout le monde, il faut regarder deux fois avec qui il est le plus gentil. »\n\n" +
        "Elle savait, la mère. Ou elle se doutait. C'est pour ça qu'elle a parlé en essuyant les assiettes, sans regarder personne.\n\n" +
        "À trois heures du matin, {prenom} écrit un message de deux cents mots. Le relit. L'efface.\n\n" +
        "À quatre heures, un message de quatre mots. Le relit. L'efface aussi.\n\n" +
        "À cinq heures, l'appel à Rachida.\n\n" +
        "« Tu sais quelle heure il est ? »\n\n" +
        "« Oui. »\n\n" +
        "« Bon. Je t'écoute. »\n\n" +
        "{prenom} raconte tout. Rachida ne coupe pas une seule fois, ce qui, chez elle, est un exploit.\n\n" +
        "À la fin, elle demande :\n\n" +
        "« Tu veux mon avis ou tu veux que je t'écoute ? »\n\n" +
        "« Je ne sais pas. »\n\n" +
        "« Alors je t'écoute. »\n\n" +
        "Et elle reste en ligne. Quarante minutes, sans rien dire. On entend juste sa respiration et un coq quelque part chez elle.\n\n" +
        "Le jour se lève sur Cotonou vers six heures. La ville démarre d'un coup, comme toujours : les klaxons, les balais dans les cours, la radio du voisin.\n\n" +
        "À sept heures, {amour} appelle. {prenom} ne répond pas.\n\n" +
        "À sept heures dix, un message : « On peut parler ? »\n\n" +
        "À sept heures onze, {prenom} répond deux mots.\n\n" +
        "« Ce soir. »",
      suivant: "confrontation",
    },
    {
      id: "confrontation",
      titre: "Plus rien à expliquer",
      chapitre: 5,
      episode: 12,
      texte:
        "{amour} arrive à dix-neuf heures. Pas en retard. Pour une fois.\n\n" +
        "Ils restent debout dans le salon, tous les deux, parce que s'asseoir voudrait dire que la conversation va durer.\n\n" +
        "{prenom} pose le téléphone sur la table, écran vers le haut.\n\n" +
        "{amour} regarde le téléphone. Puis regarde {prenom}. Puis regarde par terre.\n\n" +
        "« Tu ne dis rien ? »\n\n" +
        "« Je ne sais pas quoi dire. »\n\n" +
        "« Essaie quand même. »\n\n" +
        "« Ça n'a jamais été contre toi. »\n\n" +
        "{prenom} rit. Un rire court, un rire qui ne fait rire personne.\n\n" +
        "« Contre moi. Bien sûr. Ça n'a jamais été contre moi. »\n\n" +
        "« {prenom}... »\n\n" +
        "« Combien de fois tu as été dans cette pièce en revenant de là-bas ? »\n\n" +
        "Pas de réponse.\n\n" +
        "« Combien de fois tu as mangé ici, dormi ici, en revenant de là-bas ? »\n\n" +
        "Pas de réponse.\n\n" +
        "« Le dimanche chez ta mère. C'était après, ou avant ? »\n\n" +
        "{amour} ouvre la bouche. La referme.\n\n" +
        "Et c'est ce moment-là, exactement ce moment-là, qui décide de tout. Pas la trahison : le silence après la question. Parce qu'une explication, même mauvaise, ça se discute. Le silence, non.\n\n" +
        "« Tu veux que je parte ? » demande enfin {amour}.\n\n" +
        "« Je veux que tu répondes. »\n\n" +
        "« Je n'ai pas de réponse qui va te faire du bien. »\n\n" +
        "« Alors donne-moi celle qui est vraie. »\n\n" +
        "{amour} relève la tête. Et ce qui sort, à ce moment-là, sort sans préparation, ce qui est la première chose vraie de la soirée :\n\n" +
        "« Je n'ai pas su choisir. Voilà. Je n'ai pas su. »\n\n" +
        "Le ventilateur tourne. Dehors, quelqu'un vend des œufs en criant.\n\n" +
        "Il n'y a plus rien à expliquer.\n\n" +
        "Il n'y a plus qu'à décider.",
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
        "{prenom} a dit oui. Pas ce soir-là : trois jours plus tard, un dimanche, après une semaine de silence.\n\n" +
        "Et comme tout le reste de cette histoire, ça s'est su avant même d'être décidé.\n\n" +
        "Ils sont retournés au maquis du carrefour, la même table, les mêmes brochettes. Le serveur n'a pas posé de question. Gildas non plus, ce qui lui a demandé un effort visible.\n\n" +
        "Tantine Véronique, elle, a dit ce qu'elle pensait, parce qu'elle dit toujours ce qu'elle pense.\n\n" +
        "« Tu es [fou/folle]. »\n\n" +
        "« Peut-être, Tantine. »\n\n" +
        "« Non, pas peut-être. »\n\n" +
        "Certains ont dit que {prenom} était [fou/folle]. D'autres n'ont rien dit du tout, ce qui était pire.\n\n" +
        "{prenom} a choisi de ne pas écouter, et de recommencer devant tout le monde, exactement comme tout avait commencé : au vu et au su du quartier entier.",
      morale:
        "{prenom} a tout vécu devant les autres, y compris ça. Recommencer, c'est encore une façon d'y croire.",
    },
    {
      id: "charme_serein_rupture",
      titre: "Le prix de la confiance",
      texte:
        "{prenom} est [parti/partie] le soir même. Pas de valise, pas de cris. Les clés posées sur la table, la porte tirée doucement.\n\n" +
        "« On peut en parler demain ? » a demandé {amour} dans le couloir.\n\n" +
        "« Il n'y a pas de demain. »\n\n" +
        "Le quartier, qui les avait vus arriver ensemble à toutes les fêtes, les a vus s'éviter aux suivantes. Un baptême où l'un vient à quatorze heures et l'autre à seize. Un mariage où deux tables restent à distance.\n\n" +
        "Personne ne pose de questions. On regarde, c'est tout. Ici, on n'a jamais eu besoin qu'on explique.\n\n" +
        "Gildas a essayé une fois, une seule : « Tu ne veux pas juste écouter ? »\n\n" +
        "« J'ai écouté. C'est ça le problème. »\n\n" +
        "Quatre mois plus tard, {prenom} est [repassé/repassée] devant la cour du mariage. Les bâches n'y étaient plus. C'était une cour normale, avec du linge qui séchait.",
      morale:
        "Aimer fort et vite, ça ne protège de rien. {prenom} l'a appris en une soirée.",
    },
    {
      id: "charme_doute_pardon",
      titre: "Le pardon devant tout le monde",
      texte:
        "{prenom} a pardonné. Publiquement, comme tout le reste.\n\n" +
        "Il a fallu le dire à Gildas, qui savait. À Tantine Véronique, qui savait aussi. À Rachida, qui n'a pas répondu au message pendant deux jours, puis a écrit une seule ligne : « C'est ta vie. Je suis là. »\n\n" +
        "Les choses ont repris. Presque comme avant.\n\n" +
        "Presque, parce qu'il y a maintenant un détail que personne ne commente : quand le téléphone de {amour} vibre à table, il y a un silence de deux secondes dans la pièce. Deux secondes exactement. Le temps que tout le monde regarde ailleurs.\n\n" +
        "« Tu veux voir ? » dit {amour}, chaque fois, en tendant l'écran.\n\n" +
        "« Non. »\n\n" +
        "Et {prenom} ne regarde pas. Jamais. C'est devenu une discipline.\n\n" +
        "Mais {prenom} a compté les secondes, une fois. Deux. C'est tout ce qu'il reste de six mois de mensonges : deux secondes de silence, et personne pour les commenter.",
      morale:
        "{prenom} pardonne. Le quartier jugera, comme toujours. Mais le doute, lui, ne repart jamais vraiment.",
    },
    {
      id: "charme_doute_rupture",
      titre: "La rupture au grand jour",
      texte:
        "{prenom} avait vu le prénom sur l'écran des semaines plus tôt. La suite n'était qu'une question de date.\n\n" +
        "C'est peut-être pour ça que la rupture a été si brève. Pas de cris, pas de vaisselle cassée, pas de nuit à discuter. Six minutes, montre en main.\n\n" +
        "« Tu ne veux vraiment pas qu'on essaie ? »\n\n" +
        "« J'ai essayé pendant six mois. J'étais juste [seul/seule] à essayer. »\n\n" +
        "En sortant, {prenom} a marché jusqu'au carrefour sans prendre de zémidjan. La rue sentait le poisson braisé et l'essence. Quelqu'un passait une chanson trop fort dans une boutique.\n\n" +
        "Et {prenom} a respiré un grand coup, un vrai, jusqu'en bas des poumons.\n\n" +
        "Ça faisait des semaines que ça n'était pas arrivé.\n\n" +
        "Le quartier a su avant le lendemain midi. Tant mieux : ça a évité d'avoir à le raconter.",
      morale:
        "{prenom} avait vu venir la trahison et n'a pas fait semblant. La rupture est nette. Presque libératrice.",
    },
    {
      id: "prudence_serein_pardon",
      titre: "Recommencer en silence",
      texte:
        "Personne n'a jamais rien su de cette histoire. Personne ne saura non plus qu'elle a failli s'arrêter.\n\n" +
        "{prenom} a pardonné un mardi soir, sans témoin, comme tout le reste. Il n'y a eu ni annonce, ni réconciliation devant qui que ce soit, ni dimanche chez la mère pour marquer le coup.\n\n" +
        "Il y a eu une phrase, dans une voiture garée en bas, moteur coupé.\n\n" +
        "« Une fois. Une seule. Tu m'entends ? »\n\n" +
        "« Je t'entends. »\n\n" +
        "Rachida a demandé, des semaines plus tard : « Il s'est passé un truc, non ? »\n\n" +
        "« Non. »\n\n" +
        "« Mmh. »\n\n" +
        "Ils ont continué. Discrètement, comme ils avaient commencé.\n\n" +
        "Et si un jour ça se casse pour de bon, personne ne le saura non plus.",
      morale:
        "{prenom} a construit cette histoire loin des regards. {prenom} la répare de la même façon, sans rien demander à personne.",
    },
    {
      id: "prudence_serein_rupture",
      titre: "Le calme d'après",
      texte:
        "{prenom} n'a pas crié. {prenom} a juste cessé de répondre.\n\n" +
        "Le premier jour, {amour} a appelé quatre fois. Le deuxième, deux fois. Le troisième, une seule, et le message est resté sans réponse comme les autres.\n\n" +
        "Trois jours, puis une semaine, puis plus rien.\n\n" +
        "Il n'y a eu personne à prévenir. Pas de famille à décevoir, pas d'amis à rassurer, pas de quartier à affronter. Personne ne savait qu'il y avait quelque chose, donc personne n'a rien vu s'arrêter.\n\n" +
        "Rachida a seulement remarqué que {prenom} sortait à nouveau le samedi.\n\n" +
        "« Tu es [guéri/guérie] de ta fatigue ? »\n\n" +
        "« Complètement. »\n\n" +
        "« Bon. »\n\n" +
        "Elle n'a pas insisté. Elle n'insiste jamais quand elle sent que ce n'est pas le moment.\n\n" +
        "Un mois plus tard, {prenom} a supprimé la conversation. Deux mille messages, quatre mois, deux heures du matin cent fois. Un appui long, une confirmation, et c'était fini.",
      morale:
        "Personne ne savait pour eux. Personne ne saura pour la rupture. {prenom} referme l'histoire comme {prenom} l'avait ouverte : en silence.",
    },
    {
      id: "prudence_doute_pardon",
      titre: "Le doute qu'on garde pour soi",
      texte:
        "{prenom} n'en a parlé à personne. Pas même à Rachida, qui avait pourtant prévenu, et qui aurait été en droit de demander des comptes.\n\n" +
        "Ils sont restés ensemble. De l'extérieur, rien n'a changé — parce que de l'extérieur, il n'y avait jamais rien eu à voir.\n\n" +
        "Ce qui a changé tient dans très peu de choses.\n\n" +
        "{prenom} regarde l'heure quand {amour} rentre tard. Pas ostensiblement. Juste un coup d'œil, en tournant la tête vers l'horloge de la cuisine.\n\n" +
        "{prenom} sait maintenant combien de temps il faut pour venir de Fidjrossè un mardi soir. Quarante minutes. Cinquante s'il pleut.\n\n" +
        "« Tu comptes ? » a demandé {amour}, une fois.\n\n" +
        "« Non. »\n\n" +
        "C'était un mensonge, et les deux le savaient, et aucun des deux n'est allé plus loin.\n\n" +
        "C'est tout. C'est déjà beaucoup.",
      morale:
        "{prenom} pardonne en silence, comme {prenom} a aimé : sans témoin. Le doute reste, lui aussi, sans témoin.",
    },
    {
      id: "prudence_doute_rupture",
      titre: "La sortie discrète",
      texte:
        "{prenom} a rendu ce qu'il y avait à rendre. La clé, dans une enveloppe, déposée chez la voisine du bas.\n\n" +
        "{prenom} a effacé ce qu'il y avait à effacer. Les photos qui n'avaient jamais été postées nulle part. Les vocaux de deux minutes. La conversation entière.\n\n" +
        "Et c'était fini.\n\n" +
        "Rachida a compris toute seule, un samedi, à un détail de rien : {prenom} avait laissé son téléphone face contre table pendant tout le repas, sans le retourner une seule fois.\n\n" +
        "Elle n'a rien dit. Elle a juste commandé une deuxième sucrerie et parlé d'autre chose pendant une heure.\n\n" +
        "Personne d'autre n'a rien remarqué, parce qu'il n'y avait jamais rien eu à remarquer.\n\n" +
        "Six mois d'histoire, quatre mois de mensonge, et pas une seule personne à qui l'expliquer.",
      morale:
        "{prenom} n'avait rien dit à personne. Il n'y a donc rien à expliquer. C'est ce qui rend la rupture si simple.",
    },
  ],
};
