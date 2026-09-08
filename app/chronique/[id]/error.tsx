"use client";

import Link from "next/link";
import { useEffect } from "react";

/* Cette page arrive par un lien colle dans une conversation. Quand la lecture
   echoue, l'ecran d'erreur brut de Next apparait en anglais, sans issue : le
   lecteur en deduit que le lien est mort, et c'est toute la chaine de partage
   qui perd sa credibilite. On dit ce qui se passe, on propose de reessayer, et
   on garde la porte ouverte vers une partie.

   Le statut HTTP reste 500 et l'erreur reste journalisee : on habille l'echec,
   on ne le masque pas. */

export default function ErreurChronique({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[chronik] chronique illisible", error.digest, error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-8 px-6 py-12">
      <div className="flex flex-col gap-4">
        <h1 className="font-narration text-3xl leading-tight">
          Cette chronique n’a pas pu être ouverte.
        </h1>
        <p className="text-sm opacity-70">
          Le lien est peut-être bon, mais quelque chose n’a pas répondu de notre côté.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-encre px-6 py-4 font-medium text-papier active:opacity-80"
        >
          Réessayer
        </button>
        <Link
          href="/jouer"
          className="rounded-full border-2 border-encre/20 px-6 py-4 text-center font-medium active:border-encre active:opacity-80"
        >
          Écrire la mienne
        </Link>
      </div>
    </main>
  );
}
