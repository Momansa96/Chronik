import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import {
  chapitresOuverts,
  episodesOuverts,
  episodesSelonPosture,
  etiquetteProchainChapitre,
} from "@/lib/livraison";
import Parcours from "./Parcours";

/* Server Component mince, dont le seul travail est de dater la borne. C'est ici
   que l'horloge est lue, et nulle part ailleurs : sur le client, ce serait celle
   du telephone, et un appareil mal regle ouvrirait le dernier chapitre le
   premier jour.

   Un chapitre s'ouvre a 06h00 UTC — l'heure d'Abidjan. La page est donc
   regeneree au plus toutes les quinze minutes : un lecteur qui arrive a 06h05
   ne doit pas lire une version mise en cache la veille, et quatre-vingt-seize
   rendus par jour ne coutent rien (SPEC.md §2). */
export const revalidate = 900;

export default function Jouer() {
  const maintenant = new Date();
  const ouverts = chapitresOuverts(categorie, maintenant);

  return (
    <Parcours
      chapitresOuverts={ouverts}
      episodesOuverts={episodesOuverts(categorie, ouverts)}
      episodesSelonPosture={episodesSelonPosture(categorie, ouverts)}
      relance={etiquetteProchainChapitre(categorie, ouverts, maintenant)}
    />
  );
}
