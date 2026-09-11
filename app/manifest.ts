import type { MetadataRoute } from "next";

/* Le produit se decrit comme une PWA depuis le debut ; sans ce fichier il ne
   s'installait pas. Next pose lui-meme le <link rel="manifest">.

   `background_color` est la couleur du corps de l'application, pas celle du
   logo : c'est l'ecran de demarrage, et une teinte differente de celle qui
   arrive derriere produit un flash a chaque lancement. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chronik",
    short_name: "Chronik",
    description: "Entre ton prénom, deviens le héros de la chronique.",
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#0f0d0c",
    theme_color: "#0f0d0c",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      /* Declaree a part, et vraiment marginee : Android rogne jusqu'a 20 % du
         bord d'une icone maskable. Reutiliser l'icone pleine ici ferait couper
         le livre. */
      {
        src: "/icone-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
