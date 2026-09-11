import type { Metadata, Viewport } from "next";
import { Archivo, Literata } from "next/font/google";
import { origineSite } from "@/lib/site";
import "./globals.css";

/* Literata porte la narration : elle est dessinee pour la lecture longue a
   l'ecran et ses pleins ne s'amincissent pas en inverse, ce que la plupart des
   serifs editoriales ne tiennent pas sur fond sombre. Archivo en largeur
   condensee porte le mobilier : c'est le grotesque de kiosque du feuilleton
   (docs/DIRECTION-ARTISTIQUE.md §3). swap evite que le premier texte attende la
   police sur une connexion lente. */
const policeNarration = Literata({
  subsets: ["latin"],
  /* Une seule graisse : aucun texte narratif n'est mis en gras, les titres et
     le mobilier etant portes par Archivo. L'italique, lui, sert a la morale et
     a la phrase d'amorce. Une graisse chargee mais jamais posee est un fichier
     que la cible telecharge pour rien (docs/FRONTEND.md §5). */
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--police-narration",
});

const policeMobilier = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--police-mobilier",
});

export const metadata: Metadata = {
  /* Sans base absolue, og:image sort en URL relative et le robot d'apercu ne
     trouve rien : le lien partage arrive nu (docs/BACKEND.md §4). */
  metadataBase: new URL(origineSite()),
  title: "Chronik",
  description: "Entre ton prenom, deviens le heros de la chronique.",
  openGraph: {
    siteName: "Chronik",
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

/* Colore la barre du navigateur sur Android, y compris dans les webviews de
   WhatsApp et Facebook ou arrive la plupart du trafic : sans elle, une bande
   claire surmonte un fond de nuit. Meme valeur que le manifeste et que le corps
   de la page, sinon la bascule se voit. */
export const viewport: Viewport = {
  themeColor: "#0f0d0c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${policeNarration.variable} ${policeMobilier.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
