import { ImageResponse } from "next/og";
import ApercuPartage, { TAILLE_APERCU, optionsApercu } from "@/components/ApercuPartage";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { lireChronique, variablesDe } from "@/lib/chroniques";
import { interpoler, trouverFin } from "@/lib/moteur";

export const size = TAILLE_APERCU;
export const contentType = "image/png";
export const alt = "Chronik — la fin d’une chronique";

/* Un lien mort qui casse l'apercu casse la confiance dans tous les autres liens
   partages : une chronique introuvable, supprimee ou illisible retombe sur
   l'image generique de l'application, jamais sur une erreur. */
async function finPartagee(id: string) {
  try {
    const chronique = await lireChronique(id);
    if (!chronique) return null;

    const variables = variablesDe(chronique);
    return {
      surtitre: `La chronique de ${chronique.prenom}`,
      titre: interpoler(trouverFin(categorie, variables).titre, variables),
    };
  } catch (erreur) {
    console.error("[chronik] apercu de chronique impossible", id, erreur);
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const fin = await finPartagee(id);

  if (!fin) {
    return new ImageResponse(
      (
        <ApercuPartage
          titre="Entre ton prénom. Deviens le personnage principal."
          invitation="Une chronique en deux minutes."
        />
      ),
      await optionsApercu(false),
    );
  }

  return new ImageResponse(
    (
      <ApercuPartage
        surtitre={fin.surtitre}
        titre={fin.titre}
        invitation="Et toi, ça finit comment ?"
      />
    ),
    await optionsApercu(true),
  );
}
