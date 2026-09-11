import type { Noeud } from "@/types/narration";

/* Chapitres 3 a 7 : ecrits, relus, testes — et volontairement absents du bundle
   de l'application tant que `livraison.chapitres` ne les couvre pas.

   Pourquoi un fichier separe plutot qu'un simple champ dans la categorie :
   un tableau de donnees ne se secoue pas a la compilation. Laisser ces dix-huit
   episodes dans le fichier principal les envoyait sur le reseau de chaque
   lecteur, dans les deux genres, pour ne jamais etre affiches — vingt-deux
   kilo-octets factures a une connexion 3G pour rien (SPEC.md §2).

   PUBLIER UN CHAPITRE se fait donc en deux gestes qui vont ensemble :
   deplacer son bloc de noeuds vers contenu/le-poids-d-un-mariage.ts, et
   augmenter `livraison` des deux nombres. Un seul des deux, et le test
   « le récit n'aboutit pas à une fin » ou « annonce autant d'épisodes »
   tombe immediatement. */

export const chapitresSuivants: Noeud[] = [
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
    {
      id: "quatre-mois",
      titre: "Quatre mois",
      chapitre: 4,
      episode: 13,
      texte: {
        selon: "genre",
        cas: {
          f:
            "Quatre mois ont passé depuis le soir où {amour} m'a demandé de lui faire confiance.\n\n" +
            "Et aujourd'hui, je ne sais toujours pas quoi penser de lui.\n\n" +
            "Il a changé le code de son téléphone. Je n'ai plus aucun moyen de savoir ce qui se passe dehors. Alors je me contente de ses paroles. Enfin, j'essaie.\n\n" +
            "Le matin il part. Le soir il rentre tard. Vingt et une heures, vingt-deux, parfois vingt-trois. Il ne mange presque plus à la maison.\n\n" +
            "Au début de notre mariage, il finissait à dix-neuf heures. À vingt heures il était là. Je ne sais même plus à quel moment ça a changé. Peut-être qu'il y a des années. Et le pire, c'est que je n'ai jamais rien soupçonné.\n\n" +
            "À chaque fois que je demandais, c'était les heures supplémentaires. Avant, je le croyais sans réfléchir. Maintenant j'ai du mal.\n\n" +
            "Je voudrais retrouver l'homme d'avant. Celui avec qui je sortais, celui qui avait envie de temps avec moi. Je ne me souviens même plus de la dernière fois où on a dîné dehors tous les deux.\n\n" +
            "Je crois qu'à la naissance du premier enfant, on a cessé d'être un couple. On est devenus des parents. Et moi, je suis devenue quelqu'un qui attend.\n\n" +
            "À la maison, il continue de me parler de mon poids.\n\n" +
            "{amour} : Arrête de manger le soir. Et mange moins dans la journée. Ton ventre grossit encore.\n\n" +
            "Alors je me prive. Je saute des repas. Je résiste.\n\n" +
            "Sauf que j'allaite encore. La petite a six mois et elle tète toujours. Certains jours mon corps réclame simplement à manger, et je culpabilise pour une banane.\n\n" +
            "Et quand il me voit manger, il me le rappelle.\n\n" +
            "Je ne veux plus qu'il me regarde comme quelqu'un qui ne lui plaît pas. Je veux juste retrouver la place que j'ai l'impression d'avoir perdue.\n\n" +
            "Parfois je me regarde dans le miroir et je me demande depuis quand je suis aussi dure avec moi-même.\n\n" +
            "Je ne cherche pas à être parfaite. Je voudrais juste me sentir aimée.\n\n" +
            "Il est parti depuis quelques heures. Demain c'est samedi, et pour une fois j'aimerais qu'on fasse quelque chose tous les deux. Un dîner. Une promenade. N'importe quoi.\n\n" +
            "Mais qui garde les enfants ?\n\n" +
            "Ma mère serait ravie. Sauf que {amour} ne veut plus qu'elle vienne. Il m'a dit que j'étais devenue paresseuse, que je courais toujours après l'aide de ma mère au lieu de m'occuper de mes propres enfants. Depuis, elle ne vient plus.\n\n" +
            "Bon. On sortira tous ensemble, alors. Les enfants aussi ont besoin de prendre l'air. Je souris toute seule en imaginant la journée.\n\n" +
            "On frappe à la porte.",
          h:
            "Quatre mois ont passé depuis le soir où {amour} m'a demandé de lui faire confiance.\n\n" +
            "Et aujourd'hui, je ne sais toujours pas quoi penser d'elle.\n\n" +
            "Elle a changé le code de son téléphone. Je n'ai plus aucun moyen de savoir ce qui se passe dehors. Alors je me contente de ses paroles. Enfin, j'essaie.\n\n" +
            "Le matin elle part. Le soir elle rentre tard. Vingt et une heures, vingt-deux, parfois vingt-trois. Elle ne mange presque plus à la maison.\n\n" +
            "Au début de notre mariage, elle finissait à dix-neuf heures. À vingt heures elle était là. Je ne sais même plus à quel moment ça a changé. Peut-être qu'il y a des années. Et le pire, c'est que je n'ai jamais rien soupçonné.\n\n" +
            "À chaque fois que je demandais, c'était les heures supplémentaires. Avant, je la croyais sans réfléchir. Maintenant j'ai du mal.\n\n" +
            "Je voudrais retrouver la femme d'avant. Celle avec qui je sortais, celle qui avait envie de temps avec moi. Je ne me souviens même plus de la dernière fois où on a dîné dehors tous les deux.\n\n" +
            "Je crois qu'à la naissance du premier enfant, on a cessé d'être un couple. On est devenus des parents. Et moi, je suis devenu quelqu'un qui attend.\n\n" +
            "À la maison, elle a changé une chose, une seule, et c'est celle qui compte.\n\n" +
            "Avant, il y avait une enveloppe dans le tiroir de la cuisine. Le marché, les couches, le taxi du pédiatre, je prenais dedans.\n\n" +
            "Maintenant, il faut demander.\n\n" +
            "{amour} : Tu as déjà pris vingt mille lundi. Pour quoi faire ?\n\n" +
            "Alors j'ai un carnet. Je note tout. Le jour, la somme, ce que j'en ai fait. Je le pose sur la table le soir comme un employé pose un rapport, et personne n'a jamais demandé que je fasse ça, c'est venu tout seul.\n\n" +
            "Et quand elle voit le carnet, elle sourit. Pas méchamment. C'est pire.\n\n" +
            "Je ne veux plus qu'elle me regarde comme une dépense. Je veux juste retrouver la place que j'ai l'impression d'avoir perdue.\n\n" +
            "Parfois je me regarde dans le miroir et je me demande depuis quand je demande la permission de vivre.\n\n" +
            "Je ne cherche pas à redevenir quelqu'un d'important. Je voudrais juste me sentir aimé.\n\n" +
            "Elle est partie depuis quelques heures. Demain c'est samedi, et pour une fois j'aimerais qu'on fasse quelque chose tous les deux. Un dîner. Une promenade. N'importe quoi.\n\n" +
            "Mais qui garde les enfants ?\n\n" +
            "Ma mère serait ravie. Sauf que {amour} ne veut plus qu'elle vienne. Elle m'a dit que j'étais devenu paresseux, que je courais toujours après l'aide de ma mère au lieu de m'occuper de mes propres enfants. Depuis, elle ne vient plus.\n\n" +
            "Bon. On sortira tous ensemble, alors. Les enfants aussi ont besoin de prendre l'air. Je souris tout seul en imaginant la journée.\n\n" +
            "On frappe à la porte.",
        },
      },
      suivant: "l-intruse",
    },
    {
      id: "l-intruse",
      titre: "Dans ma propre maison",
      chapitre: 4,
      episode: 14,
      texte: {
        selon: "posture",
        cas: {
          face:
            "J'ouvre. Quelqu'un que je n'ai jamais vu.\n\n" +
            "Moi : Bonsoir. Je peux vous aider ?\n\n" +
            "Pas de réponse. [Il pousse/Elle pousse] la porte et [il entre/elle entre].\n\n" +
            "Je reste figé[/e] deux secondes. [Il avance/Elle avance] dans mon salon et [il regarde/elle regarde] les murs, les meubles, le grand canapé, comme quelqu'un qui vérifie un inventaire.\n\n" +
            "Moi : Excusez-moi. Je ne vous ai pas demandé d'entrer.\n\n" +
            "[Il se retourne/Elle se retourne] lentement.\n\n" +
            "[Landry/Sarah] : Je n'ai pas besoin de ta permission pour entrer chez <mon futur mari/ma future femme>.\n\n" +
            "Mon cœur part. Je comprends tout de suite. C'est celle des trois qui sait.\n\n" +
            "[Landry/Sarah] : À la façon dont tu me regardes, j'ai l'impression que tu sais déjà qui je suis. L'autre nuit tu as décroché sans parler. Maintenant tu peux parler.\n\n" +
            "Je respire un grand coup.\n\n" +
            "Moi : Ah. C'était donc toi.\n\n" +
            "[Landry/Sarah] : [Landry/Sarah]. En personne.\n\n" +
            "Je [le/la] regarde de haut en bas. Et je souris.\n\n" +
            "Moi : Et moi qui pensais que c'était l'une des deux autres.\n\n" +
            "[Landry/Sarah] : Quelles autres ?\n\n" +
            "Moi : Ah. On ne t'a pas dit que vous étiez trois ?\n\n" +
            "Son visage change.\n\n" +
            "[Landry/Sarah] : Premièrement, ce n'est pas mon ex. Deuxièmement, bientôt, c'est toi qui dégages d'ici.\n\n" +
            "Moi : Donc vous êtes toujours ensemble.\n\n" +
            "[Landry/Sarah] : Qu'est-ce qui te fait croire le contraire ? Bientôt trois ans. On ne s'est jamais séparés une seule fois.\n\n" +
            "Je baisse les yeux une seconde.\n\n" +
            "Quelle idiote. J'ai cru à la promesse. J'ai cru au moment de faiblesse. Pendant que je sautais des repas pour lui plaire, il n'avait rien arrêté du tout.\n\n" +
            "[Landry/Sarah] : Tu as perdu ta langue ?\n\n" +
            "Moi : Non. Je réfléchissais.\n\n" +
            "Moi : Si tu réussis à me faire partir — ce qui n'arrivera pas — comment tu comptes chasser les deux autres ?\n\n" +
            "[Landry/Sarah] : Il n'y a personne d'autre que toi.\n\n" +
            "Moi : C'est ce qu'on t'a dit ?\n\n" +
            "[Landry/Sarah] : Bien sûr.\n\n" +
            "Moi : Et tu l'as cru.\n\n" +
            "Moi : Le soir où j'ai découvert, ce n'est pas toi seule que j'ai découverte. Vous êtes trois. Trois histoires. Et chacune se croit la seule.\n\n" +
            "[Landry/Sarah] : Tu mens.\n\n" +
            "Moi : Pourquoi je mentirais ? Pour te faire plaisir ?\n\n" +
            "Moi : Vous vous battez toutes pour quelqu'un qui raconte une version différente à chacune. Après trois ans, tu ne connais peut-être pas la personne que tu crois aimer.\n\n" +
            "[Landry/Sarah] : <Il m'aime/Elle m'aime>.\n\n" +
            "Moi : <Il me l'a dit/Elle me l'a dit> aussi. <Il sait/Elle sait> très bien dire à chacun ce qu'il a envie d'entendre.\n\n" +
            "[Landry/Sarah] : <Il va te quitter/Elle va te quitter>.\n\n" +
            "Moi : C'est ce qu'on te promet depuis trois ans. Je suis toujours là.\n\n" +
            "Je croise les bras.\n\n" +
            "Moi : Alors avant de venir chez moi réclamer une place, vérifie combien de personnes attendent derrière toi. Si on t'en a caché deux, qu'est-ce qui te dit qu'il n'y a pas une quatrième ?\n\n" +
            "[Il ne répond plus/Elle ne répond plus]. [Il me dévisage/Elle me dévisage] de la tête aux pieds. Puis un sourire méprisant.\n\n" +
            "[Landry/Sarah] : {amour} ne m'a pas menti à ton sujet, au moins. Tu es bien [devenu un bon à rien/devenue une grosse vache].\n\n" +
            "Ma main part avant ma pensée.\n\n" +
            "[Landry/Sarah] : Tu viens de me gifler ?\n\n" +
            "Moi : Oui. Et si tu veux rester debout, apprends à surveiller ta bouche.\n\n" +
            "[Landry/Sarah] : Tu es complètement [fou/folle] !\n\n" +
            "Moi : Fou ? Tu entres chez moi sans permission et tu insultes mon corps dans mon salon. Tu te prends pour qui ?\n\n" +
            "[Landry/Sarah] : Tu ne vaux rien à ses yeux. <Il reste/Elle reste> avec toi parce que tu lui fais ses enfants. C'est tout.\n\n" +
            "Deuxième gifle. Celle-là claque dans toute la pièce.\n\n" +
            "[Il me repousse/Elle me repousse]. Et là je perds complètement le contrôle.\n\n" +
            "Je ne sais pas raconter les trente secondes qui suivent. Je sais qu'à la fin, [il est/elle est] par terre, la lèvre ouverte, et que je [le/la] pousse vers la porte.\n\n" +
            "Moi : Sors de chez moi.\n\n" +
            "[Landry/Sarah] : {amour} finira par me choisir.\n\n" +
            "Moi : Alors attends qu'{amour} le fasse. Et la prochaine fois, viens avec une invitation.\n\n" +
            "Je claque la porte. Mes jambes tremblent.\n\n" +
            "Je viens de me battre dans mon salon. Je n'aurais jamais imaginé faire une chose pareille. Heureusement, les enfants dormaient.",
          silence:
            "J'ouvre. Quelqu'un que je n'ai jamais vu.\n\n" +
            "Moi : Bonsoir. Je peux vous aider ?\n\n" +
            "Pas de réponse. [Il pousse/Elle pousse] la porte et [il entre/elle entre].\n\n" +
            "Je reste figé[/e] deux secondes. [Il avance/Elle avance] dans mon salon et [il regarde/elle regarde] les murs, les meubles, le grand canapé, comme quelqu'un qui vérifie un inventaire.\n\n" +
            "Moi : Excusez-moi. Je ne vous ai pas demandé d'entrer.\n\n" +
            "[Il se retourne/Elle se retourne] lentement.\n\n" +
            "[Landry/Sarah] : Je n'ai pas besoin de ta permission pour entrer chez <mon futur mari/ma future femme>.\n\n" +
            "Mon cœur part. Je comprends tout de suite. C'est celle des trois qui sait.\n\n" +
            "Et je ne dis rien.\n\n" +
            "[Landry/Sarah] : L'autre nuit tu as décroché sans parler. Tu ne parles jamais, en fait ?\n\n" +
            "Je ne parle pas. Je referme la porte derrière [lui/elle], parce que la voisine passe dans la cour et que je ne veux pas que ça sorte d'ici.\n\n" +
            "C'est ça, ma vie maintenant. On m'insulte chez moi et ma première pensée, c'est le voisinage.\n\n" +
            "[Landry/Sarah] : Trois ans. Bientôt trois ans qu'on est ensemble, et pas une seule séparation. Tu le savais, ça ?\n\n" +
            "Non. Je ne le savais pas.\n\n" +
            "Quelle idiote. J'ai cru à la promesse. J'ai cru au moment de faiblesse. Pendant que je sautais des repas pour lui plaire, il n'avait rien arrêté du tout.\n\n" +
            "[Landry/Sarah] : {amour} m'a promis le mariage. Alors il va falloir que tu prennes tes dispositions.\n\n" +
            "Moi : Vous êtes trois.\n\n" +
            "Ça sort tout bas. Je ne suis même pas sûr[/e] de l'avoir dit à voix haute.\n\n" +
            "[Landry/Sarah] : Pardon ?\n\n" +
            "Moi : Vous êtes trois. J'ai vu les conversations. Toi, et deux autres qui ne savent même pas qu'{amour} est [marié/mariée].\n\n" +
            "[Landry/Sarah] : Tu mens.\n\n" +
            "Moi : Non.\n\n" +
            "Et je me tais de nouveau. Je regarde mes mains.\n\n" +
            "C'est peut-être ce silence qui [l'énerve/l'énerve] le plus. [Il me dévisage/Elle me dévisage] de la tête aux pieds, longuement, et finit par sourire.\n\n" +
            "[Landry/Sarah] : Maintenant je comprends. {amour} ne m'a pas menti à ton sujet. Tu es bien [devenu un bon à rien/devenue une grosse vache].\n\n" +
            "Ma main part avant ma pensée.\n\n" +
            "Une seule fois. Sec.\n\n" +
            "[Landry/Sarah] : Tu viens de me gifler ?\n\n" +
            "Moi : Sors de chez moi.\n\n" +
            "[Landry/Sarah] : Tu es complètement [fou/folle] !\n\n" +
            "Moi : Sors de chez moi.\n\n" +
            "Je ne trouve pas d'autre phrase. Je la répète quatre fois, de plus en plus bas, en marchant vers [lui/elle], et c'est ça qui finit par [le/la] faire reculer.\n\n" +
            "[Il s'arrête/Elle s'arrête] sur le pas de la porte, la main sur la joue.\n\n" +
            "[Landry/Sarah] : {amour} finira par me choisir.\n\n" +
            "Moi : Peut-être.\n\n" +
            "Je claque la porte. Mes jambes tremblent.\n\n" +
            "Je viens de gifler quelqu'un dans mon salon. Je n'aurais jamais imaginé faire une chose pareille. Heureusement, les enfants dormaient.",
        },
      },
      suivant: "la-ceinture",
    },
    {
      id: "la-ceinture",
      titre: "Ta place",
      chapitre: 4,
      episode: 15,
      texte: {
        selon: "genre",
        cas: {
          f:
            "Je prépare le repas en silence. Les enfants doivent manger, la maison doit être rangée, la vie doit continuer comme si mon cœur n'était pas en train de se casser.\n\n" +
            "Partir ? Pour aller où ?\n\n" +
            "Je n'ai pas de travail. Pas un franc d'économies. Toute ma vie tient dans cette maison et dans ces trois enfants. Ma mère se débrouille déjà avec son commerce pour faire vivre mes frères et ma petite sœur. Je ne peux pas arriver chez elle avec trois enfants.\n\n" +
            "Je suis à table avec eux quand la porte s'ouvre.\n\n" +
            "{amour} entre dans la salle à manger. Son visage est fermé.\n\n" +
            "{amour} : Qu'est-ce que tu as fait à Sarah ?\n\n" +
            "Je continue de donner à manger aux enfants.\n\n" +
            "{amour} : {prenom}, je te parle.\n\n" +
            "Moi : Elle est venue chez moi m'insulter. Je l'ai mise dehors.\n\n" +
            "{amour} : Tu te prends pour qui pour la toucher ?\n\n" +
            "Moi : Et elle, elle se prend pour qui pour venir ici ?\n\n" +
            "{amour} : C'est ma maison.\n\n" +
            "Moi : Tu me mens depuis des années, tu me jures que tout est fini, et tu viens me reprocher d'avoir réagi quand ta maîtresse vient m'insulter chez moi ?\n\n" +
            "{amour} : À partir d'aujourd'hui tu ne te mêles plus de ma vie. Je sors avec qui je veux, quand je veux. Tu n'as pas à me demander des comptes.\n\n" +
            "Moi : Donc tu me mentais depuis le début. En me regardant dans les yeux.\n\n" +
            "{amour} : Oui. Et alors ?\n\n" +
            "Moi : Et tu oses me le dire comme ça ?\n\n" +
            "{amour} : Oui. Maintenant tu te mets à ta place. Ton rôle, c'est d'être ma femme. Pas de contrôler ma vie. C'est moi qui te nourris, pas le contraire. Alors tu fais ce que je demande et tu arrêtes de discuter.\n\n" +
            "Moi : Tu n'as même pas honte ? Après tout ce que j'ai fait pour toi et pour cette...\n\n" +
            "Je ne finis pas ma phrase.\n\n" +
            "La gifle part si fort que je m'accroche au bord de la table.\n\n" +
            "{amour} : Pas honte, tu dis ? Tu oses me parler comme ça ?\n\n" +
            "Et il enlève sa ceinture.\n\n" +
            "Moi : {amour}, arrête. S'il te plaît.\n\n" +
            "Les enfants se mettent à hurler.\n\n" +
            "{amour} : Ne me manque plus jamais de respect. Tu m'entends ? Je suis ton mari. Tu apprends à rester à ta place.\n\n" +
            "Moi : Arrête... les enfants ont peur...\n\n" +
            "Il ne s'arrête pas.\n\n" +
            "{amour} : La prochaine fois que tu me parles comme ça, tu le regretteras.\n\n" +
            "Quand il a fini, il me laisse par terre, il me regarde une dernière fois, et il sort en claquant la porte.\n\n" +
            "Je reste allongée sur le carrelage. Mon corps entier me fait mal. Je n'arrive pas à me relever tout de suite.\n\n" +
            "Mes trois enfants pleurent au-dessus de moi.\n\n" +
            "J'essaie de me lever. Mes jambes tremblent, je retombe. Je m'essuie le visage. Je réessaie. Je finis par y arriver.\n\n" +
            "Moi : Ne pleurez pas, mes bébés. Maman est là.\n\n" +
            "Je leur donne à manger jusqu'au bout. Je les lave. Je les couche.\n\n" +
            "Et quand la maison est enfin silencieuse, je prends mon téléphone.",
          h:
            "Je prépare le repas en silence. Les enfants doivent manger, la maison doit être rangée, la vie doit continuer comme si mon cœur n'était pas en train de se casser.\n\n" +
            "Partir ? Pour aller où ?\n\n" +
            "Je n'ai pas de travail. Pas un franc d'économies, parce que tout passe par son compte. Toute ma vie tient dans cette maison et dans ces trois enfants. Ma mère se débrouille déjà avec son commerce pour faire vivre mes frères et ma petite sœur. Je ne peux pas arriver chez elle avec trois enfants.\n\n" +
            "Je suis à table avec eux quand la porte s'ouvre.\n\n" +
            "{amour} entre dans la salle à manger. Son visage est fermé.\n\n" +
            "{amour} : Qu'est-ce que tu as fait à Landry ?\n\n" +
            "Je continue de donner à manger aux enfants.\n\n" +
            "{amour} : {prenom}, je te parle.\n\n" +
            "Moi : Il est venu chez moi m'insulter. Je l'ai mis dehors.\n\n" +
            "{amour} : Tu te prends pour qui pour le toucher ?\n\n" +
            "Moi : Et lui, il se prend pour qui pour venir ici ?\n\n" +
            "{amour} : C'est ma maison.\n\n" +
            "Moi : Tu me mens depuis des années, tu me jures que tout est fini, et tu viens me reprocher d'avoir réagi quand ton amant vient m'insulter chez moi ?\n\n" +
            "{amour} : À partir d'aujourd'hui tu ne te mêles plus de ma vie. Je sors avec qui je veux, quand je veux. Tu n'as pas à me demander des comptes.\n\n" +
            "Moi : Donc tu me mentais depuis le début. En me regardant dans les yeux.\n\n" +
            "{amour} : Oui. Et alors ?\n\n" +
            "Moi : Et tu oses me le dire comme ça ?\n\n" +
            "{amour} : Oui. Maintenant tu te mets à ta place. Ici, tout est à mon nom. Le bail, la voiture, le compte, l'école des enfants. Toi, tu n'as rien. Alors tu fais ce que je demande et tu arrêtes de discuter.\n\n" +
            "Moi : Tu n'as même pas honte ? Après tout ce que j'ai fait pour toi et pour cette...\n\n" +
            "Je ne finis pas ma phrase.\n\n" +
            "Elle attrape mon téléphone sur la table et le met dans son sac.\n\n" +
            "{amour} : Celui-là, c'est moi qui le paie.\n\n" +
            "Puis elle monte. Je l'entends ouvrir l'armoire. Elle redescend avec mes affaires dans les bras et elle ouvre la porte de la cour.\n\n" +
            "Moi : Qu'est-ce que tu fais ?\n\n" +
            "Elle jette tout dehors. Sur le ciment. Devant la cour ouverte, à sept heures du soir, quand tout le quartier est sur le pas de sa porte.\n\n" +
            "Moi : {amour}, arrête. S'il te plaît.\n\n" +
            "Les enfants se mettent à hurler.\n\n" +
            "J'essaie de refermer la porte. Elle me pousse. Fort. Mon épaule prend le chambranle et ma tempe suit.\n\n" +
            "{amour} : Ne me manque plus jamais de respect. Tu m'entends ? Cette maison est à moi. Tu apprends à rester à ta place.\n\n" +
            "Moi : Arrête... les enfants ont peur...\n\n" +
            "{amour} : La prochaine fois que tu me parles comme ça, tu sors avec eux.\n\n" +
            "Elle me laisse par terre dans l'entrée, elle me regarde une dernière fois, et elle sort en claquant la porte.\n\n" +
            "Je reste assis contre le mur. Ma tempe saigne. Dehors, mes chemises sont dans la poussière et deux voisins regardent sans bouger.\n\n" +
            "Mes trois enfants pleurent au-dessus de moi.\n\n" +
            "J'essaie de me lever. Mes jambes tremblent, je retombe. Je m'essuie le visage. Je réessaie. Je finis par y arriver.\n\n" +
            "Moi : Ne pleurez pas, mes bébés. Papa est là.\n\n" +
            "Je sors ramasser mes affaires devant le quartier entier. Je rentre. Je leur donne à manger jusqu'au bout. Je les lave. Je les couche.\n\n" +
            "Et quand la maison est enfin silencieuse, je prends le vieux téléphone du tiroir, celui qui ne sert plus.",
        },
      },
      suivant: "maman",
    },
    {
      id: "maman",
      titre: "L'appel",
      chapitre: 5,
      episode: 16,
      tirage: "appui",
      texte: {
        selon: "appui",
        cas: {
          non:
            "J'appelle ma mère. Il est vingt-trois heures. Elle décroche à la quatrième sonnerie, la voix pleine de sommeil.\n\n" +
            "Moi : Maman...\n\n" +
            "Et j'éclate en sanglots.\n\n" +
            "Maman : Tu pleures ? Qu'est-ce qu'il y a ?\n\n" +
            "Moi : Maman, s'il te plaît, viens me chercher. Je ne veux plus de ce mariage. Je veux partir d'ici.\n\n" +
            "Maman : Partir ? Qu'est-ce qu'{amour} t'a fait pour que tu parles de quitter ton foyer ?\n\n" +
            "Moi : <Il me trompe/Elle me trompe> avec trois personnes. Et ce soir <il/elle> m'a frap...\n\n" +
            "Maman : Mon enfant. On ne quitte pas son foyer pour une histoire de tromperie.\n\n" +
            "Je reste avec la bouche ouverte. Elle ne m'a même pas laissé finir.\n\n" +
            "Maman : Tu as trois enfants. Tu n'as nulle part où aller. Il faut supporter. <Tous les hommes sont les mêmes/Toutes les femmes sont les mêmes>.\n\n" +
            "Moi : Maman, écoute-moi. <Il/Elle> m'a [frappé/frappée]. Ce soir. Devant les enfants. Je ne peux pas rester ici. Accueille-moi avec eux, juste quelques jours.\n\n" +
            "Silence au bout du fil. Deux secondes. Trois.\n\n" +
            "Maman : Il n'y a pas de place ici pour toi et trois enfants. Tu sais très bien qu'on est déjà nombreux dans deux chambres.\n\n" +
            "Moi : Maman... je t'en supplie.\n\n" +
            "Maman : Tu dois supporter. Comme je l'ai fait à l'époque. Et surtout, tu fais attention à ne pas <le/la> mettre en colère. Parce que si <il te chasse/elle te chasse>, tu ne pourras pas venir ici. Alors tu retournes et tu arranges les choses.\n\n" +
            "Moi : Maman...\n\n" +
            "Maman : Il est tard. Va dormir.\n\n" +
            "Elle raccroche.\n\n" +
            "Je reste assis[/e] dans le noir, le téléphone contre l'oreille, à écouter le silence de la ligne.\n\n" +
            "Je viens de dire à ma mère que j'ai été [frappé/frappée] devant mes enfants, et elle m'a répondu de faire attention à ne pas énerver la personne qui m'a [frappé/frappée].\n\n" +
            "Je pose le téléphone à côté de moi et je m'effondre.\n\n" +
            "Je suis seul[/e].\n\n" +
            "Ce n'est pas une phrase que je me dis pour dramatiser. C'est un constat, froid, que je fais à minuit passé, assis[/e] par terre, avec le corps qui me fait mal : il n'y a personne.",
          oui:
            "J'appelle ma mère. Il est vingt-trois heures. Elle décroche à la quatrième sonnerie, la voix pleine de sommeil.\n\n" +
            "Moi : Maman...\n\n" +
            "Et j'éclate en sanglots.\n\n" +
            "Maman : Tu pleures ? Qu'est-ce qu'il y a ?\n\n" +
            "Moi : Maman, s'il te plaît, viens me chercher. Je ne veux plus de ce mariage. Je veux partir d'ici.\n\n" +
            "Maman : Partir ? Qu'est-ce qu'{amour} t'a fait pour que tu parles de quitter ton foyer ?\n\n" +
            "Moi : <Il me trompe/Elle me trompe> avec trois personnes. Et ce soir <il/elle> m'a [frappé/frappée]. Devant les enfants.\n\n" +
            "Je m'attends à la phrase. Je la connais par cœur, je l'ai entendue toute mon enfance dans la bouche des femmes de la famille. Supporte. C'est comme ça. <Tous les hommes sont les mêmes/Toutes les femmes sont les mêmes>.\n\n" +
            "Elle ne la dit pas.\n\n" +
            "Il y a un silence au bout du fil. Long. Tellement long que je regarde l'écran pour vérifier que l'appel tient encore.\n\n" +
            "Maman : <Il/Elle> a levé la main sur toi.\n\n" +
            "Moi : Oui.\n\n" +
            "Maman : Devant les petits.\n\n" +
            "Moi : Oui.\n\n" +
            "Encore un silence. Et quand elle reparle, sa voix a changé. Elle est plus basse et plus lente, et je ne la reconnais pas tout de suite.\n\n" +
            "Maman : Écoute-moi bien. Je t'ai dit une fois, il y a longtemps, qu'une femme doit supporter. Je l'ai dit parce qu'on me l'a dit à moi. Je me suis trompée.\n\n" +
            "Moi : Maman...\n\n" +
            "Maman : Ne bouge pas cette nuit. Ne <le/la> provoque pas. Tu dors avec les enfants et tu fermes la porte de la chambre.\n\n" +
            "Moi : Et après ?\n\n" +
            "Maman : Lundi, <il sera/elle sera> au travail. Je viens. Sans prévenir.\n\n" +
            "Moi : Il n'y a pas de place chez toi. On est déjà nombreux dans deux chambres, je sais très bien...\n\n" +
            "Maman : On se serrera. On a fait pire.\n\n" +
            "Je pleure, mais ce n'est plus la même chose.\n\n" +
            "Maman : Une dernière chose, mon enfant.\n\n" +
            "Moi : Oui ?\n\n" +
            "Maman : Ne te lave pas trop bien lundi. Laisse-moi voir.\n\n" +
            "Et elle raccroche.\n\n" +
            "Je reste assis[/e] dans le noir, le téléphone dans la main.\n\n" +
            "Le corps me fait toujours aussi mal. La maison est toujours aussi vide. Rien n'a changé ce soir.\n\n" +
            "Sauf que lundi, quelqu'un vient.",
        },
      },
      suivant: "la-nuit",
    },
    {
      id: "la-nuit",
      titre: "Une heure du matin",
      chapitre: 5,
      episode: 17,
      texte: {
        selon: "appui",
        cas: {
          non:
            "Une heure du matin. {amour} n'est pas rentré[/e].\n\n" +
            "Je suis allongé[/e] sur le canapé du salon, les enfants autour de moi. J'ai encore mal partout. Le saignement s'est arrêté, mais la tête ne me lâche pas.\n\n" +
            "C'est la première fois. En cinq ans, jamais.\n\n" +
            "Et pourtant. Une partie de moi attend encore d'entendre la porte.\n\n" +
            "Je déteste cette sensation. Je sais ce qu'on m'a fait. Je sais ce qu'on m'a dit. Et cette personne occupe encore toute la place dans ma tête.\n\n" +
            "Je n'y peux rien. {amour} est mon premier amour. Ma première histoire. C'est avec {amour} que j'ai appris ce que ça voulait dire, aimer quelqu'un et construire quelque chose.\n\n" +
            "J'ai tellement aimé que j'ai tout donné. Mon temps. Ma jeunesse. Mes projets.\n\n" +
            "Et tout ça est revenu sous cette forme-là.\n\n" +
            "Mon téléphone sonne. Numéro inconnu. J'hésite. Je décroche.\n\n" +
            "[Landry/Sarah] : Tu ne dors pas encore ? Tu attends toujours ?\n\n" +
            "Je reconnais la voix immédiatement.\n\n" +
            "[Landry/Sarah] : Ne perds pas ton temps. {amour} ne rentre pas ce soir. <Il est/Elle est> avec moi.\n\n" +
            "Je ferme les yeux. Je respire par la bouche pour qu'on ne m'entende pas pleurer.\n\n" +
            "[Landry/Sarah] : Tu sais ce qu'<il fait/elle fait> en ce moment ? <Il prend/Elle prend> tranquillement un bain. Et même si je ne vais pas très bien à cause de toi, je vais faire en sorte que cette nuit soit mémorable.\n\n" +
            "Je ne réponds pas.\n\n" +
            "[Landry/Sarah] : Et tu sais quoi ? Tu as levé la main sur moi. Voilà le résultat. {amour} t'a [corrigé/corrigée] pour moi. Je ne te cache pas que ça m'a soulagé[/e].\n\n" +
            "Donc <il lui a raconté/elle lui a raconté>. Au téléphone, entre deux phrases, comme une nouvelle ordinaire.\n\n" +
            "[Landry/Sarah] : Comprends une chose. Tu dois partir. Quitte la vie de cette personne. Tu t'accroches à quelqu'un qui ne veut plus de toi, alors que moi, je suis <celle qu'il aime/celui qu'elle aime>.\n\n" +
            "J'entends une voix au loin, au bout du fil.\n\n" +
            "{amour} : Mon amour...\n\n" +
            "Mon cœur se serre d'un coup.\n\n" +
            "[Landry/Sarah] : Oui, mon cœur, j'arrive.\n\n" +
            "Je raccroche.\n\n" +
            "Je reste à regarder l'écran éteint. Puis je pose le téléphone sur ma poitrine et je pleure sans bruit, pour ne pas réveiller mes enfants.\n\n" +
            "Si cette personne a eu le courage de venir m'insulter chez moi, c'est parce qu'on lui a donné ce courage.\n\n" +
            "J'appelle Dalanda. Ça sonne. Ça sonne. Personne.\n\n" +
            "Il est une heure et quart du matin. Elle dort. C'est normal.\n\n" +
            "Je repose le téléphone à côté de moi et je fixe le plafond jusqu'au jour.",
          oui:
            "Une heure du matin. {amour} n'est pas rentré[/e].\n\n" +
            "Je suis allongé[/e] sur le canapé du salon, les enfants autour de moi. J'ai encore mal partout. Le saignement s'est arrêté, mais la tête ne me lâche pas.\n\n" +
            "C'est la première fois. En cinq ans, jamais.\n\n" +
            "Et pourtant. Une partie de moi attend encore d'entendre la porte.\n\n" +
            "Je déteste cette sensation. Je sais ce qu'on m'a fait. Je sais ce qu'on m'a dit. Et cette personne occupe encore toute la place dans ma tête.\n\n" +
            "Alors je me répète la seule phrase que j'ai en réserve.\n\n" +
            "Lundi, quelqu'un vient.\n\n" +
            "Je la répète dans le noir comme on récite. Lundi, quelqu'un vient. Ça ne change rien à ce soir. Ça change ce soir quand même.\n\n" +
            "Mon téléphone sonne. Numéro inconnu. J'hésite. Je décroche.\n\n" +
            "[Landry/Sarah] : Tu ne dors pas encore ? Tu attends toujours ?\n\n" +
            "Je reconnais la voix immédiatement.\n\n" +
            "[Landry/Sarah] : Ne perds pas ton temps. {amour} ne rentre pas ce soir. <Il est/Elle est> avec moi.\n\n" +
            "Je ferme les yeux. Je respire par la bouche pour qu'on ne m'entende pas pleurer.\n\n" +
            "[Landry/Sarah] : Tu sais ce qu'<il fait/elle fait> en ce moment ? <Il prend/Elle prend> tranquillement un bain. Et même si je ne vais pas très bien à cause de toi, je vais faire en sorte que cette nuit soit mémorable.\n\n" +
            "Je ne réponds pas.\n\n" +
            "[Landry/Sarah] : Et tu sais quoi ? Tu as levé la main sur moi. Voilà le résultat. {amour} t'a [corrigé/corrigée] pour moi. Je ne te cache pas que ça m'a soulagé[/e].\n\n" +
            "Donc <il lui a raconté/elle lui a raconté>. Au téléphone, entre deux phrases, comme une nouvelle ordinaire.\n\n" +
            "Et là, sans savoir pourquoi, j'ouvre la bouche.\n\n" +
            "Moi : Tu peux répéter la dernière phrase ?\n\n" +
            "[Landry/Sarah] : Pardon ?\n\n" +
            "Moi : La phrase où tu dis qu'{amour} m'a [frappé/frappée] pour toi. Répète-la, s'il te plaît. Doucement.\n\n" +
            "Silence.\n\n" +
            "[Landry/Sarah] : Tu enregistres ?\n\n" +
            "Moi : Je ne sais pas. À ton avis ?\n\n" +
            "[Il raccroche/Elle raccroche].\n\n" +
            "Je n'enregistrais rien du tout. Je n'y avais même pas pensé avant de le dire.\n\n" +
            "Mais je viens de comprendre deux choses en dix secondes. La première, c'est que ces gens-là ont peur de quelque chose. La deuxième, c'est que je peux encore réfléchir.\n\n" +
            "Je repose le téléphone à côté de moi.\n\n" +
            "Lundi, quelqu'un vient.\n\n" +
            "Et je finis par m'endormir, très tard, entre mes trois enfants.",
        },
      },
      suivant: "dalanda-revient",
    },
    {
      id: "dalanda-revient",
      titre: "Ce qu'elle voit en entrant",
      chapitre: 5,
      episode: 18,
      texte: {
        selon: "appui",
        cas: {
          non:
            "Ce sont des coups à la porte qui me réveillent. La petite pleure à côté de moi, elle a tellement pleuré que ses larmes sont descendues jusqu'à ses oreilles.\n\n" +
            "Moi : Oh mon Dieu... Comment j'ai fait pour ne pas t'entendre ? Pardon, ma princesse.\n\n" +
            "On frappe encore. J'ouvre. C'est Dalanda.\n\n" +
            "Dalanda : Qu'est-ce qui se passe ? J'entends le bébé depuis la cour, ça fait dix minutes que je frappe et que je t'appelle...\n\n" +
            "Elle s'arrête net.\n\n" +
            "Dalanda : Attends. C'est quoi, ça ?\n\n" +
            "Je referme la porte sans répondre et je vais nourrir ma fille. Elle me suit.\n\n" +
            "Dalanda : {amour} t'a [frappé/frappée] ?\n\n" +
            "Je ne réponds pas.\n\n" +
            "Dalanda : Parle-moi.\n\n" +
            "Moi : <Il/Elle> m'a [frappé/frappée].\n\n" +
            "Le mot sort enfin. Et une fois qu'il est sorti, tout le reste suit. Les trois conversations. Les deux ans. La promesse. [Landry/Sarah] dans mon salon hier. L'appel d'une heure du matin.\n\n" +
            "Dalanda a du mal à respirer normalement.\n\n" +
            "Dalanda : Et ta mère ?\n\n" +
            "Moi : Je l'ai appelée hier soir. Elle m'a dit de supporter.\n\n" +
            "Dalanda : Elle t'a dit quoi ?\n\n" +
            "Moi : De supporter. Et de faire attention à ne pas <le/la> mettre en colère.\n\n" +
            "Dalanda reste immobile deux secondes.\n\n" +
            "Dalanda : Bon. Tu ne restes pas ici. Tu viens chez moi.\n\n" +
            "Moi : Quoi ? Non. Si ma propre mère ne veut pas de moi, sa sœur ne voudra pas non plus.\n\n" +
            "Dalanda : Tu parles de ma mère comme si elle était seulement ta tante. Toi, tu es ma sœur. Et je ne vais pas te laisser ici jusqu'à ce que cette personne finisse par te tuer.\n\n" +
            "Moi : Dalanda...\n\n" +
            "Dalanda : Même si on doit tous dormir dans la même chambre. Et même si je dois affronter mes parents et ta mère. Va chercher tes affaires.\n\n" +
            "Je pose le bébé et je me jette dans ses bras.\n\n" +
            "Je monte. Je redescends dix minutes plus tard avec deux valises.",
          oui:
            "Ce sont des coups à la porte qui me réveillent. La petite pleure à côté de moi, elle a tellement pleuré que ses larmes sont descendues jusqu'à ses oreilles.\n\n" +
            "Moi : Oh mon Dieu... Comment j'ai fait pour ne pas t'entendre ? Pardon, ma princesse.\n\n" +
            "On frappe encore. J'ouvre. C'est Dalanda.\n\n" +
            "Dalanda : Qu'est-ce qui se passe ? J'entends le bébé depuis la cour, ça fait dix minutes que je frappe et que je t'appelle...\n\n" +
            "Elle s'arrête net.\n\n" +
            "Dalanda : Attends. C'est quoi, ça ?\n\n" +
            "Je referme la porte sans répondre et je vais nourrir ma fille. Elle me suit.\n\n" +
            "Dalanda : {amour} t'a [frappé/frappée] ?\n\n" +
            "Moi : Oui.\n\n" +
            "Cette fois je le dis tout de suite. Ce n'est pas du courage. C'est juste que je l'ai déjà dit une fois cette nuit, à ma mère, et qu'un mot qu'on a déjà prononcé coûte moins cher la deuxième fois.\n\n" +
            "Je lui raconte tout. Les trois conversations. Les deux ans. La promesse. [Landry/Sarah] dans mon salon hier. L'appel d'une heure du matin.\n\n" +
            "Dalanda : Et tu es restée là toute la nuit ? Toute seule ?\n\n" +
            "Moi : J'ai appelé ma mère.\n\n" +
            "Dalanda : Et elle t'a dit de supporter, je connais la chanson...\n\n" +
            "Moi : Non.\n\n" +
            "Dalanda s'arrête.\n\n" +
            "Moi : Elle vient lundi. Sans prévenir. Quand {amour} sera au travail.\n\n" +
            "Dalanda me regarde, et pour la première fois depuis qu'elle est entrée, elle s'assoit.\n\n" +
            "Dalanda : Ta mère a dit ça.\n\n" +
            "Moi : Elle a dit qu'elle s'était trompée.\n\n" +
            "Dalanda reste silencieuse un moment. Puis elle attrape ma main.\n\n" +
            "Dalanda : Alors on tient jusqu'à lundi. Et en attendant, tu viens chez moi.\n\n" +
            "Moi : Elle m'a dit de ne pas <le/la> provoquer.\n\n" +
            "Dalanda : Ta mère est sage. Moi je ne le suis pas. Va chercher tes affaires.\n\n" +
            "Je monte. Je redescends dix minutes plus tard avec deux valises.",
        },
      },
      suivant: "les-excuses",
    },
    {
      id: "les-excuses",
      titre: "Viens t'excuser",
      chapitre: 5,
      episode: 19,
      texte:
        "Dalanda : On lavera les enfants et on les fera manger chez moi. Il faut partir maintenant.\n\n" +
        "Je hoche la tête et je monte réveiller les deux grands.\n\n" +
        "Moi : Debout. On va chez tata Dalanda.\n\n" +
        "Au même moment, la porte d'entrée s'ouvre.\n\n" +
        "{amour} entre. Son regard tombe sur les valises.\n\n" +
        "{amour} : Qu'est-ce qui se passe ici ?\n\n" +
        "Dalanda se retourne.\n\n" +
        "Dalanda : Ce qui se passe ? Tu veux vraiment savoir ? Pourquoi tu as frappé {prenom} ? Tu [le/la] trompes avec trois personnes et en plus tu lèves la main ?\n\n" +
        "{amour} : Dalanda, ne te mêle pas de nos histoires.\n\n" +
        "Dalanda : Je vais m'en mêler. {prenom} n'est pas seulement mon ami[/e], c'est ma sœur. Je ne vais pas regarder quelqu'un comme toi [le/la] détruire.\n\n" +
        "{amour} : Fais attention à ce que tu dis.\n\n" +
        "Dalanda : À quoi ? Tu veux me faire peur ? Tu trompes, et au lieu d'assumer, tu fais porter à quelqu'un d'autre la responsabilité de tes propres choix. Tu es un manipulateur.\n\n" +
        "{amour} : C'est à cause de {prenom} si tu te permets de venir m'insulter chez moi.\n\n" +
        "Dalanda : Non. C'est à cause de toi si [ton mari/ta femme] en est arrivé[/e] là.\n\n" +
        "{amour} s'énerve et fait un pas vers moi. La main se lève.\n\n" +
        "Dalanda se met devant moi et <le/la> repousse.\n\n" +
        "Dalanda : Tu ne [le/la] touches pas.\n\n" +
        "{amour} : Toi, tu sors de chez moi et tu ne reviens plus jamais.\n\n" +
        "Dalanda : Je n'ai aucune envie de rester dans la même pièce que toi. {prenom}, on y va.\n\n" +
        "{amour} : Va-t'en si tu veux. Mais tu ne pars pas avec mes enfants.\n\n" +
        "Moi : Je pars avec mes enfants.\n\n" +
        "{amour} : Toi ? Tu veux partir avec mes enfants alors que tu n'es même pas capable de te nourrir [seul/seule] ? Tu n'as pas d'argent. Tu n'as pas de travail. Tu n'as rien.\n\n" +
        "Je baisse les yeux. C'est vrai. C'est exactement vrai, et c'est ça le problème.\n\n" +
        "{amour} : Tu veux partir ? Très bien. Les enfants restent ici.\n\n" +
        "Dalanda : Non. Les enfants viennent avec nous.\n\n" +
        "{amour} : Je ne t'ai pas demandé ton avis.\n\n" +
        "Dalanda : Et moi je ne te demande pas la permission.\n\n" +
        "{amour} : Je t'ai sortie de ton trou. C'est grâce à moi que tu manges trois fois par jour dans cette maison. Et voilà comment tu me remercies.\n\n" +
        "Dalanda : Ne lui parle pas comme ça.\n\n" +
        "{amour} : Même si tu pars avec mes enfants, je vous retrouverai. J'ai les moyens et j'ai les relations. Et je te jure que tu ne partiras pas avec eux.\n\n" +
        "Dalanda le regarde avec un dégoût qu'elle ne cache même plus.\n\n" +
        "Dalanda : Tu oses parler comme ça après tout ce que {prenom} a fait pour toi ? Cette personne a fait de toi un parent. [Il a/Elle a] sacrifié sa jeunesse, ses études, son corps et tous ses projets pour construire une famille avec toi.\n\n" +
        "Dalanda : [Il aurait/Elle aurait] pu continuer. [Il a/Elle a] choisi de tout donner ici. Et voilà comment tu remercies. En trompant, en humiliant, et maintenant en frappant.\n\n" +
        "{amour} hausse les épaules. Aucun regret. Aucun.\n\n" +
        "{amour} : Je n'ai jamais rien demandé. Je n'ai forcé personne. C'est [lui/elle] qui est [tombé amoureux/tombée amoureuse] de moi et qui a choisi de rester.\n\n" +
        "Dalanda : Donc parce qu'on t'aimait, tu pensais avoir le droit. [Il t'a aimée/Elle t'a aimé], [il t'a/elle t'a] fait confiance, [il t'a/elle t'a] donné les plus belles années de sa vie. Et aujourd'hui tu te sers de cet amour contre [lui/elle].\n\n" +
        "Dalanda : Écoute-moi bien. Si tu empêches {prenom} de partir avec ses enfants, il y aura une plainte.\n\n" +
        "{amour} ricane.\n\n" +
        "{amour} : Allez-y. Portez plainte.\n\n" +
        "Dalanda me désigne.\n\n" +
        "Dalanda : Toutes les preuves sont sur son corps. Regarde ce visage. Regarde ces marques. Tu crois que personne ne peut rien ?\n\n" +
        "{amour} : Avec mon argent et mes relations, je m'en sors en une journée. Vous croyez vraiment pouvoir me faire tomber ?\n\n" +
        "Dalanda : Ton argent ne t'achète pas la vérité.\n\n" +
        "{amour} perd patience.\n\n" +
        "{amour} : Ça suffit. {prenom}, prends tes affaires et sors de chez moi avec elle.\n\n" +
        "Je serre mes enfants contre moi.\n\n" +
        "Moi : Je peux partir. Mais pas sans mes enfants.\n\n" +
        "{amour} : Tu n'emmèneras aucun de mes enfants.\n\n" +
        "Moi : Ce sont aussi les miens.\n\n" +
        "{amour} : J'ai dit non.\n\n" +
        "<Il s'approche/Elle s'approche> pour me pousser vers la porte. Je recule et je m'accroche à eux.\n\n" +
        "Moi : Je ne partirai pas sans mes enfants.\n\n" +
        "{amour} me regarde. Et là, quelque chose s'allume dans son regard. Une idée.\n\n" +
        "{amour} : Très bien. Si tu veux rester ici, tu vas faire une chose.\n\n" +
        "<Il pointe/Elle pointe> Dalanda du doigt.\n\n" +
        "{amour} : Tu lui dis de sortir de chez moi et de ne plus jamais y remettre les pieds.\n\n" +
        "Je regarde Dalanda.\n\n" +
        "Moi : Non. Je ne peux pas faire ça.\n\n" +
        "{amour} : Alors tu pars avec elle. Sans les enfants.\n\n" +
        "Moi : {amour}, s'il te plaît...\n\n" +
        "{amour} : Tu as le choix. Soit tu lui demandes de partir et tu restes avec eux, soit je vous mets dehors toutes les deux.\n\n" +
        "Je me tourne vers ma cousine. Ma voix ne sort presque plus.\n\n" +
        "Moi : Dalanda... s'il te plaît... il faut que tu partes. Je suis désolé[/e].\n\n" +
        "Elle s'approche et me prend les deux mains.\n\n" +
        "Dalanda : Regarde-moi.\n\n" +
        "Je relève les yeux.\n\n" +
        "Dalanda : Je comprends. Tu n'as pas à te sentir coupable. Je sais que tu fais ça pour eux.\n\n" +
        "Elle me serre contre elle.\n\n" +
        "Dalanda : Et ce que tu vis là ne durera pas éternellement. Tôt ou tard, ça s'arrête.\n\n" +
        "Moi : Je t'aime, Dalanda.\n\n" +
        "Dalanda : Moi aussi, ma sœur.\n\n" +
        "Elle va jusqu'à la porte. Avant de sortir, elle se retourne une dernière fois.\n\n" +
        "Dalanda : Tu peux [le/la] faire taire aujourd'hui parce qu'[il a/elle a] peur de perdre ses enfants. Mais ne crois jamais que ça durera.\n\n" +
        "{amour} ne répond pas. La porte se referme.\n\n" +
        "Il n'y a plus que nous.\n\n" +
        "{amour} : Maintenant que ton amie est partie, viens t'excuser.\n\n" +
        "Je le regarde à travers les larmes.\n\n" +
        "Moi : M'excuser... de quoi ?\n\n" +
        "{amour} : De m'avoir manqué de respect. D'avoir voulu partir avec mes enfants. D'avoir laissé cette femme m'insulter chez moi.\n\n" +
        "Moi : Mais...\n\n" +
        "{amour} : Excuse-toi. Sinon je te mets dehors ce soir.\n\n" +
        "Je pense à mes trois enfants qui dorment à l'étage. Je ravale tout.\n\n" +
        "Moi : Je suis désolé[/e], {amour}.\n\n" +
        "<Il me regarde/Elle me regarde> quelques secondes, [satisfait/satisfaite].\n\n" +
        "Et moi, je reste debout au milieu du salon, le cœur en miettes, avec deux valises encore fermées à mes pieds.",
      suivant: "le-plan",
    },
    {
      id: "le-plan",
      titre: "Une seule journée",
      chapitre: 6,
      episode: 20,
      texte: {
        selon: "appui",
        cas: {
          oui:
            "Quelques semaines ont passé depuis le jour où {amour} m'a empêché[/e] de partir.\n\n" +
            "Le lundi qui a suivi, ma mère est venue. Sans prévenir, comme elle l'avait dit, à l'heure où la maison est vide.\n\n" +
            "Elle n'a pas parlé pendant une minute entière. Elle a juste regardé mon dos, mon bras, ce qui restait sur ma pommette.\n\n" +
            "Maman : Je ne savais pas que c'était ça.\n\n" +
            "Moi : Je sais.\n\n" +
            "Maman : Tu viens à la maison. Avec les trois.\n\n" +
            "Moi : <Il a dit/Elle a dit> que si je pars avec eux, <il nous retrouve/elle nous retrouve>. Et <il en a/elle en a> les moyens, maman. Ce n'est pas une menace en l'air.\n\n" +
            "Ma mère s'est assise sur le bord du canapé et elle a réfléchi longtemps, les mains à plat sur les genoux.\n\n" +
            "Maman : Alors il ne faut pas que tu partes avec eux.\n\n" +
            "Moi : Quoi ?\n\n" +
            "Maman : Il faut qu'on te les rende.\n\n" +
            "Je n'ai pas compris tout de suite.\n\n" +
            "Maman : Écoute-moi bien. Depuis cinq ans, <il ne s'est jamais occupé/elle ne s'est jamais occupée> de ces enfants une journée entière. Pas une. <Il ne sait pas/Elle ne sait pas> préparer un biberon. <Il ne sait pas/Elle ne sait pas> changer une couche.\n\n" +
            "Maman : Alors tu vas sortir d'ici un matin. Sans rien dire. Tu laisses ton téléphone sur la table pour qu'on ne puisse pas t'appeler.\n\n" +
            "Moi : Et je laisse mes enfants ?\n\n" +
            "Maman : Une journée. Nous, on t'attend dehors.\n\n" +
            "Moi : Maman, je ne peux pas laisser mes bébés à quelqu'un qui...\n\n" +
            "Maman : Tu ne les laisses pas. Tu les fais rendre.\n\n" +
            "Elle m'a pris la main.\n\n" +
            "Maman : Un homme comme ça ne rend pas des enfants par bonté. Il les rend quand ils deviennent une charge. Ce n'est pas beau à dire. C'est comme ça.\n\n" +
            "Alors voilà ce qu'on a préparé. Dalanda vient en voiture à sept heures. Je sors avant le réveil. Et on attend.\n\n" +
            "Ce matin, j'ai posé mon téléphone sur la table de chevet.\n\n" +
            "Je suis sorti[/e] sans faire de bruit. J'ai marché jusqu'au bout de la rue sans me retourner une seule fois, parce que si je me retournais, je rentrais.\n\n" +
            "La voiture était là. Dalanda et ma mère dedans.\n\n" +
            "Dalanda : Monte.\n\n" +
            "Je suis [monté/montée]. Et on a attendu.",
          non:
            "Quelques semaines ont passé depuis le jour où {amour} m'a empêché[/e] de partir.\n\n" +
            "Dalanda est revenue. Évidemment qu'elle est revenue. Pas dans la maison, elle a tenu parole là-dessus : dans la cour de la voisine, à l'heure où {amour} travaille, avec du riz pour les enfants et cet air de quelqu'un qui n'a pas dormi.\n\n" +
            "Elle est allée voir ma mère. Deux fois.\n\n" +
            "Dalanda : Elle ne bougera pas.\n\n" +
            "Moi : Je sais.\n\n" +
            "Dalanda : Alors ce sera nous.\n\n" +
            "Moi : Dalanda, chez toi vous êtes déjà sept.\n\n" +
            "Dalanda : On sera onze. Assieds-toi, j'ai réfléchi.\n\n" +
            "Elle s'est assise en face de moi sur un tabouret.\n\n" +
            "Dalanda : <Il a dit/Elle a dit> que si tu pars avec les enfants, <il vous retrouve/elle vous retrouve>. Et c'est vrai, <il en a/elle en a> les moyens. Donc on ne part pas avec les enfants.\n\n" +
            "Moi : Alors je ne pars pas.\n\n" +
            "Dalanda : Laisse-moi finir. On ne part pas avec eux. On te les fait rendre.\n\n" +
            "Je n'ai pas compris tout de suite.\n\n" +
            "Dalanda : Depuis cinq ans, <il ne s'est jamais occupé/elle ne s'est jamais occupée> de ces enfants une journée entière. Pas une. <Il ne sait pas/Elle ne sait pas> préparer un biberon. <Il ne sait pas/Elle ne sait pas> changer une couche.\n\n" +
            "Dalanda : Tu sors un matin. Sans rien dire. Tu laisses ton téléphone sur la table pour qu'on ne puisse pas t'appeler.\n\n" +
            "Moi : Et je laisse mes enfants ?\n\n" +
            "Dalanda : Une journée. Moi je t'attends dehors, dans la voiture, toute la journée s'il le faut.\n\n" +
            "Moi : Dalanda, je ne peux pas laisser mes bébés à quelqu'un qui...\n\n" +
            "Dalanda : Tu ne les laisses pas. Tu les fais rendre.\n\n" +
            "Elle m'a pris la main.\n\n" +
            "Dalanda : Quelqu'un comme ça ne rend pas des enfants par bonté. Il les rend quand ils deviennent une charge. Ce n'est pas beau à dire. C'est comme ça.\n\n" +
            "Ce matin, j'ai posé mon téléphone sur la table de chevet.\n\n" +
            "Je suis sorti[/e] sans faire de bruit. J'ai marché jusqu'au bout de la rue sans me retourner une seule fois, parce que si je me retournais, je rentrais.\n\n" +
            "La voiture était là. Dalanda dedans, seule, avec un thermos et deux pains.\n\n" +
            "Dalanda : Monte.\n\n" +
            "Je suis [monté/montée]. Et on a attendu.",
        },
      },
      suivant: "depasse",
    },
    {
      id: "depasse",
      titre: "Sept heures du matin",
      chapitre: 6,
      episode: 21,
      texte:
        "Ce qui s'est passé dans la maison ce jour-là, on me l'a raconté plus tard. Par bouts. Je recolle.\n\n" +
        "Sept heures. Le bébé pleure.\n\n" +
        "{amour} : {prenom}... prends le bébé.\n\n" +
        "Personne ne répond. Le bébé continue.\n\n" +
        "{amour} : {prenom} ! Réveille-toi !\n\n" +
        "Rien. <Il ouvre/Elle ouvre> enfin les yeux. La place à côté est vide.\n\n" +
        "<Il se lève/Elle se lève>, prend la petite, sort de la chambre en appelant. La cuisine, le salon, la salle de bain, la cour. Personne.\n\n" +
        "<Il compose/Elle compose> mon numéro. Une sonnerie part de la table de chevet, à deux mètres.\n\n" +
        "{amour} : Mais... où est-[il passé/elle passée] ?\n\n" +
        "Le bébé hurle. <Il la repose/Elle la repose> dans le berceau et descend préparer un biberon.\n\n" +
        "{amour} : Bon... comment on fait, ça ?\n\n" +
        "De l'eau. Beaucoup de poudre. Trop de poudre. <Il secoue/Elle secoue>, <il monte/elle monte>, <il donne/elle donne>. La petite se calme. Victoire.\n\n" +
        "Vingt minutes plus tard, elle repleure. Et cette fois, ça sent.\n\n" +
        "{amour} : Oh non. Tu as fait caca ?\n\n" +
        "<Il enlève/Elle enlève> la couche. <Il la pose/Elle la pose> par terre. <Il commence/Elle commence> à nettoyer.\n\n" +
        "Et avant qu'<il attrape/elle attrape> la couche propre, la petite recommence.\n\n" +
        "{amour} : Ce n'est pas possible...\n\n" +
        "<Il appelle/Elle appelle> ma mère. Une fois. Deux fois. Pas de réponse — évidemment, elle est dans une voiture au bout de la rue.\n\n" +
        "Mon fils arrive dans la chambre en pleurant.\n\n" +
        "{amour} : Qu'est-ce qu'il y a encore ?\n\n" +
        "L'enfant pleure plus fort.\n\n" +
        "{amour} : Tais-toi ! J'ai dit tais-toi !\n\n" +
        "Ça ne marche pas. Ça n'a jamais marché. Les deux pleurent maintenant, et la grande se réveille avec.\n\n" +
        "{amour} : Mais qu'est-ce que vous avez tous ?\n\n" +
        "<Il se passe/Elle se passe> les deux mains sur le visage. Et là, la colère tombe d'un coup, et il ne reste que la panique.\n\n" +
        "{amour} : Où est {prenom} ? Pourquoi me laisser avec eux ? Je ne sais même pas m'occuper d'un bébé...\n\n" +
        "<Il reprend/Elle reprend> le téléphone. <Il compose/Elle compose> un autre numéro. Ça sonne deux fois.\n\n" +
        "[Landry/Sarah] : Qu'est-ce qu'il y a ? Il est sept heures du matin.\n\n" +
        "{amour} : J'ai besoin de toi. Viens à la maison.\n\n" +
        "[Landry/Sarah] : Chez toi ? Non merci, je n'ai pas envie de me faire tabasser une deuxième fois.\n\n" +
        "{amour} : [Il n'est/Elle n'est] pas là. [Il est parti/Elle est partie]. [Il a même laissé/Elle a même laissé] son téléphone.\n\n" +
        "[Landry/Sarah] : Enfin ! Il était temps. Maintenant on va pouvoir vivre tranquillement, je vais pouvoir m'installer et...\n\n" +
        "{amour} : On parlera de ça plus tard. Là j'ai besoin d'aide.\n\n" +
        "[Landry/Sarah] : De l'aide pour quoi ?\n\n" +
        "{amour} : Pour les enfants ! Ils n'arrêtent pas de pleurer et de faire caca, je n'en peux plus.\n\n" +
        "[Landry/Sarah] : Non, non, non. Je ne suis pas leur nounou.\n\n" +
        "{amour} : S'il te plaît. Juste aujourd'hui.\n\n" +
        "Et voilà comment, à huit heures du matin, la personne pour qui on a détruit mon mariage est entrée dans ma maison pour laver mes enfants.\n\n" +
        "Ils les ont lavés. Habillés. Nourris. Ça a pris trois heures.\n\n" +
        "{amour} : Merci d'être venu[/e]. Je ne savais plus quoi faire. Je ne pensais pas que trois enfants, c'était ça.\n\n" +
        "[Landry/Sarah] : C'est la dernière fois que je fais une chose pareille.\n\n" +
        "{amour} : Pourquoi ? Tu viens de m'aider.\n\n" +
        "[Landry/Sarah] : Je t'ai [dépannée/dépanné]. Je ne vais pas remplacer [son père/sa mère].\n\n" +
        "{amour} regarde l'heure.\n\n" +
        "{amour} : Bon. Je dois aller travailler, je suis très en retard. Je te les laisse.\n\n" +
        "[Landry/Sarah] : Pardon ? Certainement pas.\n\n" +
        "{amour} : Je n'ai pas le choix.\n\n" +
        "[Landry/Sarah] : Alors rends-les à [son père/sa mère]. Ce sont ses enfants.\n\n" +
        "{amour} : Si je les rends, c'est comme si [il gagnait/elle gagnait].\n\n" +
        "[Landry/Sarah] : Ce n'est pas une question de gagner. C'est une question de choisir. Soit tu les rends et tu continues ta vie, soit tu arrêtes de travailler et tu restes ici avec eux. Mais moi je ne porterai pas ça.\n\n" +
        "[Il hésite/Elle hésite]. Puis :\n\n" +
        "[Landry/Sarah] : Et puis il y a autre chose. Je voulais te le dire ce soir, au dîner. Mais bon.\n\n" +
        "{amour} : Dis-moi.\n\n" +
        "[Landry/Sarah] : On attend un enfant.\n\n" +
        "Un silence. Puis un grand sourire.\n\n" +
        "{amour} : C'est vrai ?\n\n" +
        "[Landry/Sarah] : C'est vrai.\n\n" +
        "Ils s'embrassent au milieu de mon salon, au-dessus d'une couche sale que personne n'a ramassée.\n\n" +
        "[Landry/Sarah] : Alors tu comprends pourquoi ces enfants ne peuvent pas rester ici. Rends-les. Et après, on se marie et on s'installe.\n\n" +
        "{amour} : D'accord. De toute façon, j'en aurai d'autres avec toi. Qu'[il parte/elle parte] avec les siens. Ils pleurent trop et ils font trop caca.\n\n" +
        "Le bébé se remet à pleurer.\n\n" +
        "[Landry/Sarah] : Laisse-la pleurer deux minutes. Aujourd'hui je veux juste profiter.\n\n" +
        "Et ils se sont regardés, tendrement, pendant que ma fille de six mois hurlait dans la pièce d'à côté.\n\n" +
        "C'est à ce moment-là que la porte d'entrée s'est ouverte.",
      suivant: "le-depart",
    },
    {
      id: "le-depart",
      titre: "Quelques heures seulement",
      chapitre: 6,
      episode: 22,
      texte:
        "J'entre.\n\n" +
        "{amour} : {prenom} ? Tu étais où ?\n\n" +
        "Je ne réponds pas. J'entends ma fille et je vais droit sur elle. Je la prends, je la cale contre moi, je la berce.\n\n" +
        "Moi : Ma princesse. Maman est là. C'est fini.\n\n" +
        "Elle se calme en quarante secondes. Elle se calme toujours en quarante secondes.\n\n" +
        "Alors seulement je me retourne. Je regarde {amour}. Je regarde [Landry/Sarah], debout dans mon salon, un torchon à la main.\n\n" +
        "Moi : Je suis [sorti/sortie] quelques heures.\n\n" +
        "Moi : Quelques heures seulement. Et pendant ce temps, <le père/la mère> de mes enfants n'a pas été capable de s'en occuper.\n\n" +
        "Je regarde mes trois enfants.\n\n" +
        "Moi : Depuis leur naissance, je les nourris, je les lave, je les habille, je me lève la nuit, je veille quand ils sont malades. Tous les jours. Sans demander d'aide.\n\n" +
        "Moi : Et toi, tu n'as pas tenu trois heures avant d'appeler quelqu'un.\n\n" +
        "[Landry/Sarah] croise les bras. Je continue.\n\n" +
        "Moi : Tu sais ce qui me fait le plus mal ? Je t'avais demandé une nounou. Je t'avais dit que je n'y arrivais plus. Que trois enfants en bas âge, une maison et tout le reste, ce n'était pas tenable.\n\n" +
        "Moi : Et tu m'as répondu que tu ne paierais pas quelqu'un pour faire mon travail. Que j'étais leur parent, et que c'était tout.\n\n" +
        "Je fais un pas.\n\n" +
        "Moi : Alors explique-moi. Pourquoi aujourd'hui, toi, tu as eu besoin d'appeler quelqu'un pour tes propres enfants ?\n\n" +
        "{amour} ne répond pas.\n\n" +
        "Moi : Pendant cinq ans j'ai fait ça. Jour après jour. Nuit après nuit. Et jamais tu ne t'es demandé si j'étais fatigué[/e]. Jamais.\n\n" +
        "Je regarde [Landry/Sarah].\n\n" +
        "Moi : Et le plus drôle, c'est que tu as préféré appeler ta maîtresse plutôt que ma mère.\n\n" +
        "[Il détourne/Elle détourne] les yeux.\n\n" +
        "Moi : Tu m'as tellement [habitué/habituée] à tout faire seul[/e] que tu as fini par croire que c'était normal. Que je ne pouvais pas être fatigué[/e]. Que je devais être disponible à chaque seconde.\n\n" +
        "Moi : Aujourd'hui, en une matinée, tu viens de comprendre ce que je vis depuis cinq ans.\n\n" +
        "Je pose la petite, enfin calme, dans son transat.\n\n" +
        "Et là je dis la phrase que ma mère m'a fait répéter trois fois dans la voiture.\n\n" +
        "Moi : Voilà. Vous n'avez qu'à continuer tous les deux. Moi, je me libère de toutes ces charges. Je te quitte. Je prends mes affaires et je pars. Tu élèveras tes enfants comme tu veux.\n\n" +
        "{amour} me regarde, [surpris/surprise].\n\n" +
        "{amour} : Tu abandonnes tes enfants aussi facilement ?\n\n" +
        "Moi : Pourquoi pas. Je ne veux pas d'enfants autour de moi pendant que je refais ma vie.\n\n" +
        "Je monte. Je ferme la porte de la chambre derrière moi et je m'appuie dessus, et là seulement je me mets à trembler.\n\n" +
        "En bas, j'entends.\n\n" +
        "[Landry/Sarah] : Tu vas vraiment [le/la] laisser partir refaire sa vie pendant que nous, on élève ses enfants ?\n\n" +
        "Silence.\n\n" +
        "[Landry/Sarah] : Si [il part/elle part] en les laissant ici, moi aussi je m'en vais. Je n'élèverai pas les enfants de quelqu'un d'autre.\n\n" +
        "{amour} : D'accord, c'est bon. De toute façon j'en aurai d'autres avec toi.\n\n" +
        "Je ferme les yeux dans la chambre. Ça a marché.\n\n" +
        "Je redescends avec les deux valises que j'avais faites il y a des semaines et jamais défaites.\n\n" +
        "{amour} regarde les valises. Puis les enfants. Puis moi.\n\n" +
        "{amour} : Tu pars avec tes enfants, je...\n\n" +
        "Moi : Ah. Tu ne peux finalement pas t'en occuper ?\n\n" +
        "{amour} : Ne me fais pas la morale. Prends-les et dégage de chez moi.\n\n" +
        "[Landry/Sarah] s'approche.\n\n" +
        "[Landry/Sarah] : Et n'oublie rien. Je vais jeter tout ce que tu as touché dans cette maison. Je renouvelle tout.\n\n" +
        "Moi : Ce ne serait pas plus simple de renouveler la maison ? Parce que j'en ai touché tous les coins.\n\n" +
        "[Il ne répond pas/Elle ne répond pas].\n\n" +
        "{amour} : Ça suffit. Sors. Et ne m'appelle jamais. C'est terminé.\n\n" +
        "Je ne réponds pas.\n\n" +
        "Je sors les affaires. Je prends mes trois enfants, un sur le dos, un dans chaque main.\n\n" +
        "Avant de partir, je pose les clés sur la table de la salle à manger. Le bruit qu'elles font est le dernier bruit que je fais dans cette maison.\n\n" +
        "Moi : Adieu, {amour}.\n\n" +
        "Je me tourne vers [Landry/Sarah].\n\n" +
        "Moi : Et bonne chance pour ta nouvelle vie. J'espère sincèrement que tu auras tout ce que tu mérites dans cette maison.\n\n" +
        "Je sors. Mes larmes coulent, mais je ne me retourne pas.\n\n" +
        "Dehors, la voiture est déjà chargée. Dalanda ouvre les portières.\n\n" +
        "On installe les enfants. On monte. La voiture démarre.\n\n" +
        "Dalanda : Ça a marché.\n\n" +
        "Je regarde mes trois enfants sur la banquette. Et pour la première fois depuis des mois, ce qui me monte à la gorge n'est pas de la peur.\n\n" +
        "Moi : Tu ne sais pas à quel point je suis [heureux/heureuse] de les avoir récupérés.\n\n" +
        "Dalanda me prend la main.\n\n" +
        "La voiture s'éloigne. Je n'ai plus de maison, plus d'argent, plus <de mari/d'épouse>, et aucune idée de ce qui m'attend.\n\n" +
        "Mais je suis [parti/partie] avec mes enfants.",
      suivant: "la-loterie",
    },
    {
      id: "la-loterie",
      titre: "Les résultats sont sortis",
      chapitre: 6,
      episode: 23,
      texte:
        "Quelques jours passent.\n\n" +
        "On dort à quatre dans une chambre. La petite se réveille encore deux fois par nuit. Je n'ai pas d'argent, pas de travail, et quand je fais le compte de ce que je possède, ça tient dans deux valises et une poussette.\n\n" +
        "Et pourtant je dors mieux qu'en cinq ans.\n\n" +
        "Je suis assis[/e] sur le lit, en train de faire manger le bébé, quand ma mère apparaît dans l'encadrement de la porte.\n\n" +
        "Elle pleure.\n\n" +
        "Je repose la cuillère.\n\n" +
        "Moi : Maman ? Qu'est-ce qu'il y a ?\n\n" +
        "Elle ne répond pas.\n\n" +
        "Moi : Maman, parle-moi. Il est arrivé quelque chose à quelqu'un ?\n\n" +
        "Elle secoue la tête.\n\n" +
        "Maman : Non. Il n'est rien arrivé de grave.\n\n" +
        "Moi : Alors pourquoi tu pleures ?\n\n" +
        "Elle s'approche, elle s'assoit sur le bord du lit, et elle reste silencieuse encore quelques secondes.\n\n" +
        "Maman : Les résultats sont sortis.\n\n" +
        "Moi : Quels résultats ?\n\n" +
        "Maman : La loterie.\n\n" +
        "Je mets deux secondes.\n\n" +
        "Moi : La loterie des visas ? Maman, on a joué il y a six ans. On a perdu. Pourquoi les résultats sortiraient maintenant ?\n\n" +
        "Ma mère baisse les yeux.\n\n" +
        "Maman : Tu ne sais pas tout.\n\n" +
        "Moi : Comment ça ?\n\n" +
        "Maman : Chaque année, j'ai continué à jouer.\n\n" +
        "Moi : Pour toi ?\n\n" +
        "Maman : Pour moi. Et pour vous.\n\n" +
        "Moi : Pour nous ?\n\n" +
        "Maman : Cette année j'ai fait autrement. J'ai inscrit ta sœur et toi, puis tes deux frères.\n\n" +
        "Moi : Je ne savais même pas que tu continuais.\n\n" +
        "Maman : Je ne voulais pas vous donner de faux espoirs. Chaque année je remplissais les papiers avec vos informations, et je ne disais rien. J'attendais le jour où il y aurait enfin une bonne nouvelle.\n\n" +
        "Mon cœur commence à cogner.\n\n" +
        "Moi : Et cette année ?\n\n" +
        "Elle se remet à pleurer.\n\n" +
        "Maman : Cette année, la chance a décidé de nous regarder.\n\n" +
        "Moi : Maman. Qu'est-ce que tu essaies de me dire ?\n\n" +
        "Elle prend ma main dans les siennes.\n\n" +
        "Maman : Ta sœur et toi, vous êtes [sélectionnés/sélectionnées]. Vous partez aux États-Unis.\n\n" +
        "Je reste [figé/figée].\n\n" +
        "Moi : Quoi ?\n\n" +
        "Maman : Toutes les deux. C'est écrit.\n\n" +
        "Je porte une main à ma bouche. Pendant quelques secondes je ne réalise rien du tout.\n\n" +
        "Après tout ce que je viens de vivre. Au moment exact où je pensais que plus rien ne pouvait bouger.\n\n" +
        "Moi : Maman... tu es sérieuse ?\n\n" +
        "Elle hoche la tête en pleurant.\n\n" +
        "Maman : Oui, mon enfant.\n\n" +
        "Et puis, très vite, la joie se cogne contre la seule question qui compte.\n\n" +
        "Je regarde mes trois enfants par terre, qui jouent avec une bouteille vide.\n\n" +
        "Moi : Et eux ?\n\n" +
        "Ma mère ne répond pas tout de suite. Parce qu'elle sait, et parce que je sais aussi.\n\n" +
        "Un visa de loterie ne se partage pas. Pas tout de suite. Il faut partir, s'installer, travailler, régulariser, et faire venir. Ça prend des années.\n\n" +
        "Maman : Je les garde.\n\n" +
        "Moi : Maman...\n\n" +
        "Maman : Je les garde, et toi tu construis. C'est la seule façon.\n\n" +
        "Je regarde ma fille de six mois qui vient de comprendre comment on tape sur une bouteille.\n\n" +
        "Et je prends la décision la plus dure de toute ma vie.",
      suivant: "retour",
    },
    {
      id: "retour",
      titre: "Six ans",
      chapitre: 7,
      episode: 24,
      texte:
        "Six ans.\n\n" +
        "Je suis dans l'avion, le front contre le hublot, et mon cœur cogne comme si j'avais vingt ans.\n\n" +
        "Partir sans mes enfants a été la décision la plus dure de ma vie. Ma mère avait promis. Je lui ai fait confiance parce que je n'avais rien d'autre à quoi me tenir.\n\n" +
        "Pour le billet, elle a emprunté. J'ai remboursé au bout de huit mois, jusqu'au dernier franc.\n\n" +
        "À l'arrivée, ma sœur et moi avons été [logés/logées] quelque temps chez une connaissance de Dalanda. On n'avait rien. On était venues avec l'idée de travailler, d'économiser, et de construire quelque chose de meilleur.\n\n" +
        "Les papiers sont arrivés au bout de six semaines. À partir de là, je n'ai plus arrêté.\n\n" +
        "Deux emplois. Le matin, le soir, les week-ends. Certains jours je ne savais plus dans quelle ville j'étais. Mais chaque fois que je pensais à mes enfants, je trouvais où puiser.\n\n" +
        "Ma sœur n'en avait qu'un. Dès qu'on a été un peu stables, je l'ai [inscrit/inscrite] à l'école. Elle travaillait avec moi pendant les vacances et retournait en classe à la rentrée.\n\n" +
        "Il y a eu des mois où on a eu peur. Des mois où on s'est demandé si tout ça servait à quelque chose.\n\n" +
        "On a tenu.\n\n" +
        "Aujourd'hui, j'ai la nationalité américaine. Je n'aurais jamais imaginé ça en descendant de l'avion la première fois.\n\n" +
        "Mais une partie de moi n'a jamais quitté Abidjan.\n\n" +
        "Six ans à les regarder grandir sur un écran. Six ans à entendre leurs voix sans pouvoir les prendre dans mes bras en raccrochant.\n\n" +
        "Soukeyna avait presque quatre ans. Elle en a dix. Rahim en avait deux, il en a huit. Et Ayana, ma dernière, avait six mois. Elle va en avoir sept ans, et cette fois je serai là pour les bougies.\n\n" +
        "Les démarches pour les faire venir sont lancées. Je ne sais pas combien de temps ça prendra. J'attends.\n\n" +
        "Personne ne sait que j'arrive. Ni ma mère, ni les enfants.\n\n" +
        "Une seule personne est au courant : Dalanda.\n\n" +
        "L'avion se pose à Félix-Houphouët-Boigny à dix-neuf heures. Je récupère mes bagages et je marche vers la sortie, et je la vois tout de suite, avec son mari Nel à côté d'elle.\n\n" +
        "Dalanda : {prenom} !\n\n" +
        "On se serre si fort que Nel finit par nous décoller poliment.\n\n" +
        "Dalanda : Tu m'as manqué.\n\n" +
        "Moi : Tu n'imagines même pas.\n\n" +
        "Dans la voiture, je regarde la ville défiler. Les mêmes klaxons. La même odeur. Six ans.\n\n" +
        "Moi : Et votre fille ?\n\n" +
        "Dalanda : Chez sa grand-mère. Avec la fête de demain, c'était plus simple.\n\n" +
        "Moi : C'est vrai. Trois ans de mariage. Félicitations à vous deux.\n\n" +
        "Nel : Tu seras là demain, au moins ?\n\n" +
        "Moi : Maintenant que je suis là, je ne vais pas rater ça.\n\n" +
        "La voiture s'arrête devant une maison que je n'ai jamais vue autrement qu'en photo.\n\n" +
        "Je descends. Je reste dans la cour à la regarder.\n\n" +
        "Six chambres. Une douche par chambre. Deux salons, une grande cuisine, une terrasse.\n\n" +
        "Six ans de deux emplois.\n\n" +
        "Dalanda : Tu peux être fier[/e] de toi.\n\n" +
        "Moi : Je ne l'ai pas fait [seul/seule]. Ma petite sœur travaillait avec moi à dix-sept ans pendant les vacances. Et ma mère n'a presque jamais demandé un franc : elle faisait vivre toute la maison avec son commerce pour que je puisse envoyer l'argent ici.\n\n" +
        "Dalanda : Oui. Et c'est toi qui travaillais deux fois plus que tout le monde.\n\n" +
        "On frappe. C'est mon petit frère qui ouvre. Il avait onze ans quand je suis parti[/e].\n\n" +
        "Moi : Mon Dieu. Regarde-toi.\n\n" +
        "Il ne dit rien du tout. Il me serre dans ses bras et il ne dit rien du tout.\n\n" +
        "On entre. Dans le salon, ma mère est devant la télévision avec les enfants.\n\n" +
        "Elle lève les yeux. Elle se fige.\n\n" +
        "Maman : {prenom}... ?\n\n" +
        "Et trois voix en même temps.\n\n" +
        "Soukeyna : [Papa/Maman] !\n\n" +
        "Rahim : [Papa/Maman] !\n\n" +
        "Ayana : [Papa/Maman] !\n\n" +
        "Je m'assois par terre avant qu'ils arrivent, parce que je sais que je vais tomber de toute façon.\n\n" +
        "Ils me rentrent dedans tous les trois en même temps. Je les serre, je les embrasse, je les compte, je recommence.\n\n" +
        "Moi : Mes bébés. [Papa est rentré/Maman est rentrée].\n\n" +
        "Ayana me regarde longtemps avant de venir. Elle avait six mois. Elle me connaît par un écran.\n\n" +
        "Elle finit par poser sa tête contre mon épaule, et c'est là que je lâche complètement.\n\n" +
        "Ma mère nous rejoint et me prend dans ses bras sans un mot.\n\n" +
        "Ce soir-là, je dors dans la chambre des filles, avec mes trois enfants collés contre moi.\n\n" +
        "Six ans.",
      suivant: "la-fete",
    },
    {
      id: "la-fete",
      titre: "C'est bien toi ?",
      chapitre: 7,
      episode: 25,
      texte:
        "Le lendemain soir, chez Dalanda et Nel, la cour est pleine. Trois ans de mariage, ça se fête comme il faut : les bâches, la sono trop forte, les tables qui ploient, la moitié du quartier.\n\n" +
        "Je suis là, dans une tenue que je n'aurais pas osé regarder il y a six ans. Un verre à la main. Je ris avec des gens dont j'ai oublié le nom.\n\n" +
        "Mon téléphone vibre. Je m'écarte de deux mètres pour répondre.\n\n" +
        "Moi : Bonsoir, mon amour. Tu ne dors pas encore, toi ?\n\n" +
        "Oui. Il y a quelqu'un. Depuis deux ans. Quelqu'un qui a appris les prénoms de mes trois enfants avant de me demander le mien en entier.\n\n" +
        "Je raccroche avec le sourire.\n\n" +
        "Et une voix derrière moi.\n\n" +
        "La voix : Bonsoir, belle personne.\n\n" +
        "Je me retourne encore en souriant.\n\n" +
        "Le sourire tombe.\n\n" +
        "Mon corps réagit avant ma tête. Je recule d'un pas. Mes mains se mettent à trembler, exactement comme elles tremblaient dans cette cuisine, il y a six ans, quand j'entendais la porte s'ouvrir.\n\n" +
        "Six ans. Deux emplois. Une maison. Une nationalité. Trois enfants qui dorment à trois rues d'ici.\n\n" +
        "Et il suffit d'une voix pour que tout mon corps se souvienne.\n\n" +
        "{amour} me regarde. <Il ne me reconnaît/Elle ne me reconnaît> pas tout de suite. C'est ça qui me frappe le plus : <il a dragué/elle a dragué> quelqu'un de dos sans savoir qui c'était.\n\n" +
        "Puis ses yeux changent.\n\n" +
        "{amour} : {prenom} ? C'est bien toi ?\n\n" +
        "Je ne réponds pas tout de suite.\n\n" +
        "Je regarde. Le costume est bon, mais il a une saison de retard. La montre n'est plus la même. Il y a quelque chose d'usé autour des yeux, et un pansement au coin de l'ongle du pouce, ce truc que font les gens qui s'arrachent la peau quand ils attendent.\n\n" +
        "Et j'apprendrai plus tard ce que le quartier sait déjà : que [Landry/Sarah] est [parti/partie] au bout de dix-huit mois avec l'enfant, que la maison de Cocody a été vendue, et que ce n'est pas moi qui ai eu besoin de me venger pour que les choses tournent.\n\n" +
        "Mais là, tout de suite, je ne sais rien de tout ça.\n\n" +
        "Je sais seulement qu'il y a six ans, quelqu'un m'a [frappé/frappée] devant mes enfants, m'a [chassé/chassée] de chez <lui/elle>, m'a dit que je n'étais capable de rien, et que cette personne est en face de moi en train d'attendre que je parle.\n\n" +
        "Derrière moi, la musique baisse d'un cran. Dalanda a tourné la tête. Elle a compris. Elle n'a pas bougé, mais elle a compris, et je sais que si je lève le petit doigt, elle traverse la cour.\n\n" +
        "{amour} : Tu as changé. Tu es... tu vas bien ?\n\n" +
        "Six ans que j'attends ce moment sans me l'avouer.\n\n" +
        "Et maintenant qu'il est là, il faut choisir ce que j'en fais.",
      question: "Qu'est-ce que je fais de [cette femme/cet homme] devant moi ?",
      choix: [
        {
          libelle: "Je lui règle son compte. <Il va/Elle va> payer, légalement.",
          pose: { verdict: "justice" },
          suivant: "fin",
        },
        {
          libelle: "Rien. <Il ne mérite/Elle ne mérite> même pas ma colère.",
          pose: { verdict: "oubli" },
          suivant: "fin",
        },
      ],
    },
];
