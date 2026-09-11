import type {
  Categorie,
  Choix,
  Fin,
  Genre,
  Noeud,
  Posture,
  Texte,
  Variables,
  Verdict,
} from "@/types/narration";

/* Le moteur ne connait aucun texte : il ne sait que resoudre, interpoler et
   avancer. Tout ce qui se lit vit dans contenu/. */

const MARQUEURS =
  /\{(prenom|amour)\}|\[([^/\]]*)\/([^/\]]*)\]|<([^/>]*)\/([^/>]*)>/g;

/* Remplace {prenom}, {amour} et les deux notations d'accord.

   Deux notations, parce qu'une seule obligeait a inverser mentalement l'ordre
   des variantes des qu'on parlait de l'epoux, et qu'une inversion mentale finit
   toujours par etre oubliee quelque part :

   - [masculin/feminin] accorde sur le JOUEUR  — « je suis [pret/prete] »
     Une variante peut etre vide : « reveille[/e] » donne reveille ou reveillee.
   - <masculin/feminin> accorde sur {amour}    — « <il/elle> ne repond pas »

   Le genre de {amour} est toujours l'oppose de celui du joueur : il n'est donc
   pas stocke, il se deduit. Une scene qui differe par plus qu'un accord ne
   passe pas par ces notations mais par `selon: "genre"`. */
export function interpoler(texte: string, variables: Variables): string {
  const joueurMasculin = variables.genre === "h";
  return texte.replace(
    MARQUEURS,
    (_, cle, joueurM, joueurF, amourM, amourF) => {
      if (cle === "prenom") return variables.prenom;
      if (cle === "amour") return variables.amour;
      if (joueurM !== undefined) return joueurMasculin ? joueurM : joueurF;
      return joueurMasculin ? amourF : amourM;
    },
  );
}

/* Un texte declare sa dependance a une variable ; le moteur la resout ici, en
   descendant tant que la forme reste un embranchement.
   Une variable manquante est une erreur de parcours, pas un cas a rattraper :
   afficher la mauvaise branche serait pire que de tomber. */
export function resoudreTexte(texte: Texte, variables: Variables): string {
  if (typeof texte === "string") return interpoler(texte, variables);

  if (texte.selon === "genre") {
    return resoudreTexte(texte.cas[variables.genre], variables);
  }

  if (texte.selon === "posture") {
    if (!variables.posture) {
      throw new Error("resoudreTexte : posture attendue mais non posee");
    }
    return resoudreTexte(texte.cas[variables.posture], variables);
  }

  if (variables.appui === undefined) {
    throw new Error("resoudreTexte : appui attendu mais non tire");
  }
  return resoudreTexte(texte.cas[variables.appui ? "oui" : "non"], variables);
}

export function trouverNoeud(categorie: Categorie, id: string): Noeud {
  const noeud = categorie.noeuds.find((n) => n.id === id);
  if (!noeud) throw new Error(`trouverNoeud : noeud inconnu "${id}"`);
  return noeud;
}

/* La fin est calculee, jamais choisie. La meme fonction tourne cote serveur
   pour recalculer fin_id (docs/BACKEND.md §3) : aucune divergence possible. */
export function calculerFinId(
  posture: Posture,
  appui: boolean,
  verdict: Verdict,
): string {
  return `${posture}_${appui ? "appui" : "solitude"}_${verdict}`;
}

export function trouverFin(categorie: Categorie, variables: Variables): Fin {
  const { posture, appui, verdict } = variables;
  if (!posture || appui === undefined || !verdict) {
    throw new Error("trouverFin : parcours incomplet");
  }
  const id = calculerFinId(posture, appui, verdict);
  const fin = categorie.fins.find((f) => f.id === id);
  if (!fin) throw new Error(`trouverFin : fin inconnue "${id}"`);
  return fin;
}

/* L'aleatoire est injecte pour que le parcours reste testable et que le rendu
   ne diverge pas entre serveur et client. */
export type Alea = () => number;

export function tirerAmour(
  categorie: Categorie,
  genre: Genre,
  alea: Alea = Math.random,
): string {
  const pool = categorie.prenomsAmour[genre];
  return pool[Math.floor(alea() * pool.length)];
}

export function tirerAppui(alea: Alea = Math.random): boolean {
  return alea() < 0.5;
}

/* Applique le tirage porte par un noeud, s'il en porte un et si la variable
   n'a pas deja ete tiree : repasser sur le noeud ne doit pas changer l'histoire. */
export function appliquerTirage(
  noeud: Noeud,
  variables: Variables,
  alea: Alea = Math.random,
): Variables {
  if (noeud.tirage !== "appui" || variables.appui !== undefined) return variables;
  return { ...variables, appui: tirerAppui(alea) };
}

export function appliquerChoix(variables: Variables, choix: Choix): Variables {
  return choix.pose ? { ...variables, ...choix.pose } : variables;
}
