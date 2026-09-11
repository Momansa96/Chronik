"use client";

import { useEffect, useRef, useState } from "react";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { interpoler, resoudreTexte, trouverFin } from "@/lib/moteur";
import type { Variables } from "@/types/narration";
import BoutonPartage from "./BoutonPartage";
import ReveleTexte from "./ReveleTexte";

/* La chronique est ecrite des l'arrivee sur cet ecran, pas au clic sur
   Partager : c'est ce qui rend le taux de completion mesurable, puisque
   fin_atteinte est emis par le serveur a l'insertion. Le partage devient alors
   instantane, sans attente reseau au moment ou le joueur veut agir. */

type Etat =
  | { phase: "envoi" }
  | { phase: "prete"; id: string; lien: string }
  | { phase: "echec" };

type Props = {
  variables: Variables;
  amourSaisi: boolean;
  onRecommencer: () => void;
};

export default function EcranFin({ variables, amourSaisi, onRecommencer }: Props) {
  const fin = trouverFin(categorie, variables);
  const [etat, setEtat] = useState<Etat>({ phase: "envoi" });
  const [lu, setLu] = useState(false);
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

        /* Le lien se construit sur l'origine reelle du navigateur : une variable
           d'environnement absente ou fausse produirait une adresse relative,
           donc un lien inutilisable une fois colle dans une conversation. */
        setEtat({ phase: "prete", id, lien: `${window.location.origin}/chronique/${id}` });
      } catch (erreur) {
        console.error("[chronik] chronique non enregistree", erreur);
        setEtat({ phase: "echec" });
      }
    })();
  }, [variables, amourSaisi]);

  return (
    /* Derniere nuit : l'encre est au plus froid, la ou la confiance a fini de se
       fissurer (docs/DIRECTION-ARTISTIQUE.md §2). */
    <main
      data-chapitre={categorie.chapitres.length}
      className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12"
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="font-mobilier text-[10px] uppercase tracking-[0.18em] text-craie-basse">
            Fin obtenue
          </p>
          <h1
            className="text-[34px] uppercase leading-[0.98] text-craie"
            style={{
              fontFamily: "var(--font-mobilier)",
              fontVariationSettings: '"wdth" 70',
              fontWeight: 700,
            }}
          >
            {interpoler(fin.titre, variables)}
          </h1>
          <div className="h-[2px] w-full bg-[color:var(--encre)]" />
        </div>

        <ReveleTexte
          texte={resoudreTexte(fin.texte, variables)}
          onFini={() => setLu(true)}
          className="flex flex-col gap-4 font-narration text-[17px] leading-[1.68]"
        />

        <p className="border-t border-craie/20 pt-5 font-narration text-[17px] italic leading-[1.6] text-craie-basse">
          {resoudreTexte(fin.morale, variables)}
        </p>

        {/* Une chronique qui met en scene des violences et n'indique aucun
            recours laisse le lecteur concerne sans rien. */}
        <p className="font-narration text-[13.5px] leading-relaxed text-craie-basse">
          {categorie.aide}
        </p>
      </div>

      <div
        className={`flex flex-col gap-2.5 transition-opacity duration-500 ${
          lu ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {/* Le teaser des autres fins vit ici, jamais a l'accueil ou il eventre
            le suspense. C'est lui qui donne envie de rejouer. */}
        <p className="font-mobilier text-[10px] uppercase tracking-[0.16em] text-craie-basse">
          {categorie.fins.length - 1} autres fins existent
        </p>

        {/* Aucun lien n'est montre avant confirmation de l'ecriture : afficher
            une adresse qui ne menerait nulle part serait un mensonge que le
            joueur decouvrirait devant ses amis. */}
        {etat.phase === "envoi" && (
          <p className="py-2 text-center font-narration text-sm text-craie-basse">
            Enregistrement en cours…
          </p>
        )}

        {etat.phase === "echec" && (
          <p className="py-2 text-center font-narration text-sm text-alerte">
            La chronique n’a pas pu être enregistrée. Elle reste lisible ici, mais le
            partage n’est pas disponible.
          </p>
        )}

        {etat.phase === "prete" && (
          <BoutonPartage
            lien={etat.lien}
            titre={interpoler(fin.titre, variables)}
            chroniqueId={etat.id}
          />
        )}

        <button
          onClick={onRecommencer}
          className="border border-craie/25 px-6 py-4 font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-craie active:border-[color:var(--encre)]"
        >
          Recommencer
        </button>
      </div>
    </main>
  );
}
