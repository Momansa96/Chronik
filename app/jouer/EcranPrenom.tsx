"use client";

import { useMemo, useState } from "react";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import { trouverNoeud } from "@/lib/moteur";
import type { Genre } from "@/types/narration";

/* Mêmes bornes que la validation serveur (docs/BACKEND.md §3). Les espaces sont
   refusés : c'est ce qui empêche de saisir un nom complet, donc de mettre en
   scène une personne réelle identifiable (SPEC.md §8). */
const PRENOM = /^[\p{L}'’-]{2,20}$/u;

/* Une question a la fois, la precedente repliee en ligne resumee
   (docs/DIRECTION-ARTISTIQUE.md §8). */
type Etape = "prenom" | "genre" | "amour";

type Props = {
  onDemarrer: (prenom: string, genre: Genre, amourSaisi: string) => void;
};

/* La premiere phrase du recit qui ne depend que du prenom : ni de {amour}, pas
   encore tire, ni d'un accord, le genre n'etant pas encore choisi. Lue dans le
   contenu et non recopiee ici — une phrase recopiee mentirait le jour ou le
   texte serait reecrit. */
function phraseDAmorce(): string | null {
  const intro = trouverNoeud(categorie, categorie.noeudInitial);
  if (typeof intro.texte !== "string") return null;
  return (
    intro.texte
      .split("\n\n")
      .find((p) => p.includes("{prenom}") && !p.includes("{amour}") && !p.includes("[")) ??
    null
  );
}

export default function EcranPrenom({ onDemarrer }: Props) {
  const [etape, setEtape] = useState<Etape>("prenom");
  const [prenom, setPrenom] = useState("");
  const [genre, setGenre] = useState<Genre | null>(null);
  const [amour, setAmour] = useState("");

  const amorce = useMemo(() => phraseDAmorce(), []);

  const prenomValide = PRENOM.test(prenom.trim());
  const amourValide = amour.trim() === "" || PRENOM.test(amour.trim());

  function demarrer() {
    if (!prenomValide || genre === null || !amourValide) return;
    onDemarrer(prenom.trim(), genre, amour.trim());
  }

  return (
    <main className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-7 px-6 py-10">
      <p className="font-mobilier text-[10px] uppercase tracking-[0.18em] text-craie-basse">
        Avant la première nuit
      </p>

      {/* Ce qui est deja repondu se replie ici : le lecteur voit ce qu'il a
          donne sans que ca occupe l'ecran. */}
      {etape !== "prenom" && (
        <button
          type="button"
          onClick={() => setEtape("prenom")}
          className="flex items-baseline justify-between gap-4 border-b border-craie/15 pb-2 text-left"
        >
          <span className="font-mobilier text-[10px] uppercase tracking-[0.16em] text-craie-basse">
            Prénom
          </span>
          <span className="font-narration text-[17px] text-craie">{prenom.trim()}</span>
        </button>
      )}

      {etape === "prenom" && (
        <div className="flex flex-col gap-5">
          <label className="flex flex-col gap-3">
            <span className="font-mobilier text-[26px] uppercase leading-none text-craie" style={{ fontVariationSettings: '"wdth" 70', fontWeight: 700 }}>
              Quel est ton prénom&nbsp;?
            </span>
            <span className="font-narration text-[15px] leading-relaxed text-craie-basse">
              Il sera celui du personnage principal, du premier regard jusqu’à la dernière
              ligne.
            </span>
            <input
              autoFocus
              value={prenom}
              onChange={(evenement) => setPrenom(evenement.target.value)}
              maxLength={20}
              autoComplete="given-name"
              className="border border-craie/25 bg-nuit-carte px-4 py-3.5 font-narration text-lg text-craie outline-none focus-visible:border-[color:var(--encre)]"
            />
          </label>

          {/* La personnalisation devient tangible avant de commencer : c'est le
              meilleur levier de conversion du parcours, et le moteur sait deja
              interpoler (docs/DIRECTION-ARTISTIQUE.md §8). */}
          {prenomValide && amorce && (
            <p className="border-l-2 border-[color:var(--encre)] pl-4 font-narration text-[17px] italic leading-[1.6] text-craie-basse">
              {amorce.replace("{prenom}", prenom.trim())}
            </p>
          )}

          <button
            type="button"
            disabled={!prenomValide}
            onClick={() => setEtape("genre")}
            className="bg-craie px-6 py-4 font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit disabled:opacity-25 active:opacity-80"
          >
            Continuer
          </button>
        </div>
      )}

      {etape === "genre" && (
        <fieldset className="flex flex-col gap-4">
          <legend className="mb-1 font-mobilier text-[26px] uppercase leading-none text-craie" style={{ fontVariationSettings: '"wdth" 70', fontWeight: 700 }}>
            {prenom.trim()}, c’est
          </legend>
          <div className="grid grid-cols-2 gap-2.5">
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
                onClick={() => {
                  setGenre(valeur);
                  setEtape("amour");
                }}
                className="border border-craie/25 px-4 py-4 font-narration text-[15.5px] text-craie active:border-[color:var(--encre)] active:bg-nuit-carte"
              >
                {libelle}
              </button>
            ))}
          </div>
          <p className="font-narration text-[14px] leading-relaxed text-craie-basse">
            Le récit s’accorde avec toi. Rien n’est affiché entre parenthèses.
          </p>
        </fieldset>
      )}

      {etape === "amour" && (
        <form
          className="flex flex-col gap-5"
          onSubmit={(evenement) => {
            evenement.preventDefault();
            demarrer();
          }}
        >
          <label className="flex flex-col gap-3">
            <span className="font-mobilier text-[26px] uppercase leading-none text-craie" style={{ fontVariationSettings: '"wdth" 70', fontWeight: 700 }}>
              Et l’autre&nbsp;?
            </span>
            <span className="font-narration text-[15px] leading-relaxed text-craie-basse">
              Laisse vide et on en tire un au hasard.
            </span>
            <input
              autoFocus
              value={amour}
              onChange={(evenement) => setAmour(evenement.target.value)}
              maxLength={20}
              className="border border-craie/25 bg-nuit-carte px-4 py-3.5 font-narration text-lg text-craie outline-none focus-visible:border-[color:var(--encre)]"
            />
          </label>

          <button
            type="submit"
            disabled={!amourValide}
            className="bg-craie px-6 py-4 font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit disabled:opacity-25 active:opacity-80"
          >
            Commencer la première nuit
          </button>
        </form>
      )}
    </main>
  );
}
