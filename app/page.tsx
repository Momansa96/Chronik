import Link from "next/link";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { chapitresOuverts, episodesOuverts } from "@/lib/livraison";

/* Server Component : rien ici n'a besoin du navigateur, et le compte d'episodes
   depend de la date — qui se lit sur le serveur, jamais sur le telephone.
   Meme cadence de regeneration que /jouer, pour que la vignette et le rail ne
   racontent pas deux chiffres differents le matin d'une ouverture. */
export const revalidate = 900;

const CATEGORIES = [
  { id: categorie.id, titre: categorie.titre, disponible: true },
  { id: "action", titre: "Action", disponible: false },
  { id: "success-story", titre: "Success story", disponible: false },
  { id: "piquant", titre: "Piquant", disponible: false },
];

export default function Accueil() {
  const episodes = episodesOuverts(categorie, chapitresOuverts(categorie, new Date()));

  return (
    <main className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-9 px-6 py-12">
      <header className="flex flex-col gap-3">
        <p className="font-mobilier text-[10px] uppercase tracking-[0.22em] text-craie-basse">
          Chronik
        </p>
        <h1
          className="text-[46px] uppercase leading-[0.9] text-craie"
          style={{
            fontFamily: "var(--font-mobilier)",
            fontVariationSettings: '"wdth" 68',
            fontWeight: 700,
          }}
        >
          Cette histoire
          <br />
          est la tienne
        </h1>
        <div className="h-[2px] w-full bg-[color:var(--encre)]" />
        <p className="font-narration text-[16px] leading-[1.6] text-craie-basse">
          Entre ton prénom, deviens le personnage principal, et vis la chronique jusqu’à sa
          fin. Chaque choix mène ailleurs.
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="font-mobilier text-[10px] uppercase tracking-[0.16em] text-craie-basse">
          Choisis ta chronique
        </h2>
        <ul className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map((entree) => (
            <li key={entree.id}>
              {entree.disponible ? (
                <Link
                  href="/jouer"
                  className="flex h-32 flex-col justify-between border border-[color:var(--encre)] bg-nuit-carte p-3.5 active:opacity-80"
                >
                  {/* Le compte porte sur ce qui est ouvert aujourd'hui, pas sur
                      le recit complet : annoncer 25 episodes quand 12 sont
                      jouables se paie au moment ou le lecteur bute sur la
                      pause. */}
                  <span className="font-mobilier text-[9.5px] uppercase tracking-[0.16em] text-[color:var(--encre)]">
                    {episodes} épisodes
                  </span>
                  <span className="font-narration text-[17px] leading-tight text-craie">
                    {entree.titre}
                  </span>
                </Link>
              ) : (
                /* Visibles mais non cliquables : donne une impression de contenu
                   a debloquer (SPEC.md §4). */
                <div
                  aria-disabled
                  className="flex h-32 flex-col justify-between border border-craie/15 p-3.5"
                >
                  <span className="font-mobilier text-[9.5px] uppercase tracking-[0.16em] text-craie-basse">
                    Bientôt
                  </span>
                  <span className="font-narration text-[17px] leading-tight text-craie-basse">
                    {entree.titre}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/jouer"
        className="bg-craie px-6 py-4 text-center font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit active:opacity-80"
      >
        Commencer
      </Link>

      <p className="font-mobilier text-[9.5px] uppercase tracking-[0.16em] text-craie-basse">
        {categorie.fins.length} fins possibles · lecture seule · sans compte
      </p>
    </main>
  );
}
