import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { lireChronique, variablesDe } from "@/lib/chroniques";
import { interpoler, resoudreTexte, trouverFin } from "@/lib/moteur";
import SignalLecture from "./SignalLecture";

/* Server Component : les metadonnees de partage doivent exister dans le HTML
   servi, sinon le robot d'apercu de Facebook ne voit rien — et sans apercu, le
   lien n'est pas clique (docs/FRONTEND.md §2). */

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const chronique = await lireChronique(id);
  if (!chronique) return { title: "Chronique introuvable" };

  const variables = variablesDe(chronique);
  const fin = trouverFin(categorie, variables);

  const titre = interpoler(fin.titre, variables);
  const morale = resoudreTexte(fin.morale, variables);

  /* og:image est ajoute par le fichier opengraph-image de cette route. Le titre
     et la morale sont repris tels quels dans l'apercu : c'est le texte que le
     contact lit avant de decider de cliquer (SPEC.md §5). */
  return {
    title: `${titre} — Chronik`,
    description: morale,
    openGraph: {
      title: titre,
      description: morale,
      type: "article",
      url: `/chronique/${id}`,
    },
    twitter: { card: "summary_large_image", title: titre, description: morale },
    /* Une chronique ne doit pas remonter dans une recherche sur un prenom
       (SPEC.md §8). Le robot d'apercu, lui, n'est pas concerne par noindex. */
    robots: { index: false, follow: false },
  };
}

export default async function ChroniquePartagee({ params }: Params) {
  const { id } = await params;
  const chronique = await lireChronique(id);
  if (!chronique) notFound();

  const variables = variablesDe(chronique);
  const fin = trouverFin(categorie, variables);

  return (
    /* Rendu serveur, sans revele mot a mot : le lecteur qui arrive par un lien
       partage doit voir le texte immediatement, y compris si le JavaScript
       n'arrive jamais. L'animation appartient au parcours, pas a la lecture. */
    <main
      data-chapitre={categorie.chapitres.length}
      className="halo mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12"
    >
      <SignalLecture chroniqueId={chronique.id} />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <p className="font-mobilier text-[10px] uppercase tracking-[0.18em] text-craie-basse">
            La chronique de {chronique.prenom}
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

        <div className="flex flex-col gap-4 font-narration text-[17px] leading-[1.68]">
          {resoudreTexte(fin.texte, variables)
            .split("\n\n")
            .map((paragraphe, index) => (
              <p key={index}>{paragraphe}</p>
            ))}
        </div>

        <p className="border-t border-craie/20 pt-5 font-narration text-[17px] italic leading-[1.6] text-craie-basse">
          {resoudreTexte(fin.morale, variables)}
        </p>
      </div>

      {/* La page partagee n'est jamais un cul-de-sac : c'est ce lien qui
          transforme un lecteur en joueur, donc un partage en nouvelle partie
          (SPEC.md §5). Il porte la chronique lue, sans quoi le retour de boucle
          ne serait pas mesurable (docs/BACKEND.md §6). */}
      <div className="flex flex-col gap-3">
        <Link
          href={`/jouer?depuis=${chronique.id}`}
          className="bg-craie px-6 py-4 text-center font-mobilier text-sm font-semibold uppercase tracking-[0.14em] text-nuit active:opacity-80"
        >
          Et toi, ça finit comment ?
        </Link>
        <p className="text-center font-narration text-sm text-craie-basse">
          Entre ton prénom, l’histoire s’écrit avec toi.
        </p>
      </div>

      <p className="text-center font-mobilier text-[9.5px] uppercase tracking-[0.16em] text-craie-basse">
        Chronik — histoire de fiction, personnages imaginaires.
      </p>
    </main>
  );
}
