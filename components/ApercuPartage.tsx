import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* L'image d'apercu est la seule chose qu'un contact voit dans WhatsApp ou
   Facebook avant de decider de cliquer : c'est la vraie page d'accueil du
   produit (SPEC.md §5). Elle est composee ici et non dans chaque route, parce
   que la chronique partagee et l'accueil doivent se ressembler.

   Contraintes du moteur de rendu (satori) : styles en ligne uniquement, et
   display: flex explicite des qu'un element a plusieurs enfants. */

export const TAILLE_APERCU = { width: 1200, height: 630 };

const PAPIER = "#faf7f2";
const ENCRE = "#1a1714";

const CHEMIN_POLICE = join(process.cwd(), "components/Lora-SemiBold.ttf");
let policeEnCache: Promise<Buffer> | undefined;

/* Lue une fois par instance de serveur, jamais par le reseau : une generation
   d'image ne doit dependre d'aucun appel sortant (docs/BACKEND.md §4). Un echec
   vide le cache, sinon la premiere lecture ratee condamnerait toutes les
   suivantes. */
export function policeApercu(): Promise<Buffer> {
  policeEnCache ??= readFile(CHEMIN_POLICE).catch((erreur) => {
    policeEnCache = undefined;
    throw erreur;
  });
  return policeEnCache;
}

export async function optionsApercu(immuable: boolean) {
  return {
    ...TAILLE_APERCU,
    fonts: [
      { name: "Lora", data: await policeApercu(), style: "normal" as const, weight: 600 as const },
    ],
    /* Une chronique ne change jamais apres son insertion : l'image se genere une
       fois et se ressert indefiniment, sinon un contenu qui circule beaucoup se
       paierait en generations. L'image generique, elle, peut suivre une
       chronique supprimee ou une lecture qui a echoue : on ne la fige pas. */
    headers: {
      "cache-control": immuable
        ? "public, max-age=31536000, immutable"
        : "public, max-age=60",
    },
  };
}

type Props = {
  surtitre?: string;
  titre: string;
  invitation: string;
};

export default function ApercuPartage({ surtitre, titre, invitation }: Props) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: PAPIER,
        color: ENCRE,
        fontFamily: "Lora",
        padding: "72px 80px",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, letterSpacing: 10, opacity: 0.5 }}>
        CHRONIK
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {surtitre ? (
          <div style={{ display: "flex", fontSize: 38, opacity: 0.55, marginBottom: 18 }}>
            {surtitre}
          </div>
        ) : null}
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.1 }}>{titre}</div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 40,
          borderTop: `3px solid ${ENCRE}`,
          paddingTop: 28,
        }}
      >
        {invitation}
      </div>
    </div>
  );
}
