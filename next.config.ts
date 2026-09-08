import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Les polices de l'image d'apercu sont lues sur le disque a la generation.
     Elles ne sont importees par aucun module, donc l'analyse des dependances ne
     les voit pas : sans cette declaration, elles manquent au deploiement et
     l'apercu tombe — la seule chose qu'on ne peut pas se permettre de perdre
     (SPEC.md §5). Toute police ajoutee dans components/ApercuPartage.tsx se
     declare ici dans le meme commit. */
  outputFileTracingIncludes: {
    "/opengraph-image": [
      "./components/Archivo-Condensed-Bold.ttf",
      "./components/Literata-Regular.ttf",
    ],
    "/chronique/[id]/opengraph-image": [
      "./components/Archivo-Condensed-Bold.ttf",
      "./components/Literata-Regular.ttf",
    ],
  },
};

export default nextConfig;
