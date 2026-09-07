"use client";

import { useState } from "react";
import type { Genre } from "@/types/narration";

/* Mêmes bornes que la validation serveur (docs/BACKEND.md §3). Les espaces sont
   refusés : c'est ce qui empêche de saisir un nom complet, donc de mettre en
   scène une personne réelle identifiable (SPEC.md §8). */
const PRENOM = /^[\p{L}'’-]{2,20}$/u;

type Props = {
  onDemarrer: (prenom: string, genre: Genre, amourSaisi: string) => void;
};

export default function EcranPrenom({ onDemarrer }: Props) {
  const [prenom, setPrenom] = useState("");
  const [genre, setGenre] = useState<Genre | null>(null);
  const [amour, setAmour] = useState("");

  const prenomValide = PRENOM.test(prenom.trim());
  const amourValide = amour.trim() === "" || PRENOM.test(amour.trim());
  const pret = prenomValide && genre !== null && amourValide;

  return (
    <form
      className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12"
      onSubmit={(evenement) => {
        evenement.preventDefault();
        if (!pret || genre === null) return;
        onDemarrer(prenom.trim(), genre, amour.trim());
      }}
    >
      <h1 className="font-narration text-3xl leading-snug">
        Avant de commencer, qui es-tu&nbsp;?
      </h1>

      <label className="flex flex-col gap-2">
        <span className="text-sm opacity-70">Ton prénom</span>
        <input
          autoFocus
          value={prenom}
          onChange={(evenement) => setPrenom(evenement.target.value)}
          maxLength={20}
          autoComplete="given-name"
          className="rounded-xl border-2 border-encre/20 bg-transparent px-4 py-3 text-lg outline-none focus-visible:border-encre"
        />
      </label>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm opacity-70">Tu es</legend>
        <div className="grid grid-cols-2 gap-3">
          {(
            [
              ["h", "Un homme"],
              ["f", "Une femme"],
            ] as const
          ).map(([valeur, libelle]) => (
            <button
              key={valeur}
              type="button"
              aria-pressed={genre === valeur}
              onClick={() => setGenre(valeur)}
              className={`rounded-xl border-2 px-4 py-3 ${
                genre === valeur
                  ? "border-encre bg-encre text-papier"
                  : "border-encre/20 active:border-encre"
              }`}
            >
              {libelle}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-2">
        <span className="text-sm opacity-70">
          Le prénom de l’autre <span className="opacity-60">(facultatif)</span>
        </span>
        <input
          value={amour}
          onChange={(evenement) => setAmour(evenement.target.value)}
          maxLength={20}
          className="rounded-xl border-2 border-encre/20 bg-transparent px-4 py-3 text-lg outline-none focus-visible:border-encre"
        />
        <span className="text-xs opacity-50">
          Laisse vide et on en tire un au hasard.
        </span>
      </label>

      <button
        type="submit"
        disabled={!pret}
        className="rounded-full bg-encre px-6 py-4 font-medium text-papier disabled:opacity-25 active:opacity-80"
      >
        Démarrer l’histoire
      </button>
    </form>
  );
}
