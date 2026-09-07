"use client";

import { useEffect } from "react";
import { signaler } from "@/lib/mesure";

/* Signale la lecture depuis le navigateur et non au rendu serveur : la page
   sera aussi visitee par les robots d'apercu de Facebook et WhatsApp, dont les
   passages gonfleraient le denominateur du retour de boucle. */
export default function SignalLecture({ chroniqueId }: { chroniqueId: string }) {
  useEffect(() => signaler("lecture_partagee", chroniqueId), [chroniqueId]);
  return null;
}
