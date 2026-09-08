import type { TypeEvenement } from "@/lib/validation";

/* Meme alphabet que lib/identifiants.ts, meme longueur : ce qui vient de l'URL
   n'est pas une donnee de confiance, et un identifiant mal forme ferait echouer
   la cle etrangere cote base — donc perdre l'evenement lui-meme. */
const IDENTIFIANT_CHRONIQUE = /^[A-Za-z0-9_-]{8}$/;

/* La chronique d'ou vient le joueur, quand il arrive par le CTA d'une page
   partagee. Sans elle, le retour de boucle se mesurerait en comparant tous les
   demarrages aux lectures partagees — un rapport qui peut depasser 1 et ne veut
   rien dire (docs/BACKEND.md §6). */
export function origineDuParcours(recherche: string): string | undefined {
  const depuis = new URLSearchParams(recherche).get("depuis");
  return depuis && IDENTIFIANT_CHRONIQUE.test(depuis) ? depuis : undefined;
}

/* Signal de mesure cote navigateur. keepalive : l'appel doit survivre a la
   navigation qui le declenche. Un echec de mesure ne casse jamais le parcours,
   d'ou le catch vide — assume, et sans consequence visible pour le joueur. */
export function signaler(type: TypeEvenement, chroniqueId?: string): void {
  void fetch("/api/evenements", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, chroniqueId }),
    keepalive: true,
  }).catch(() => {});
}
