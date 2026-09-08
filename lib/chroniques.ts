import "server-only";
import { identifiantChronique, jetonSuppression } from "@/lib/identifiants";
import { requete } from "@/lib/supabase";
import type { EntreeChronique, TypeEvenement } from "@/lib/validation";
import type { Genre, Posture, Variables, Verdict } from "@/types/narration";

export type Chronique = {
  id: string;
  prenom: string;
  genre: Genre;
  amour: string;
  posture: Posture;
  doute: boolean;
  verdict: Verdict;
  fin_id: string;
};

export async function creerChronique(
  entree: EntreeChronique,
): Promise<{ id: string; jeton: string }> {
  const id = identifiantChronique();
  const jeton = jetonSuppression();

  await requete("chroniques", {
    methode: "POST",
    corps: {
      id,
      prenom: entree.prenom,
      genre: entree.genre,
      amour: entree.amour,
      amour_saisi: entree.amourSaisi,
      posture: entree.posture,
      doute: entree.doute,
      verdict: entree.verdict,
      fin_id: entree.finId,
      jeton_suppression: jeton,
    },
  });

  return { id, jeton };
}

export async function lireChronique(id: string): Promise<Chronique | null> {
  const reponse = await requete(
    `chroniques?id=eq.${encodeURIComponent(id)}&select=id,prenom,genre,amour,posture,doute,verdict,fin_id`,
    { methode: "GET" },
  );
  const lignes = (await reponse.json()) as Chronique[];
  return lignes[0] ?? null;
}

/* La suppression exige le jeton remis au createur : sans lui, connaitre
   l'identifiant suffirait a effacer la chronique de quelqu'un d'autre. */
export async function supprimerChronique(id: string, jeton: string): Promise<boolean> {
  const reponse = await requete(
    `chroniques?id=eq.${encodeURIComponent(id)}&jeton_suppression=eq.${encodeURIComponent(jeton)}`,
    { methode: "DELETE", entetes: { Prefer: "return=representation" } },
  );
  const supprimees = (await reponse.json()) as unknown[];
  return supprimees.length > 0;
}

/* Une mesure qui echoue ne doit pas casser le parcours du joueur : on
   journalise avec un motif stable et greppable, et on continue. C'est le seul
   catch du produit qui avale volontairement son erreur. */
export async function enregistrerEvenement(
  type: TypeEvenement,
  chroniqueId?: string,
): Promise<void> {
  try {
    await requete("evenements", {
      methode: "POST",
      corps: { type, chronique_id: chroniqueId ?? null },
    });
  } catch (erreur) {
    console.error("[chronik] evenement non enregistre", type, erreur);
    /* L'evenement compte plus que son origine. Une chronique supprimee entre la
       lecture et le demarrage fait echouer la cle etrangere : sans ce second
       essai, on perdrait le demarrage lui-meme, donc le denominateur du taux de
       completion. Le nouvel appel n'a plus d'origine, il ne peut pas boucler. */
    if (chroniqueId) await enregistrerEvenement(type);
  }
}

export function variablesDe(chronique: Chronique): Variables {
  return {
    prenom: chronique.prenom,
    genre: chronique.genre,
    amour: chronique.amour,
    posture: chronique.posture,
    doute: chronique.doute,
    verdict: chronique.verdict,
  };
}
