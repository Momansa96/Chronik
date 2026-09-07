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

const MARQUEURS = /\{(prenom|amour)\}|\[([^/\]]+)\/([^/\]]+)\]/g;

/* Remplace {prenom}, {amour} et les accords [masculin/feminin].
   L'accord porte toujours sur le joueur, jamais sur {amour} : son genre est
   l'oppose de celui du joueur (contenu/amour-et-trahison.ts). */
export function interpoler(texte: string, variables: Variables): string {
  return texte.replace(MARQUEURS, (_, cle, masculin, feminin) => {
    if (cle === "prenom") return variables.prenom;
    if (cle === "amour") return variables.amour;
    return variables.genre === "h" ? masculin : feminin;
  });
}

/* Un texte declare sa dependance a une variable ; le moteur la resout ici.
   Une variable manquante est une erreur de parcours, pas un cas a rattraper :
   afficher la mauvaise branche serait pire que de tomber. */
export function resoudreTexte(texte: Texte, variables: Variables): string {
  if (typeof texte === "string") return interpoler(texte, variables);

  if (texte.selon === "posture") {
    if (!variables.posture) {
      throw new Error("resoudreTexte : posture attendue mais non posee");
    }
    return interpoler(texte.cas[variables.posture], variables);
  }

  if (variables.doute === undefined) {
    throw new Error("resoudreTexte : doute attendu mais non tire");
  }
  return interpoler(texte.cas[variables.doute ? "oui" : "non"], variables);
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
  doute: boolean,
  verdict: Verdict,
): string {
  return `${posture}_${doute ? "doute" : "serein"}_${verdict}`;
}

export function trouverFin(categorie: Categorie, variables: Variables): Fin {
  const { posture, doute, verdict } = variables;
  if (!posture || doute === undefined || !verdict) {
    throw new Error("trouverFin : parcours incomplet");
  }
  const id = calculerFinId(posture, doute, verdict);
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

export function tirerDoute(alea: Alea = Math.random): boolean {
  return alea() < 0.5;
}

/* Applique le tirage porte par un noeud, s'il en porte un et si la variable
   n'a pas deja ete tiree : repasser sur le noeud ne doit pas changer l'histoire. */
export function appliquerTirage(
  noeud: Noeud,
  variables: Variables,
  alea: Alea = Math.random,
): Variables {
  if (noeud.tirage !== "doute" || variables.doute !== undefined) return variables;
  return { ...variables, doute: tirerDoute(alea) };
}

export function appliquerChoix(variables: Variables, choix: Choix): Variables {
  return choix.pose ? { ...variables, ...choix.pose } : variables;
}
