/* Cinq segments, portes par le noeud lui-meme : l'arbre changera, un compteur
   deduit mentirait (docs/FRONTEND.md §6). */
export default function BarreProgression({ segment }: { segment: number }) {
  return (
    <div
      className="flex gap-1.5"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={5}
      aria-valuenow={segment}
      aria-label="Avancement de la chronique"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1 flex-1 rounded-full ${n <= segment ? "bg-encre" : "bg-encre/15"}`}
        />
      ))}
    </div>
  );
}
