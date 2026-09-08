import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { origineSite } from "@/lib/site";
import "./globals.css";

/* Seule police telechargee : l'interface reste en police systeme pour tenir le
   budget de poids (docs/FRONTEND.md §5). swap evite que le premier texte
   attende la police sur une connexion lente. */
const policeNarration = Lora({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--police-narration",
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={policeNarration.variable}>
      <body>{children}</body>
    </html>
  );
}
