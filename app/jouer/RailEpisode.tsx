/* Le rail est la signature du produit : on doit reconnaitre un ecran de Chronik
   a ce seul element (docs/DIRECTION-ARTISTIQUE.md §6). Numero d'episode a
   gauche, chapitre a droite, filet plein dans l'encre du chapitre.

   La numerotation est double a dessein : le nom de chapitre donne l'ambiance,
   le chiffre donne le repere. Un compteur seul decourage, un nom seul perd le
   lecteur qui revient. */

const NUITS = [
  "Première nuit",
  "Deuxième nuit",
  "Troisième nuit",
  "Quatrième nuit",
  "Cinquième nuit",
];

type Props = {
  chapitre: number;
  nomChapitre: string;
  episode: number;
  episodes: number;
};

export default function RailEpisode({
  chapitre,
  nomChapitre,
  episode,
  episodes,
}: Props) {
  return (
    <header
      className="flex flex-col gap-2"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={episodes}
      aria-valuenow={episode}
      aria-label={`Épisode ${episode} sur ${episodes}`}
    >
      <div className="flex items-end justify-between gap-4">
        <span
          className="font-mobilier text-[42px] leading-[0.82] tracking-tight text-craie"
          style={{ fontVariationSettings: '"wdth" 66' }}
        >
          {String(episode).padStart(2, "0")}
          <span
            className="align-super text-sm"
            style={{ fontVariationSettings: '"wdth" 78' }}
          >
            /{episodes}
          </span>
        </span>

        <span className="text-right font-mobilier text-[10px] uppercase leading-[1.5] tracking-[0.18em] text-craie-basse">
          {NUITS[chapitre - 1] ?? `Nuit ${chapitre}`}
          <span className="block text-[color:var(--encre)]">{nomChapitre}</span>
        </span>
      </div>

      <div className="h-[2px] w-full bg-[color:var(--encre)]" />
    </header>
  );
}
