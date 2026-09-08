import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* La police de l'image d'apercu est lue sur le disque a la generation. Elle
     n'est importee par aucun module, donc l'analyse des dependances ne la voit
     pas : sans cette declaration, elle manque au deploiement et l'apercu tombe
     — la seule chose qu'on ne peut pas se permettre de perdre (SPEC.md §5). */
  outputFileTracingIncludes: {
    "/opengraph-image": ["./components/Lora-SemiBold.ttf"],
    "/chronique/[id]/opengraph-image": ["./components/Lora-SemiBold.ttf"],
  },
};

export default nextConfig;
