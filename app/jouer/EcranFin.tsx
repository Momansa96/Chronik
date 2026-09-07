"use client";

import { interpoler, trouverFin } from "@/lib/moteur";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import type { Variables } from "@/types/narration";

/* Le partage arrive en S3, avec l'insertion en base : tant que rien n'est
   ecrit, aucun bouton ne doit laisser croire qu'une chronique existe quelque
   part (CLAUDE.md, "ne jamais confirmer ce qui n'est pas ecrit"). */

type Props = {
  variables: Variables;
  onRecommencer: () => void;
};

export default function EcranFin({ variables, onRecommencer }: Props) {
  const fin = trouverFin(categorie, variables);

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12">
      <div className="animation-apparition flex flex-col gap-6">
        <p className="text-xs uppercase tracking-widest opacity-50">Ta chronique</p>

        <h1 className="font-narration text-4xl leading-tight">
          {interpoler(fin.titre, variables)}
        </h1>

        <div className="flex flex-col gap-5 font-narration text-lg leading-relaxed">
          {interpoler(fin.texte, variables)
            .split("\n\n")
            .map((paragraphe, index) => (
              <p key={index}>{paragraphe}</p>
            ))}
        </div>

        <p className="border-t-2 border-encre/10 pt-6 font-narration text-lg italic leading-relaxed opacity-80">
          {interpoler(fin.morale, variables)}
        </p>
      </div>

      <button
        onClick={onRecommencer}
        className="rounded-full border-2 border-encre/20 px-6 py-4 font-medium active:border-encre active:opacity-80"
      >
        Recommencer
      </button>
    </main>
  );
}
