"use client";

import { useEffect, useState } from "react";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { interpoler, resoudreTexte } from "@/lib/moteur";
import type { Choix, Noeud, Variables } from "@/types/narration";
import RailEpisode from "./RailEpisode";
import ReveleTexte from "./ReveleTexte";

type Props = {
  noeud: Noeud;
  variables: Variables;
  /* Le total du rail vient du serveur avec la borne du jour : le compter ici
     obligerait ce composant a savoir quel jour on est. */
  episodes: number;
  onChoisir: (choix: Choix) => void;
  onAvancer: () => void;
};

export default function EcranHistoire({
  noeud,
  variables,
  episodes,
  onChoisir,
  onAvancer,
}: Props) {
  const texte = resoudreTexte(noeud.texte, variables);

  /* On retient QUEL episode a ete lu, pas un booleen : un nouvel episode est
     donc non lu par construction, sans effet de remise a zero — et il n'existe
     aucun rendu ou les choix du suivant seraient deja cliquables. */
  const [luPour, setLuPour] = useState<string | null>(null);
  const lu = luPour === noeud.id;

  /* Un episode fait plusieurs ecrans de haut : sans cette remise a zero, le
     lecteur qui a scrolle jusqu'aux boutons arrive au milieu de l'episode
     suivant, et croit avoir saute du texte. */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [noeud.id]);

  return (
    <main
      data-chapitre={noeud.chapitre}
      className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col gap-7 px-6 py-7"
    >
      <RailEpisode
        chapitre={noeud.chapitre}
        nomChapitre={categorie.chapitres[noeud.chapitre - 1].nom}
        episode={noeud.episode}
        episodes={episodes}
      />

      {/* aria-live : un lecteur d'ecran doit entendre le nouveau texte, pas
          rester sur l'ancien. La cle force le revele a rejouer. */}
      <article key={noeud.id} aria-live="polite" className="flex flex-1 flex-col gap-6">
        <h1
          className="font-mobilier text-[30px] uppercase leading-[0.98] text-craie"
          style={{ fontVariationSettings: '"wdth" 70', fontWeight: 700 }}
        >
          {interpoler(noeud.titre, variables)}
        </h1>

        <ReveleTexte
          key={noeud.id}
          texte={texte}
          onFini={() => setLuPour(noeud.id)}
          className="flex flex-col gap-4 font-narration text-[17px] leading-[1.68]"
        />
      </article>

      {/* Rien de cliquable avant la fin du revele : un choix pris avant d'avoir
          lu la question est un choix pris au hasard. */}
      <div
        className={`flex flex-col gap-2.5 transition-opacity duration-500 ${
          lu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {noeud.question && (
          <p className="border-t border-craie/20 pt-3 font-mobilier text-[10px] uppercase tracking-[0.16em] text-craie-basse">
            {resoudreTexte(noeud.question, variables)}
          </p>
        )}

        {noeud.choix ? (
          noeud.choix.map((choix, index) => (
            <button
              key={index}
              onClick={() => onChoisir(choix)}
              disabled={!lu}
              className="flex items-baseline gap-3 border border-craie/25 px-4 py-3.5 text-left font-narration text-[15.5px] text-craie active:border-[color:var(--encre)] active:bg-nuit-carte"
            >
              <b
                className="font-mobilier text-xs text-[color:var(--encre)]"
                style={{ fontVariationSettings: '"wdth" 74' }}
              >
                {String.fromCharCode(65 + index)}
              </b>
              <span>{resoudreTexte(choix.libelle, variables)}</span>
            </button>
          ))
        ) : (
          <button
            onClick={onAvancer}
            disabled={!lu}
            className="bg-craie px-6 py-4 font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit active:opacity-80"
          >
            Continuer
          </button>
        )}
      </div>
    </main>
  );
}
