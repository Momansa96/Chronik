import { describe, expect, it } from "vitest";
import { origineDuParcours } from "@/lib/mesure";

describe("origineDuParcours", () => {
  it("retient l'identifiant transmis par le CTA d'une page partagee", () => {
    expect(origineDuParcours("?depuis=NbMe93TS")).toBe("NbMe93TS");
  });

  it("ignore une arrivee directe", () => {
    expect(origineDuParcours("")).toBeUndefined();
    expect(origineDuParcours("?autre=1")).toBeUndefined();
  });

  /* Un identifiant mal forme n'existe pas en base : la cle etrangere ferait
     echouer l'insertion, et le demarrage disparaitrait de la mesure. */
  it("ignore une valeur qui ne peut pas etre un identifiant de chronique", () => {
    expect(origineDuParcours("?depuis=")).toBeUndefined();
    expect(origineDuParcours("?depuis=trop-court")).toBeUndefined();
    expect(origineDuParcours("?depuis=NbMe93TSenTrop")).toBeUndefined();
    expect(origineDuParcours("?depuis=../etc/x")).toBeUndefined();
  });
});
