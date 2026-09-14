"use client";

import { useEffect, useRef, useState } from "react";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { resoudreTexte } from "@/lib/moteur";
import { signaler } from "@/lib/mesure";
import type { Variables } from "@/types/narration";
import ReveleTexte from "./ReveleTexte";

/* Fin de la livraison, pas fin de l'histoire. Aucune chronique n'est ecrite ici
   et aucun lien n'est propose : posture est pose, mais ni appui ni verdict, donc
   il n'existe pas de fin a calculer — et on ne montre pas un partage qui
   n'aurait rien de personnel a montrer. Le partage revient avec le dernier
   chapitre. Ce qui est offert a la place, c'est la relecture : la posture
   choisie au chapitre 1 change plusieurs episodes, et leur nombre se compte sur
   les chapitres ouverts du jour plutot que de s'ecrire en dur — un chapitre qui
   s'ouvre tout seul rendrait faux un chiffre ecrit a la main. */

type Props = {
  variables: Variables;
  /* Le chapitre qu'on vient de terminer : c'est lui qui porte le teaser. */
  chapitre: number;
  episodes: number;
  episodesSelonPosture: number;
  relance: string;
  onRecommencer: () => void;
};

export default function EcranPause({
  variables,
  chapitre,
  episodes,
  episodesSelonPosture,
  relance,
  onRecommencer,
}: Props) {
  /* Un teaser manquant ne se rattrape pas en affichant du vide : seul le dernier
     chapitre n'en porte pas, et apres lui il n'y a pas de pause. Y arriver
     signifie que le cablage est faux, et ca doit s'entendre. */
  const suite = categorie.chapitres[chapitre - 1]?.suite;
  if (!suite) {
    throw new Error(`pause atteinte apres le chapitre ${chapitre}, qui n'annonce pas de suite`);
  }

  const [lu, setLu] = useState(false);
  const dejaSignale = useRef(false);

  useEffect(() => {
    /* Le double rendu de StrictMode compterait deux fois. C'est la mesure qui
       dit si une chronique publiee en feuilleton fait revenir : elle doit etre
       juste. */
    if (dejaSignale.current) return;
    dejaSignale.current = true;
    signaler("pause_atteinte");
  }, []);

  return (
    <main
      data-chapitre={chapitre}
      className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="font-mobilier text-[10px] uppercase tracking-[0.18em] text-craie-basse">
            {relance}
          </p>
          <h1
            className="text-[34px] uppercase leading-[0.98] text-craie"
            style={{
              fontFamily: "var(--font-mobilier)",
              fontVariationSettings: '"wdth" 70',
              fontWeight: 700,
            }}
          >
            {categorie.pause.titre}
          </h1>
          <div className="h-[2px] w-full bg-[color:var(--encre)]" />
        </div>

        <ReveleTexte
          texte={resoudreTexte(
            `Vous venez de terminer le chapitre ${chapitre}.\n\n${suite}`,
            variables,
          )}
          onFini={() => setLu(true)}
          className="flex flex-col gap-4 font-narration text-[17px] leading-[1.68]"
        />
      </div>

      <div
        className={`flex flex-col gap-2.5 transition-opacity duration-500 ${
          lu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <p className="font-mobilier text-[10px] uppercase tracking-[0.16em] text-craie-basse">
          Le choix du chapitre 1 change {episodesSelonPosture} épisodes sur {episodes}
        </p>

        <button
          onClick={onRecommencer}
          className="bg-craie px-6 py-4 font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit active:opacity-80"
        >
          Relire autrement
        </button>
      </div>
    </main>
  );
}
