"use client";

import { useEffect, useRef, useState } from "react";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import { interpoler, trouverFin } from "@/lib/moteur";
import { signaler } from "@/lib/mesure";
import type { Variables } from "@/types/narration";

/* La chronique est ecrite des l'arrivee sur cet ecran, pas au clic sur
   Partager : c'est ce qui rend le taux de completion mesurable, puisque
   fin_atteinte est emis par le serveur a l'insertion. Le partage devient alors
   instantane, sans attente reseau au moment ou le joueur veut agir. */

type Etat =
  | { phase: "envoi" }
  | { phase: "prete"; id: string }
  | { phase: "echec" };

type Props = {
  variables: Variables;
  amourSaisi: boolean;
  onRecommencer: () => void;
};

export default function EcranFin({ variables, amourSaisi, onRecommencer }: Props) {
  const fin = trouverFin(categorie, variables);
  const [etat, setEtat] = useState<Etat>({ phase: "envoi" });
  const [copie, setCopie] = useState(false);
  const dejaEnvoye = useRef(false);

  useEffect(() => {
    /* Le double rendu de StrictMode creerait deux chroniques. */
    if (dejaEnvoye.current) return;
    dejaEnvoye.current = true;

    void (async () => {
      try {
        const reponse = await fetch("/api/chroniques", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...variables, amourSaisi }),
        });
        if (!reponse.ok) throw new Error(`statut ${reponse.status}`);

        const { id, jetonSuppression } = (await reponse.json()) as {
          id: string;
          jetonSuppression: string;
        };

        /* localStorage leve en navigation privee et dans certaines webviews :
           l'echec ne doit jamais casser l'ecran de fin. */
        try {
          localStorage.setItem(`chronik:${id}`, jetonSuppression);
        } catch {}

        setEtat({ phase: "prete", id });
      } catch (erreur) {
        console.error("[chronik] chronique non enregistree", erreur);
        setEtat({ phase: "echec" });
      }
    })();
  }, [variables, amourSaisi]);

  const lien =
    etat.phase === "prete"
      ? `${process.env.NEXT_PUBLIC_SITE_URL ?? ""}/chronique/${etat.id}`
      : "";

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

      <div className="flex flex-col gap-3">
        {/* Aucun lien n'est montre avant confirmation de l'ecriture : afficher
            une adresse qui ne menerait nulle part serait un mensonge que le
            joueur decouvrirait devant ses amis. */}
        {etat.phase === "envoi" && (
          <p className="text-center text-sm opacity-50">Enregistrement en cours…</p>
        )}

        {etat.phase === "echec" && (
          <p className="text-center text-sm opacity-70">
            La chronique n’a pas pu être enregistrée. Elle reste lisible ici, mais le
            partage n’est pas disponible.
          </p>
        )}

        {etat.phase === "prete" && (
          <button
            onClick={() => {
              signaler("partage_clique", etat.id);
              void navigator.clipboard
                .writeText(lien)
                .then(() => setCopie(true))
                .catch(() => setCopie(false));
            }}
            className="rounded-full bg-encre px-6 py-4 font-medium text-papier active:opacity-80"
          >
            {copie ? "Lien copié" : "Partager ma chronique"}
          </button>
        )}

        <button
          onClick={onRecommencer}
          className="rounded-full border-2 border-encre/20 px-6 py-4 font-medium active:border-encre active:opacity-80"
        >
          Recommencer
        </button>
      </div>
    </main>
  );
}
