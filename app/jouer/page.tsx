"use client";

import { useReducer } from "react";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import { tirerAmour, trouverNoeud } from "@/lib/moteur";
import { ETAT_INITIAL, reducteur } from "@/lib/parcours";
import EcranFin from "./EcranFin";
import EcranHistoire from "./EcranHistoire";
import EcranPrenom from "./EcranPrenom";

/* Le parcours entier tient dans une seule route : une navigation par noeud
   ajouterait huit allers-retours pour afficher du texte deja charge
   (docs/FRONTEND.md §2). La logique d'avancement, elle, vit dans lib/parcours. */

export default function Jouer() {
  const [etat, envoyer] = useReducer(reducteur, ETAT_INITIAL);

  if (etat.etape === "prenom") {
    return (
      <EcranPrenom
        onDemarrer={(prenom, genre, amourSaisi) =>
          envoyer({
            type: "demarrer",
            variables: {
              prenom,
              genre,
              amour: amourSaisi || tirerAmour(categorie, genre),
            },
            tirage: Math.random(),
          })
        }
      />
    );
  }

  if (etat.etape === "fin") {
    return (
      <EcranFin
        variables={etat.variables}
        onRecommencer={() => envoyer({ type: "recommencer" })}
      />
    );
  }

  return (
    <EcranHistoire
      noeud={trouverNoeud(categorie, etat.noeudId)}
      variables={etat.variables}
      onChoisir={(choix) => envoyer({ type: "choisir", choix, tirage: Math.random() })}
      onAvancer={() => envoyer({ type: "avancer", tirage: Math.random() })}
    />
  );
}
