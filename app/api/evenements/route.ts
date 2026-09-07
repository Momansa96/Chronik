import { NextResponse } from "next/server";
import { enregistrerEvenement } from "@/lib/chroniques";
import { validerTypeEvenement } from "@/lib/validation";

export async function POST(requeteEntrante: Request) {
  let corps: unknown;
  try {
    corps = await requeteEntrante.json();
  } catch {
    return NextResponse.json({ motif: "json illisible" }, { status: 400 });
  }

  const type = validerTypeEvenement((corps as { type?: unknown })?.type);
  if (!type) return NextResponse.json({ motif: "type inconnu" }, { status: 400 });

  const chroniqueId = (corps as { chroniqueId?: unknown }).chroniqueId;
  await enregistrerEvenement(
    type,
    typeof chroniqueId === "string" ? chroniqueId : undefined,
  );

  return new NextResponse(null, { status: 204 });
}
