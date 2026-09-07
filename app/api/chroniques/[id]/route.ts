import { NextResponse } from "next/server";
import { supprimerChronique } from "@/lib/chroniques";

export async function DELETE(
  requeteEntrante: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const jeton = new URL(requeteEntrante.url).searchParams.get("jeton");

  if (!jeton) {
    return NextResponse.json({ motif: "jeton absent" }, { status: 400 });
  }

  try {
    const supprimee = await supprimerChronique(id, jeton);
    if (!supprimee) {
      /* Meme reponse que pour un identifiant inconnu : un jeton faux ne doit
         pas reveler qu'une chronique existe. */
      return NextResponse.json({ motif: "introuvable" }, { status: 404 });
    }
    return new NextResponse(null, { status: 204 });
  } catch (erreur) {
    console.error("[chronik] suppression impossible", erreur);
    return NextResponse.json({ motif: "suppression impossible" }, { status: 500 });
  }
}
