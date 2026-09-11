import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { appliquerChoix, appliquerTirage, trouverNoeud } from "@/lib/moteur";
import type { Choix, Variables } from "@/types/narration";

/* La progression du parcours est de la logique pure : elle vit dans lib/ et non
   dans le composant, sinon elle ne serait testable qu'a travers un navigateur. */

export type Etat =
  | { etape: "prenom" }
  | { etape: "histoire"; noeudId: string; variables: Variables }
  | { etape: "pause"; variables: Variables }
  | { etape: "fin"; variables: Variables };

/* Les tirages sont faits par l'appelant et passes dans l'action : le reducteur
   reste pur, sinon le double rendu de StrictMode changerait l'histoire. */
export type Action =
  | { type: "demarrer"; variables: Variables; tirage: number }
  | { type: "choisir"; choix: Choix; tirage: number }
  | { type: "avancer"; tirage: number }
  | { type: "recommencer" };

export const ETAT_INITIAL: Etat = { etape: "prenom" };

/* Se lit sur le noeud qu'on quitte, jamais sur celui ou l'on va : celui-la
   n'existe pas encore dans le bundle, et l'y chercher confondrait « pas encore
   publie » avec « identifiant faux ». */
function aAtteintLaBorne(noeudId: string): boolean {
  return categorie.livraison.derniers.includes(noeudId);
}

function entrer(noeudId: string, variables: Variables, tirage: number): Etat {
  if (noeudId === "fin") return { etape: "fin", variables };
  const noeud = trouverNoeud(categorie, noeudId);
  return {
    etape: "histoire",
    noeudId,
    variables: appliquerTirage(noeud, variables, () => tirage),
  };
}

export function reducteur(etat: Etat, action: Action): Etat {
  switch (action.type) {
    case "demarrer":
      return entrer(categorie.noeudInitial, action.variables, action.tirage);

    case "choisir":
      if (etat.etape !== "histoire") return etat;
      if (aAtteintLaBorne(etat.noeudId)) return { etape: "pause", variables: etat.variables };
      return entrer(
        action.choix.suivant,
        appliquerChoix(etat.variables, action.choix),
        action.tirage,
      );

    case "avancer": {
      if (etat.etape !== "histoire") return etat;
      if (aAtteintLaBorne(etat.noeudId)) return { etape: "pause", variables: etat.variables };
      const suivant = trouverNoeud(categorie, etat.noeudId).suivant;
      if (!suivant) return etat;
      return entrer(suivant, etat.variables, action.tirage);
    }

    case "recommencer":
      return ETAT_INITIAL;
  }
}
