import Link from "next/link";

/* Server Component : l'accueil est statique, rien n'y a besoin du navigateur. */

const CATEGORIES = [
  { id: "amour-et-trahison", titre: "Amour et trahison", disponible: true },
  { id: "action", titre: "Action", disponible: false },
  { id: "success-story", titre: "Success story", disponible: false },
  { id: "piquant", titre: "Piquant", disponible: false },
];

export default function Accueil() {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-10 px-6 py-12">
      <header className="text-center">
        <h1 className="font-narration text-5xl font-semibold tracking-tight">Chronik</h1>
        <p className="mt-3 text-sm opacity-70">
          Entre ton prénom. Deviens le personnage principal.
        </p>
      </header>

      <section>
        <h2 className="mb-3 text-xs font-medium uppercase tracking-widest opacity-50">
          Choisis ta chronique
        </h2>
        <ul className="grid grid-cols-2 gap-3">
          {CATEGORIES.map((categorie) => (
            <li key={categorie.id}>
              {categorie.disponible ? (
                <Link
                  href="/jouer"
                  className="flex h-28 flex-col justify-end rounded-xl border-2 border-encre bg-encre p-4 text-papier active:opacity-80"
                >
                  <span className="font-narration text-lg leading-tight">
                    {categorie.titre}
                  </span>
                </Link>
              ) : (
                /* Visibles mais non cliquables : donne une impression de contenu
                   a debloquer (SPEC.md §4). */
                <div
                  aria-disabled
                  className="flex h-28 flex-col justify-end rounded-xl border-2 border-encre/15 p-4 opacity-40"
                >
                  <span className="font-narration text-lg leading-tight">
                    {categorie.titre}
                  </span>
                  <span className="mt-1 text-xs uppercase tracking-wide">Bientôt</span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/jouer"
        className="rounded-full bg-encre px-6 py-4 text-center font-medium text-papier active:opacity-80"
      >
        Commencer
      </Link>
    </main>
  );
}
