"use client";

import { interpoler, resoudreTexte } from "@/lib/moteur";
import type { Choix, Noeud, Variables } from "@/types/narration";
import BarreProgression from "./BarreProgression";

type Props = {
  noeud: Noeud;
  variables: Variables;
  onChoisir: (choix: Choix) => void;
  onAvancer: () => void;
};

export default function EcranHistoire({ noeud, variables, onChoisir, onAvancer }: Props) {
  const paragraphes = resoudreTexte(noeud.texte, variables).split("\n\n");

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-md flex-col gap-8 px-6 py-8">
      <BarreProgression segment={noeud.segment} />

      {/* aria-live : un lecteur d'ecran doit entendre le nouveau texte, pas
          rester sur l'ancien. La cle force la transition a rejouer. */}
      <article
        key={noeud.id}
        aria-live="polite"
        className="animation-apparition flex flex-1 flex-col justify-center gap-5 font-narration text-lg leading-relaxed"
      >
        {paragraphes.map((paragraphe, index) => (
          <p key={index}>{interpoler(paragraphe, variables)}</p>
        ))}
      </article>

      <div className="flex flex-col gap-3">
        {noeud.question && (
          <p className="text-sm opacity-70">{interpoler(noeud.question, variables)}</p>
        )}

        {noeud.choix ? (
          noeud.choix.map((choix) => (
            <button
              key={choix.libelle}
              onClick={() => onChoisir(choix)}
              className="rounded-xl border-2 border-encre/20 px-5 py-4 text-left active:border-encre active:opacity-80"
            >
              {interpoler(choix.libelle, variables)}
            </button>
          ))
        ) : (
          <button
            onClick={onAvancer}
            className="rounded-full bg-encre px-6 py-4 font-medium text-papier active:opacity-80"
          >
            Continuer
          </button>
        )}
      </div>
    </main>
  );
}
