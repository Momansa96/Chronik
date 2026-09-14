import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { appliquerChoix, appliquerTirage, trouverNoeud } from "@/lib/moteur";
import type { Choix, Variables } from "@/types/narration";

/* La progression du parcours est de la logique pure : elle vit dans lib/ et non
   dans le composant, sinon elle ne serait testable qu'a travers un navigateur. */

export type Etat =
  | { etape: "prenom" }
  | { etape: "histoire"; noeudId: string; variables: Variables }
  /* Le chapitre qu'on vient de terminer, pas celui qui s'ouvrira : c'est lui
     qui porte le teaser a afficher sur la pause. */
  | { etape: "pause"; variables: Variables; chapitre: number }
  | { etape: "fin"; variables: Variables };

/* Les tirages sont faits par l'appelant et passes dans l'action : le reducteur
   reste pur, sinon le double rendu de StrictMode changerait l'histoire. */
export type Action =
  | { type: "demarrer"; variables: Variables; tirage: number }
  | { type: "choisir"; choix: Choix; tirage: number }
  | { type: "avancer"; tirage: number }
  | { type: "recommencer" };

export const ETAT_INITIAL: Etat = { etape: "prenom" };

/* Le reducteur est fabrique pour un nombre de chapitres ouverts, calcule sur le
   serveur et descendu jusqu'ici. Il reste donc pur, et deux tests peuvent jouer
   le meme parcours a deux dates differentes sans toucher a l'horloge.

   La borne se lit maintenant sur le noeud OU L'ON VA, alors qu'elle se lisait
   sur celui qu'on quitte : le recit entier est dans le bundle, un chapitre pas
   encore ouvert existe donc, et on peut lire son numero. Un identifiant faux,
   lui, reste une erreur bruyante de trouverNoeud — il ne se deguise pas en
   pause au milieu du recit. */
export function creerReducteur(chapitresOuverts: number) {
  function entrer(noeudId: string, variables: Variables, tirage: number, quitte: number): Etat {
    if (noeudId === "fin") return { etape: "fin", variables };
    const noeud = trouverNoeud(categorie, noeudId);
    if (noeud.chapitre > chapitresOuverts) {
      return { etape: "pause", variables, chapitre: quitte };
    }
    return {
      etape: "histoire",
      noeudId,
      variables: appliquerTirage(noeud, variables, () => tirage),
    };
  }

  return function reducteur(etat: Etat, action: Action): Etat {
    switch (action.type) {
      case "demarrer":
        return entrer(categorie.noeudInitial, action.variables, action.tirage, 0);

      case "choisir": {
        if (etat.etape !== "histoire") return etat;
        const quitte = trouverNoeud(categorie, etat.noeudId).chapitre;
        return entrer(
          action.choix.suivant,
          appliquerChoix(etat.variables, action.choix),
          action.tirage,
          quitte,
        );
      }

      case "avancer": {
        if (etat.etape !== "histoire") return etat;
        const noeud = trouverNoeud(categorie, etat.noeudId);
        if (!noeud.suivant) return etat;
        return entrer(noeud.suivant, etat.variables, action.tirage, noeud.chapitre);
      }

      case "recommencer":
        return ETAT_INITIAL;
    }
  };
}
