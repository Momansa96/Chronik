import { NextResponse } from "next/server";
import { creerChronique, enregistrerEvenement } from "@/lib/chroniques";
import { validerChronique } from "@/lib/validation";

export async function POST(requeteEntrante: Request) {
  let corps: unknown;
  try {
    corps = await requeteEntrante.json();
  } catch {
    return NextResponse.json({ motif: "json illisible" }, { status: 400 });
  }

  const validation = validerChronique(corps);
  if (!validation.ok) {
    /* On ne repare pas une valeur douteuse : echouer bruyamment. */
    return NextResponse.json({ motif: validation.motif }, { status: 400 });
  }

  try {
    const { id, jeton } = await creerChronique(validation.valeur);
    /* Emis ici, cote serveur, et non a l'ecran : une fin n'est atteinte que si
       la chronique est reellement ecrite. */
    await enregistrerEvenement("fin_atteinte", id);
    return NextResponse.json({ id, jetonSuppression: jeton }, { status: 201 });
  } catch (erreur) {
    console.error("[chronik] creation de chronique impossible", erreur);
    return NextResponse.json({ motif: "enregistrement impossible" }, { status: 500 });
  }
}
