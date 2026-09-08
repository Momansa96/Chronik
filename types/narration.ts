/* Forme des donnees narratives. Le moteur qui les consomme arrive en S2 ;
   ici on ne decrit que la structure. */

export type Genre = "h" | "f";
export type Posture = "charme" | "prudence";
export type Verdict = "pardon" | "rupture";

export type Variables = {
  prenom: string;
  genre: Genre;
  amour: string;
  posture?: Posture;
  doute?: boolean;
  verdict?: Verdict;
};

/* Un texte peut dependre d'une variable posee plus tot. La dependance est
   declaree, pas exprimee par une fonction : contenu/ reste des donnees pures,
   relisibles et modifiables par quelqu'un qui n'ecrit pas de code. */
export type Texte =
  | string
  | { selon: "posture"; cas: Record<Posture, string> }
  | { selon: "doute"; cas: { oui: string; non: string } };

export type Choix = {
  libelle: string;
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
  question?: string;
  choix?: Choix[];
  /* Seul noeud a tirage aleatoire. Isole ici pour que le parcours reste
     testable et que le rendu ne diverge pas entre serveur et client. */
  tirage?: "doute";
  /* "fin" est reserve : il designe la fin calculee, pas un noeud. */
  suivant?: string;
};

export type Fin = {
  id: string;
  titre: string;
  texte: string;
  morale: string;
};

export type Categorie = {
  id: string;
  titre: string;
  /* Un chapitre est une nuit. Le nom donne l'ambiance, le numero donne le
     repere : un compteur seul decourage, un nom seul perd le lecteur qui
     revient (docs/DIRECTION-ARTISTIQUE.md §7). */
  chapitres: string[];
  /* Nombre total d'episodes du parcours le plus long. Sert au repere
     "EPISODE 03 / 07", donc se declare au lieu de se compter. */
  episodes: number;
  noeudInitial: string;
  noeuds: Noeud[];
  fins: Fin[];
  /* Prenoms tires pour l'interet amoureux quand l'utilisateur n'en saisit pas.
     La cle est le genre du JOUEUR : on tire dans le pool oppose. */
  prenomsAmour: Record<Genre, string[]>;
};
