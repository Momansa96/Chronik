import type { Metadata } from "next";
import { Lora } from "next/font/google";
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
  title: "Chronik",
  description: "Entre ton prenom, deviens le heros de la chronique.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={policeNarration.variable}>
      <body>{children}</body>
    </html>
  );
}
