import { describe, expect, it } from "vitest";
import {
  normaliserUrlSupabase,
  validerChronique,
  validerTypeEvenement,
} from "@/lib/validation";

const CORPS = {
  prenom: "Ednord",
  genre: "h",
  amour: "Chimène",
  amourSaisi: true,
  posture: "charme",
  doute: true,
  verdict: "rupture",
};

describe("validation d'une chronique", () => {
  it("accepte un corps conforme", () => {
    const resultat = validerChronique(CORPS);
    expect(resultat.ok).toBe(true);
  });

  /* Le coeur de la validation serveur : le client ne choisit pas sa fin. */
  it("recalcule fin_id et ignore celui envoyé par le client", () => {
    const resultat = validerChronique({ ...CORPS, finId: "charme_serein_pardon" });
    expect(resultat.ok).toBe(true);
    if (!resultat.ok) return;
    expect(resultat.valeur.finId).toBe("charme_doute_rupture");
  });

  /* Espace refusé = pas de nom complet, donc pas de personne réelle
     identifiable mise en scène (SPEC.md §8). */
  it("refuse un prénom contenant un espace", () => {
    expect(validerChronique({ ...CORPS, prenom: "Ednord Dossou" }).ok).toBe(false);
    expect(validerChronique({ ...CORPS, amour: "Chimène Ahouissou" }).ok).toBe(false);
  });

  it("refuse les longueurs hors bornes", () => {
    expect(validerChronique({ ...CORPS, prenom: "E" }).ok).toBe(false);
    expect(validerChronique({ ...CORPS, prenom: "E".repeat(21) }).ok).toBe(false);
  });

  it("accepte les prénoms accentués, apostrophés ou composés", () => {
    for (const prenom of ["Sènami", "N’Da", "Marie-Ange"]) {
      expect(validerChronique({ ...CORPS, prenom }).ok, prenom).toBe(true);
    }
  });

  it("refuse toute valeur hors des listes attendues", () => {
    expect(validerChronique({ ...CORPS, genre: "x" }).ok).toBe(false);
    expect(validerChronique({ ...CORPS, posture: "vengeance" }).ok).toBe(false);
    expect(validerChronique({ ...CORPS, verdict: "peut-être" }).ok).toBe(false);
    expect(validerChronique({ ...CORPS, doute: "oui" }).ok).toBe(false);
  });

  it("refuse un corps absent ou d'un autre type", () => {
    expect(validerChronique(null).ok).toBe(false);
    expect(validerChronique("bonjour").ok).toBe(false);
  });

  it("nettoie les espaces autour des prénoms", () => {
    const resultat = validerChronique({ ...CORPS, prenom: "  Ednord  " });
    expect(resultat.ok).toBe(true);
    if (!resultat.ok) return;
    expect(resultat.valeur.prenom).toBe("Ednord");
  });
});

describe("validation d'un événement", () => {
  it("accepte les quatre types prévus", () => {
    for (const type of [
      "demarrage",
      "fin_atteinte",
      "partage_clique",
      "lecture_partagee",
    ]) {
      expect(validerTypeEvenement(type)).toBe(type);
    }
  });

  it("refuse tout autre type", () => {
    expect(validerTypeEvenement("clic")).toBeNull();
    expect(validerTypeEvenement(42)).toBeNull();
  });
});

describe("URL Supabase", () => {
  it("accepte l’URL REST du projet", () => {
    expect(normaliserUrlSupabase("https://abcd.supabase.co")).toBe(
      "https://abcd.supabase.co",
    );
    expect(normaliserUrlSupabase("https://abcd.supabase.co/")).toBe(
      "https://abcd.supabase.co",
    );
  });

  /* Le cas qui a fait fuiter un mot de passe dans un journal. */
  it("refuse une chaîne de connexion PostgreSQL, sans répéter la valeur reçue", () => {
    const chaine = "postgresql://postgres:motdepasse@db.abcd.supabase.co:5432/postgres";
    expect(() => normaliserUrlSupabase(chaine)).toThrow(/identifiants/);
    try {
      normaliserUrlSupabase(chaine);
    } catch (erreur) {
      expect((erreur as Error).message).not.toContain("motdepasse");
    }
  });

  it("refuse le http et le vide", () => {
    expect(() => normaliserUrlSupabase("http://abcd.supabase.co")).toThrow(/https/);
    expect(() => normaliserUrlSupabase("abcd.supabase.co")).toThrow(/valide/);
  });
});
