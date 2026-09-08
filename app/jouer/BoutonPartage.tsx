"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { signaler } from "@/lib/mesure";

/* Ni le partage natif ni le presse-papier n'existent partout dans les webviews
   de WhatsApp et Facebook, ou arrivent la plupart des joueurs. La copie du lien
   est donc toujours offerte, jamais cachee derriere une detection
   (docs/FRONTEND.md §8), et le dernier repli montre le lien a selectionner. */

const PRINCIPAL =
  "rounded-full bg-encre px-6 py-4 text-center font-medium text-papier active:opacity-80";
const SECONDAIRE =
  "rounded-full border-2 border-encre/20 px-6 py-4 text-center font-medium active:border-encre active:opacity-80";

type Copie = "inactif" | "copie" | "manuelle";

type Props = { lien: string; titre: string; chroniqueId: string };

export default function BoutonPartage({ lien, titre, chroniqueId }: Props) {
  const [copie, setCopie] = useState<Copie>("inactif");
  const champManuel = useRef<HTMLInputElement>(null);
  const dejaSignale = useRef(false);

  /* Le rendu serveur ne connait pas les capacites du navigateur : il rend donc
     le repli, et le partage natif n'apparait qu'a l'hydratation. La capacite ne
     changeant jamais en cours de vie, l'abonnement est vide. */
  const partageNatif = useSyncExternalStore(
    () => () => {},
    () => typeof navigator.share === "function",
    () => false,
  );

  useEffect(() => {
    if (copie === "manuelle") champManuel.current?.select();
  }, [copie]);

  /* Une intention de partage par chronique : le taux de partage se compare a
     fin_atteinte, deux clics du meme joueur le fausseraient. */
  function signalerIntention() {
    if (dejaSignale.current) return;
    dejaSignale.current = true;
    signaler("partage_clique", chroniqueId);
  }

  async function copier() {
    try {
      await navigator.clipboard.writeText(lien);
      setCopie("copie");
    } catch {
      /* Presse-papier absent ou refuse (contexte non securise, webview
         restreinte) : on montre le lien plutot que d'annoncer une copie qui n'a
         pas eu lieu. */
      setCopie("manuelle");
    }
  }

  function surEchecPartage(erreur: unknown) {
    /* Un partage annule n'est pas un echec : basculer sur la copie reviendrait
       a agir dans le dos de celui qui vient de renoncer. */
    if (erreur instanceof DOMException && erreur.name === "AbortError") return;
    void copier();
  }

  function partager() {
    signalerIntention();
    /* Appelee sans await prealable : navigator.share exige le geste de
       l'utilisateur, et une attente avant l'appel le perdrait. Certaines
       webviews exposent la methode mais levent des son appel, d'ou le try
       autour d'un appel qui rend pourtant une promesse. */
    try {
      navigator
        .share({ title: titre, text: `Ma chronique : ${titre}.`, url: lien })
        .catch(surEchecPartage);
    } catch (erreur) {
      surEchecPartage(erreur);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      {partageNatif && (
        <button onClick={partager} className={PRINCIPAL}>
          Partager ma chronique
        </button>
      )}

      <button
        onClick={() => {
          signalerIntention();
          void copier();
        }}
        className={partageNatif ? SECONDAIRE : PRINCIPAL}
      >
        {copie === "copie" ? "Lien copié" : "Copier le lien"}
      </button>

      {copie === "manuelle" && (
        <label className="flex flex-col gap-2 text-sm opacity-70">
          Ton navigateur refuse la copie. Sélectionne le lien :
          <input
            ref={champManuel}
            readOnly
            value={lien}
            onFocus={(evenement) => evenement.currentTarget.select()}
            className="rounded-lg border-2 border-encre/20 px-3 py-2 text-sm"
          />
        </label>
      )}
    </div>
  );
}
