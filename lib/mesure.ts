import type { TypeEvenement } from "@/lib/validation";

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
