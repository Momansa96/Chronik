/* Forme des donnees narratives. Le moteur ne connait aucun texte : il ne sait
   que resoudre, interpoler et avancer. Tout ce qui se lit vit dans contenu/. */

export type Genre = "h" | "f";
export type Posture = "face" | "silence";
export type Verdict = "justice" | "oubli";

export type Variables = {
  prenom: string;
  genre: Genre;
  amour: string;
  posture?: Posture;
  /* Vrai quand la famille repond a l'appel du chapitre 5. Tire, jamais choisi :
     c'est le seul endroit ou l'histoire echappe au joueur, et c'est voulu. */
  appui?: boolean;
  verdict?: Verdict;
};

/* Un texte declare sa dependance a une variable ; il ne l'exprime pas par une
   fonction. contenu/ reste des donnees pures, relisibles et modifiables par
   quelqu'un qui n'ecrit pas de code.

   La forme est recursive : un episode peut varier selon le genre PUIS, dans
   chaque branche, selon la posture. Une forme plate obligerait a recopier la
   variante de genre dans chaque cas de posture, donc a la corriger deux fois. */
export type Texte =
  | string
  | { selon: "genre"; cas: Record<Genre, Texte> }
  | { selon: "posture"; cas: Record<Posture, Texte> }
  | { selon: "appui"; cas: { oui: Texte; non: Texte } };

export type Choix = {
  libelle: Texte;
  pose?: { posture: Posture } | { verdict: Verdict };
  suivant: string;
};

export type Noeud = {
  id: string;
  /* Titre affiche en tete d'episode. Ce qui fait passer le produit d'un texte a
     un feuilleton, et ce qui rend un episode citable
     (docs/DIRECTION-ARTISTIQUE.md §7). */
  titre: string;
  /* Chapitre et numero d'episode sont portes par le noeud, jamais deduits de sa
     position : l'arbre se ramifie, un compteur deduit mentirait des qu'une
     branche sautera un noeud. */
  chapitre: number;
  episode: number;
  texte: Texte;
  question?: Texte;
  choix?: Choix[];
  /* Seul noeud a tirage aleatoire. Isole ici pour que le parcours reste
     testable et que le rendu ne diverge pas entre serveur et client. */
  tirage?: "appui";
  /* "fin" est reserve : il designe la fin calculee, pas un noeud. */
  suivant?: string;
};

export type Fin = {
  id: string;
  titre: string;
  texte: Texte;
  morale: Texte;
};

export type Categorie = {
  id: string;
  titre: string;
  /* Affiche avant la saisie du prenom. Le recit contient des violences
     conjugales : le lecteur doit pouvoir refuser d'entrer, pas le decouvrir
     au chapitre 4 avec son propre prenom dans la scene. */
  avertissement: string;
  /* Affiche sur l'ecran de fin, apres la morale. Une chronique qui met en scene
     des violences et n'indique aucun recours laisse le lecteur concerne sans
     rien. */
  aide: string;
  /* Un chapitre porte un nom : un compteur seul decourage, un nom seul perd le
     lecteur qui revient (docs/DIRECTION-ARTISTIQUE.md §7). */
  chapitres: string[];
  /* Bornes de la livraison en cours. Le recit complet vit dans contenu/ ;
     seuls les chapitres jusqu'a `chapitres` sont jouables, et le parcours
     s'arrete sur l'ecran de pause en arrivant au suivant.
     Publier la suite se fait en changeant ces deux nombres — c'est pour ca
     qu'ils sont cote a cote : un seul des deux qui bouge, et le repere
     "EPISODE 03 / 07" ment.
     `episodes` compte le parcours le plus long DANS ces chapitres ; il se
     declare au lieu de se compter, puisque les branches sautent des noeuds. */
  livraison: {
    chapitres: number;
    episodes: number;
    /* Noeuds depuis lesquels la suite n'est pas encore publiee. Declares, pas
       deduits : le noeud d'arrivee ne figure pas dans ce fichier, on ne peut
       donc pas lire son chapitre pour decider. Le declarer garde la propriete
       qui compte — un `suivant` inconnu qui n'est pas liste ici reste une
       erreur bruyante, et non une pause silencieuse au milieu du recit. */
    derniers: string[];
  };

  /* Affiche quand le parcours atteint un chapitre non publie. Ce n'est pas une
     fin : aucune variable n'est encore posee, il n'y a donc rien a calculer ni
     a partager d'une chronique. C'est un rendez-vous. */
  pause: { titre: string; texte: Texte; relance: string };
  noeudInitial: string;
  noeuds: Noeud[];
  fins: Fin[];
  /* Prenoms tires pour l'epoux quand l'utilisateur n'en saisit pas.
     La cle est le genre du JOUEUR : on tire dans le pool oppose. */
  prenomsAmour: Record<Genre, string[]>;
};
