import { describe, expect, it } from "vitest";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import { calculerFinId, resoudreTexte, trouverNoeud } from "@/lib/moteur";
import { ETAT_INITIAL, reducteur, type Etat } from "@/lib/parcours";
import type { Genre, Posture, Variables, Verdict } from "@/types/narration";

/* Parcours complet, comme un joueur : c'est le seul test qui prouve que
   l'histoire se traverse de bout en bout, ecran apres ecran. */

type Intentions = {
  genre: Genre;
  posture: Posture;
  doute: boolean;
  verdict: Verdict;
  immersion: 0 | 1;
};

function jouer(intentions: Intentions): { etat: Etat; chapitres: number[] } {
  const { genre, posture, doute, verdict, immersion } = intentions;
  /* Le tirage vaut 0 pour un doute, 0.99 sinon : appliquerTirage compare a 0,5. */
  const tirage = doute ? 0 : 0.99;

  const variables: Variables = { prenom: "Ednord", genre, amour: "Chimène" };
  let etat = reducteur(ETAT_INITIAL, { type: "demarrer", variables, tirage });
  const chapitres: number[] = [];

  /* Garde-fou : un arbre mal cable bouclerait sans fin. */
  for (let pas = 0; pas < 20 && etat.etape === "histoire"; pas++) {
    const noeud = trouverNoeud(categorie, etat.noeudId);
    chapitres.push(noeud.chapitre);

    /* Chaque texte affiche doit se resoudre avec les variables du moment. */
    expect(() => resoudreTexte(noeud.texte, etat.etape === "histoire" ? etat.variables : variables)).not.toThrow();

    if (!noeud.choix) {
      etat = reducteur(etat, { type: "avancer", tirage });
      continue;
    }

    const voulu =
      noeud.id === "posture"
        ? noeud.choix.find((c) => c.pose && "posture" in c.pose && c.pose.posture === posture)
        : noeud.id === "confrontation"
          ? noeud.choix.find((c) => c.pose && "verdict" in c.pose && c.pose.verdict === verdict)
          : noeud.choix[immersion];

    expect(voulu, `choix introuvable sur ${noeud.id}`).toBeDefined();
    etat = reducteur(etat, { type: "choisir", choix: voulu!, tirage });
  }

  return { etat, chapitres };
}

describe("parcours complet", () => {
  const GENRES: Genre[] = ["h", "f"];
  const POSTURES: Posture[] = ["charme", "prudence"];
  const VERDICTS: Verdict[] = ["pardon", "rupture"];

  it("mène toujours à la fin correspondant aux choix, sur les 32 parcours", () => {
    for (const genre of GENRES) {
      for (const posture of POSTURES) {
        for (const doute of [true, false]) {
          for (const verdict of VERDICTS) {
            for (const immersion of [0, 1] as const) {
              const { etat } = jouer({ genre, posture, doute, verdict, immersion });

              expect(etat.etape, "le parcours n'aboutit pas").toBe("fin");
              if (etat.etape !== "fin") return;

              expect(etat.variables.posture).toBe(posture);
              expect(etat.variables.doute).toBe(doute);
              expect(etat.variables.verdict).toBe(verdict);

              const fin = categorie.fins.find(
                (f) => f.id === calculerFinId(posture, doute, verdict),
              );
              expect(fin).toBeDefined();
            }
          }
        }
      }
    }
  });

  it("fait progresser les chapitres sans jamais reculer, de 1 à 5", () => {
    const { chapitres } = jouer({
      genre: "f",
      posture: "prudence",
      doute: true,
      verdict: "rupture",
      immersion: 0,
    });
    expect(chapitres[0]).toBe(1);
    expect(chapitres.at(-1)).toBe(5);
    for (let i = 1; i < chapitres.length; i++) {
      expect(chapitres[i]).toBeGreaterThanOrEqual(chapitres[i - 1]);
    }
  });

  /* Le choix d'immersion ne doit rien changer d'autre que la lecture
     (SPEC.md §3, N5). */
  it("laisse le choix d'immersion sans effet sur la fin", () => {
    const commun = { genre: "h", posture: "charme", doute: true, verdict: "pardon" } as const;
    const a = jouer({ ...commun, immersion: 0 });
    const b = jouer({ ...commun, immersion: 1 });
    expect(a.etat).toEqual(b.etat);
  });

  it("revient à l'écran du prénom quand on recommence", () => {
    const { etat } = jouer({
      genre: "h",
      posture: "charme",
      doute: false,
      verdict: "pardon",
      immersion: 0,
    });
    expect(reducteur(etat, { type: "recommencer" })).toEqual(ETAT_INITIAL);
  });
});
