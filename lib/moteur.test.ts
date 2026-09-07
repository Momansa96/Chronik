import { describe, expect, it } from "vitest";
import { amourEtTrahison as categorie } from "@/contenu/amour-et-trahison";
import type { Genre, Posture, Variables, Verdict } from "@/types/narration";
import {
  appliquerChoix,
  appliquerTirage,
  calculerFinId,
  interpoler,
  resoudreTexte,
  tirerAmour,
  trouverFin,
  trouverNoeud,
} from "@/lib/moteur";

const POSTURES: Posture[] = ["charme", "prudence"];
const VERDICTS: Verdict[] = ["pardon", "rupture"];
const GENRES: Genre[] = ["h", "f"];

function variables(partiel: Partial<Variables> = {}): Variables {
  return { prenom: "Ednord", genre: "h", amour: "Chimène", ...partiel };
}

describe("interpolation", () => {
  it("remplace les deux prénoms", () => {
    expect(interpoler("{prenom} et {amour}", variables())).toBe("Ednord et Chimène");
  });

  it("accorde sur le joueur, pas sur l'intérêt amoureux", () => {
    const texte = "{prenom} est [parti/partie]";
    expect(interpoler(texte, variables({ genre: "h" }))).toBe("Ednord est parti");
    expect(interpoler(texte, variables({ genre: "f" }))).toBe("Ednord est partie");
  });
});

describe("textes du contenu", () => {
  /* Le test qui compte : aucun marqueur ne doit survivre au rendu, quelle que
     soit la combinaison de variables. C'est le seul garde-fou contre un
     [fort/forte] affiché en production. */
  it("ne laisse aucun marqueur non résolu, sur tous les parcours", () => {
    for (const genre of GENRES) {
      for (const posture of POSTURES) {
        for (const doute of [true, false]) {
          for (const verdict of VERDICTS) {
            const v = variables({ genre, posture, doute, verdict });
            const rendus = [
              ...categorie.noeuds.map((n) => resoudreTexte(n.texte, v)),
              ...categorie.noeuds.flatMap((n) => [
                n.question ? interpoler(n.question, v) : "",
                ...(n.choix ?? []).map((c) => interpoler(c.libelle, v)),
              ]),
              ...(() => {
                const fin = trouverFin(categorie, v);
                return [fin.titre, fin.texte, fin.morale].map((t) => interpoler(t, v));
              })(),
            ];
            /* La prose n'utilise ni accolade ni crochet : leur presence apres
               rendu est donc toujours un marqueur oublie, y compris mal ferme. */
            for (const rendu of rendus) {
              expect(rendu, "accolade non résolue").not.toMatch(/[{}]/);
              expect(rendu, "crochet non résolu").not.toMatch(/[[\]]/);
            }
          }
        }
      }
    }
  });

  it("échoue bruyamment si une variable attendue manque", () => {
    const montee = trouverNoeud(categorie, "montee");
    expect(() => resoudreTexte(montee.texte, variables())).toThrow(/posture/);
  });
});

describe("arbre narratif", () => {
  it("ne mène qu'à des nœuds existants ou à la fin", () => {
    const ids = new Set(categorie.noeuds.map((n) => n.id));
    const cibles = categorie.noeuds.flatMap((n) => [
      ...(n.suivant ? [n.suivant] : []),
      ...(n.choix ?? []).map((c) => c.suivant),
    ]);
    for (const cible of cibles) {
      expect(cible === "fin" || ids.has(cible)).toBe(true);
    }
  });

  it("part d'un nœud initial existant", () => {
    expect(() => trouverNoeud(categorie, categorie.noeudInitial)).not.toThrow();
  });

  it("couvre les huit fins, toutes distinctes", () => {
    const attendues = POSTURES.flatMap((p) =>
      [true, false].flatMap((d) => VERDICTS.map((v) => calculerFinId(p, d, v))),
    );
    expect(new Set(attendues).size).toBe(8);
    for (const id of attendues) {
      expect(categorie.fins.some((f) => f.id === id)).toBe(true);
    }
  });

  /* La posture est le premier choix du joueur, le plus engageant : si elle ne
     changeait pas la fin, elle serait decorative (SPEC.md §3, N8). */
  it("fait compter la posture dans la fin obtenue", () => {
    for (const doute of [true, false]) {
      for (const verdict of VERDICTS) {
        const avec = (posture: Posture) =>
          trouverFin(categorie, variables({ posture, doute, verdict }));
        expect(avec("charme").titre).not.toBe(avec("prudence").titre);
        expect(avec("charme").morale).not.toBe(avec("prudence").morale);
      }
    }
  });
});

describe("tirages", () => {
  it("tire l'intérêt amoureux dans le pool opposé au joueur", () => {
    expect(categorie.prenomsAmour.h).toContain(tirerAmour(categorie, "h", () => 0));
    expect(categorie.prenomsAmour.f).toContain(tirerAmour(categorie, "f", () => 0.99));
  });

  it("ne retire pas le doute si le nœud est revu", () => {
    const signal = trouverNoeud(categorie, "signal");
    const dejaTire = variables({ doute: true });
    expect(appliquerTirage(signal, dejaTire, () => 0.99).doute).toBe(true);
  });

  it("ne tire rien sur un nœud sans tirage", () => {
    const intro = trouverNoeud(categorie, "intro");
    expect(appliquerTirage(intro, variables(), () => 0).doute).toBeUndefined();
  });
});

describe("choix", () => {
  it("pose la variable portée par le choix", () => {
    const posture = trouverNoeud(categorie, "posture");
    const apres = appliquerChoix(variables(), posture.choix![0]);
    expect(apres.posture).toBe("charme");
  });

  it("ne pose rien sur un choix d'immersion", () => {
    const avertissement = trouverNoeud(categorie, "avertissement");
    const apres = appliquerChoix(variables(), avertissement.choix![0]);
    expect(apres).toEqual(variables());
  });
});
