import { ImageResponse } from "next/og";
import ApercuPartage, { TAILLE_APERCU, optionsApercu } from "@/components/ApercuPartage";

/* L'adresse du site circule elle aussi de main en main : sans apercu, elle
   arrive nue dans une conversation, comme un lien de chronique sans image. */

export const size = TAILLE_APERCU;
export const contentType = "image/png";
export const alt = "Chronik — chroniques interactives";

export default async function Image() {
  return new ImageResponse(
    (
      <ApercuPartage
        titre="Entre ton prénom. Deviens le personnage principal."
        invitation="Une chronique en deux minutes."
      />
    ),
    await optionsApercu(true),
  );
}
