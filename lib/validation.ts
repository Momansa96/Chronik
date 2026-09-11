import { calculerFinId } from "@/lib/moteur";
import type { Genre, Posture, Verdict } from "@/types/narration";

/* La validation vit ici et non dans le formulaire : une regle qui n'existe que
   dans l'interface n'existe pas. Les memes bornes sont doublees par des check
   en base — le seul endroit qui tient si une future route oublie d'appeler
   cette fonction (docs/BACKEND.md §2). */

/* Espaces refuses : c'est ce qui empeche de saisir un nom complet, donc de
   mettre en scene une personne reelle identifiable (SPEC.md §8). */
const PRENOM = /^[\p{L}'’-]{2,20}$/u;

const GENRES: Genre[] = ["h", "f"];
const POSTURES: Posture[] = ["face", "silence"];
const VERDICTS: Verdict[] = ["justice", "oubli"];

export type EntreeChronique = {
  prenom: string;
  genre: Genre;
  amour: string;
  amourSaisi: boolean;
  posture: Posture;
  appui: boolean;
  verdict: Verdict;
  finId: string;
};

export type Validation =
  | { ok: true; valeur: EntreeChronique }
  | { ok: false; motif: string };

function estDans<T extends string>(valeurs: T[], candidat: unknown): candidat is T {
  return typeof candidat === "string" && (valeurs as string[]).includes(candidat);
}

export function validerChronique(corps: unknown): Validation {
  if (typeof corps !== "object" || corps === null) {
    return { ok: false, motif: "corps absent" };
  }
  const c = corps as Record<string, unknown>;

  const prenom = typeof c.prenom === "string" ? c.prenom.trim() : "";
  if (!PRENOM.test(prenom)) return { ok: false, motif: "prenom invalide" };

  if (!estDans(GENRES, c.genre)) return { ok: false, motif: "genre invalide" };
  if (!estDans(POSTURES, c.posture)) return { ok: false, motif: "posture invalide" };
  if (!estDans(VERDICTS, c.verdict)) return { ok: false, motif: "verdict invalide" };
  if (typeof c.appui !== "boolean") return { ok: false, motif: "appui invalide" };

  const amour = typeof c.amour === "string" ? c.amour.trim() : "";
  if (!PRENOM.test(amour)) return { ok: false, motif: "amour invalide" };

  return {
    ok: true,
    valeur: {
      prenom,
      genre: c.genre,
      amour,
      amourSaisi: c.amourSaisi === true,
      posture: c.posture,
      appui: c.appui,
      verdict: c.verdict,
      /* Jamais lu depuis la requete : recalcule ici, sinon le client
         choisirait sa fin (docs/BACKEND.md §3). */
      finId: calculerFinId(c.posture, c.appui, c.verdict),
    },
  };
}

const TYPES_EVENEMENT = [
  "demarrage",
  /* Fin de la livraison en cours, pas fin de l'histoire : c'est le seul
     indicateur qui dise si une chronique publiee en plusieurs fois retient. */
  "pause_atteinte",
  "fin_atteinte",
  "partage_clique",
  "lecture_partagee",
] as const;

export type TypeEvenement = (typeof TYPES_EVENEMENT)[number];

export function validerTypeEvenement(candidat: unknown): TypeEvenement | null {
  return estDans([...TYPES_EVENEMENT], candidat) ? candidat : null;
}

/* Une chaine de connexion PostgreSQL porte le mot de passe de la base dans son
   URL. Confondue avec l'URL REST du projet, elle finit dans la trace de la
   premiere erreur de fetch — c'est arrive une fois, et c'est ce qui a impose ce
   garde-fou. On refuse donc tout ce qui n'est pas une origine https nue, et le
   message d'erreur ne repete jamais la valeur recue. */
export function normaliserUrlSupabase(brute: string): string {
  let analysee: URL;
  try {
    analysee = new URL(brute);
  } catch {
    throw new Error("[chronik] SUPABASE_URL n’est pas une URL valide");
  }

  if (analysee.username || analysee.password) {
    throw new Error(
      "[chronik] SUPABASE_URL contient des identifiants : attendu l’URL REST du " +
        "projet (https://<ref>.supabase.co), pas la chaîne de connexion PostgreSQL",
    );
  }

  if (analysee.protocol !== "https:") {
    throw new Error("[chronik] SUPABASE_URL doit être en https");
  }

  return analysee.origin;
}
