"use client";

import { useMemo, useReducer, useState } from "react";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { tirerAmour, trouverNoeud } from "@/lib/moteur";
import { origineDuParcours, signaler } from "@/lib/mesure";
import { ETAT_INITIAL, creerReducteur } from "@/lib/parcours";
import EcranFin from "./EcranFin";
import EcranHistoire from "./EcranHistoire";
import EcranPause from "./EcranPause";
import EcranPrenom from "./EcranPrenom";

/* Le parcours entier tient dans une seule route : une navigation par noeud
   ajouterait huit allers-retours pour afficher du texte deja charge
   (docs/FRONTEND.md §2). La logique d'avancement, elle, vit dans lib/parcours.

   La borne du jour arrive en props, calculee par le Server Component parent :
   ce composant ne lit jamais l'horloge, sinon ce serait celle du telephone. */

type Props = {
  chapitresOuverts: number;
  episodesOuverts: number;
  episodesSelonPosture: number;
  relance: string;
};

export default function Parcours({
  chapitresOuverts,
  episodesOuverts,
  episodesSelonPosture,
  relance,
}: Props) {
  /* Memoise sur la borne : un reducteur recree a chaque rendu ferait repartir
     useReducer de son etat initial et renverrait le lecteur a l'ecran du prenom. */
  const reducteur = useMemo(() => creerReducteur(chapitresOuverts), [chapitresOuverts]);
  const [etat, envoyer] = useReducer(reducteur, ETAT_INITIAL);
  /* Hors du reducteur : ce n'est pas une variable narrative, seulement une
     information de mesure transmise a l'enregistrement. */
  const [amourSaisi, setAmourSaisi] = useState(false);

  if (etat.etape === "prenom") {
    return (
      <EcranPrenom
        onDemarrer={(prenom, genre, amourDuJoueur) => {
          setAmourSaisi(amourDuJoueur !== "");
          signaler("demarrage", origineDuParcours(window.location.search));
          envoyer({
            type: "demarrer",
            variables: {
              prenom,
              genre,
              amour: amourDuJoueur || tirerAmour(categorie, genre),
            },
            tirage: Math.random(),
          });
        }}
      />
    );
  }

  if (etat.etape === "pause") {
    return (
      <EcranPause
        variables={etat.variables}
        chapitre={etat.chapitre}
        episodes={episodesOuverts}
        episodesSelonPosture={episodesSelonPosture}
        relance={relance}
        onRecommencer={() => envoyer({ type: "recommencer" })}
      />
    );
  }

  if (etat.etape === "fin") {
    return (
      <EcranFin
        variables={etat.variables}
        amourSaisi={amourSaisi}
        onRecommencer={() => envoyer({ type: "recommencer" })}
      />
    );
  }

  return (
    <EcranHistoire
      noeud={trouverNoeud(categorie, etat.noeudId)}
      variables={etat.variables}
      episodes={episodesOuverts}
      onChoisir={(choix) => envoyer({ type: "choisir", choix, tirage: Math.random() })}
      onAvancer={() => envoyer({ type: "avancer", tirage: Math.random() })}
    />
  );
}
