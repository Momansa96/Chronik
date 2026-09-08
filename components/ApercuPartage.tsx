import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* L'image d'apercu est la seule chose qu'un contact voit dans WhatsApp ou
   Facebook avant de decider de cliquer : c'est la vraie page d'accueil du
   produit (SPEC.md §5). Elle est composee ici et non dans chaque route, parce
   que la chronique partagee et l'accueil doivent se ressembler, et elle suit la
   meme direction artistique que l'application (docs/DIRECTION-ARTISTIQUE.md).

   Contraintes du moteur de rendu (satori) : styles en ligne uniquement, et
   display: flex explicite des qu'un element a plusieurs enfants. */

export const TAILLE_APERCU = { width: 1200, height: 630 };

const NUIT = "#0f0d0c";
const CRAIE = "#eae2d6";
const CRAIE_BASSE = "#9a9086";
const ENCRE = "#e8a63f";

/* Deux polices, comme dans l'application : le grotesque condense porte les
   titres, la serif porte tout ce qui se lit. Les fichiers sont lus sur le
   disque, jamais par le reseau : une generation d'image ne doit dependre
   d'aucun appel sortant (docs/BACKEND.md §4).

   PIEGE : ces fichiers ne sont importes par aucun module, donc l'analyse de
   dependances de Next ne les voit pas. Ils sont declares a la main dans
   outputFileTracingIncludes de next.config.ts — les changer ici sans mettre ce
   fichier a jour casse l'apercu en production, silencieusement, alors que tout
   passe en local. */
const POLICES = {
  titre: join(process.cwd(), "components/Archivo-Condensed-Bold.ttf"),
  narration: join(process.cwd(), "components/Literata-Regular.ttf"),
};

let policesEnCache: Promise<[Buffer, Buffer]> | undefined;

/* Lues une fois par instance de serveur. Un echec vide le cache, sinon la
   premiere lecture ratee condamnerait toutes les suivantes. */
export function policesApercu(): Promise<[Buffer, Buffer]> {
  policesEnCache ??= Promise.all([
    readFile(POLICES.titre),
    readFile(POLICES.narration),
  ]).catch((erreur) => {
    policesEnCache = undefined;
    throw erreur;
  }) as Promise<[Buffer, Buffer]>;
  return policesEnCache;
}

export async function optionsApercu(immuable: boolean) {
  const [titre, narration] = await policesApercu();
  return {
    ...TAILLE_APERCU,
    fonts: [
      { name: "Archivo", data: titre, style: "normal" as const, weight: 700 as const },
      {
        name: "Literata",
        data: narration,
        style: "normal" as const,
        weight: 400 as const,
      },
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
        background: NUIT,
        color: CRAIE,
        fontFamily: "Literata",
        padding: "68px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontFamily: "Archivo",
          fontSize: 26,
          letterSpacing: 8,
          color: CRAIE_BASSE,
        }}
      >
        CHRONIK
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {surtitre ? (
          <div style={{ display: "flex", fontSize: 34, color: CRAIE_BASSE, marginBottom: 20 }}>
            {surtitre}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            fontFamily: "Archivo",
            fontSize: 92,
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          {titre}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontSize: 36,
          color: CRAIE_BASSE,
          borderTop: `3px solid ${ENCRE}`,
          paddingTop: 26,
        }}
      >
        {invitation}
      </div>
    </div>
  );
}
