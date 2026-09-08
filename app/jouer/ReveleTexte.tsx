"use client";

import { useEffect, useMemo, useRef, useState } from "react";

/* Le revele mot a mot (docs/DIRECTION-ARTISTIQUE.md §5). Le decoupage se fait
   une fois au rendu ; chaque mot porte son index et la cascade est ensuite
   entierement portee par le CSS. Aucune boucle d'animation en JavaScript : sur
   un Android d'entree de gamme, animer des dizaines d'elements par frame fait
   chuter le rendu et le revele se voit saccade.

   La cadence est dupliquee en CSS (animation-delay) : les deux valeurs doivent
   changer ensemble, sinon les choix s'affichent avant la fin du revele. Elle est
   basse parce qu'un episode fait desormais 300 a 500 mots : a 34 ms, le lecteur
   attendait quinze secondes et tapait pour sauter des le deuxieme episode.

   Les mots sont tous inseres dans le meme rendu : une region aria-live annonce
   donc le texte complet en une fois, jamais mot par mot. L'animation est
   purement visuelle, elle ne touche pas l'arbre d'accessibilite. */

const CADENCE = 14;
const DUREE_MOT = 280;

type Props = {
  /* Paragraphes separes par une ligne vide, comme dans contenu/. Un changement
     de texte passe par un remontage (key cote appelant) plutot que par une
     remise a zero : l'etat de saut et le minuteur repartent alors ensemble, et
     il n'existe pas d'instant ou l'un a ete remis a zero et pas l'autre. */
  texte: string;
  className?: string;
  /* Appele quand le dernier mot est pose, ou immediatement si le lecteur saute
     le revele : les choix ne s'affichent pas avant. Un choix cliquable avant
     d'avoir lu la question est un choix pris au hasard. */
  onFini: () => void;
};

export default function ReveleTexte({ texte, className = "", onFini }: Props) {
  const [saute, setSaute] = useState(false);
  const fini = useRef(false);

  const paragraphes = useMemo(() => {
    let index = 0;
    return texte.split("\n\n").map((paragraphe) => ({
      mots: paragraphe.split(/(\s+)/).map((morceau) => ({
        morceau,
        /* Les blancs ne s'animent pas : les compter decalerait la cadence. */
        index: morceau.trim() === "" ? -1 : index++,
      })),
    }));
  }, [texte]);

  const total = paragraphes.reduce(
    (compte, p) => compte + p.mots.filter((m) => m.index >= 0).length,
    0,
  );

  useEffect(() => {
    function terminer() {
      if (fini.current) return;
      fini.current = true;
      onFini();
    }

    const reduit =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (saute || reduit) {
      terminer();
      return;
    }

    const minuteur = setTimeout(terminer, total * CADENCE + DUREE_MOT);
    return () => clearTimeout(minuteur);
  }, [saute, total, texte, onFini]);

  return (
    /* Un tap n'importe ou dans le texte pose l'episode entier. Pas un bouton :
       le geste doit etre celui qu'on fait deja pour lire. */
    <div
      onClick={() => setSaute(true)}
      className={`${saute ? "revele-saute" : ""} ${className}`}
    >
      {paragraphes.map((paragraphe, numero) => (
        <p key={numero}>
          {paragraphe.mots.map((mot, position) =>
            mot.index < 0 ? (
              mot.morceau
            ) : (
              <span
                key={position}
                className="mot"
                style={{ "--i": mot.index } as React.CSSProperties}
              >
                {mot.morceau}
              </span>
            ),
          )}
        </p>
      ))}
    </div>
  );
}
