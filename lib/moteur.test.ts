import { describe, expect, it } from "vitest";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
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

const POSTURES: Posture[] = ["face", "silence"];
const VERDICTS: Verdict[] = ["justice", "oubli"];
const GENRES: Genre[] = ["h", "f"];

/* Les tests de contenu portent sur le recit entier, pas sur les chapitres
   ouverts du jour : un chapitre qui attend sa date doit rester relisible et
   resolvable, sinon il pourrit en attendant son tour. Ce qui depend de la date
   est teste dans livraison.test.ts, ou la date est fournie. */

function variables(partiel: Partial<Variables> = {}): Variables {
  return { prenom: "Ednord", genre: "h", amour: "Chimène", ...partiel };
}

describe("interpolation", () => {
  it("remplace les deux prénoms", () => {
    expect(interpoler("{prenom} et {amour}", variables())).toBe("Ednord et Chimène");
  });

  it("accorde [..] sur le joueur", () => {
    const texte = "{prenom} est [parti/partie]";
    expect(interpoler(texte, variables({ genre: "h" }))).toBe("Ednord est parti");
    expect(interpoler(texte, variables({ genre: "f" }))).toBe("Ednord est partie");
  });

  /* Les deux notations lisent dans des sens opposes : c'est tout l'interet, et
     c'est exactement ce qu'une relecture humaine rate. */
  it("accorde <..> sur l'époux, donc à l'inverse du joueur", () => {
    const texte = "<Il/Elle> ne répond pas";
    expect(interpoler(texte, variables({ genre: "h" }))).toBe("Elle ne répond pas");
    expect(interpoler(texte, variables({ genre: "f" }))).toBe("Il ne répond pas");
  });

  it("accepte une variante d'accord vide", () => {
    expect(interpoler("réveillé[/e]", variables({ genre: "f" }))).toBe("réveillée");
    expect(interpoler("réveillé[/e]", variables({ genre: "h" }))).toBe("réveillé");
  });

  it("descend dans les embranchements imbriqués", () => {
    const texte = {
      selon: "genre",
      cas: {
        h: { selon: "posture", cas: { face: "A", silence: "B" } },
        f: "C",
      },
    } as const;
    expect(resoudreTexte(texte, variables({ genre: "h", posture: "face" }))).toBe("A");
    expect(resoudreTexte(texte, variables({ genre: "h", posture: "silence" }))).toBe("B");
    expect(resoudreTexte(texte, variables({ genre: "f" }))).toBe("C");
  });
});

describe("textes du contenu", () => {
  /* Le test qui compte : aucun marqueur ne doit survivre au rendu, quelle que
     soit la combinaison de variables. C'est le seul garde-fou contre un
     [fort/forte] affiché en production — et il couvre le récit entier, y
     compris les chapitres pas encore publiés, pour qu'ils ne pourrissent pas
     en attendant leur tour. */
  it("ne laisse aucun marqueur non résolu, sur tous les parcours", () => {
    for (const genre of GENRES) {
      for (const posture of POSTURES) {
        for (const appui of [true, false]) {
          for (const verdict of VERDICTS) {
            const v = variables({ genre, posture, appui, verdict });
            const fin = trouverFin(categorie, v);
            const rendus = [
              ...categorie.noeuds.map((n) => resoudreTexte(n.texte, v)),
              ...categorie.noeuds.map((n) => n.titre),
              ...categorie.noeuds.flatMap((n) => [
                n.question ? resoudreTexte(n.question, v) : "",
                ...(n.choix ?? []).map((c) => resoudreTexte(c.libelle, v)),
              ]),
              ...categorie.chapitres.flatMap((c) => (c.suite ? [resoudreTexte(c.suite, v)] : [])),
              fin.titre,
              resoudreTexte(fin.texte, v),
              resoudreTexte(fin.morale, v),
            ];
            /* La prose n'utilise ni accolade, ni crochet, ni chevron : leur
               presence apres rendu est donc toujours un marqueur oublie, y
               compris mal ferme. */
            for (const rendu of rendus) {
              expect(rendu, "accolade non résolue").not.toMatch(/[{}]/);
              expect(rendu, "crochet non résolu").not.toMatch(/[[\]]/);
              expect(rendu, "chevron non résolu").not.toMatch(/[<>]/);
            }
          }
        }
      }
    }
  });

  it("échoue bruyamment si une variable attendue manque", () => {
    const laDispute = trouverNoeud(categorie, "la-dispute");
    expect(() => resoudreTexte(laDispute.texte, variables())).toThrow(/posture/);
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
      expect(cible === "fin" || ids.has(cible), `cible inconnue : ${cible}`).toBe(true);
    }
  });

  /* Un noeud qu'aucun chemin n'atteint est un episode ecrit que personne ne
     lira. C'est arrive : `dalanda-devine` a ete saute pendant des heures parce
     que l'episode precedent pointait deux crans plus loin, et rien ne le
     signalait — le parcours atteignait quand meme une fin. */
  it("n'a aucun nœud inatteignable", () => {
    const atteints = new Set([categorie.noeudInitial]);
    let ajoute = true;
    while (ajoute) {
      ajoute = false;
      for (const noeud of categorie.noeuds) {
        if (!atteints.has(noeud.id)) continue;
        const cibles = [
          ...(noeud.suivant ? [noeud.suivant] : []),
          ...(noeud.choix ?? []).map((c) => c.suivant),
        ];
        for (const cible of cibles) {
          if (cible !== "fin" && !atteints.has(cible)) {
            atteints.add(cible);
            ajoute = true;
          }
        }
      }
    }
    const orphelins = categorie.noeuds.filter((n) => !atteints.has(n.id)).map((n) => n.id);
    expect(orphelins, "épisodes qu'aucun chemin n'atteint").toEqual([]);
  });

  it("part d'un nœud initial existant", () => {
    expect(() => trouverNoeud(categorie, categorie.noeudInitial)).not.toThrow();
  });

  it("n'a aucun identifiant de nœud en double", () => {
    const ids = categorie.noeuds.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("couvre les huit fins, toutes distinctes", () => {
    const attendues = POSTURES.flatMap((p) =>
      [true, false].flatMap((a) => VERDICTS.map((v) => calculerFinId(p, a, v))),
    );
    expect(new Set(attendues).size).toBe(8);
    for (const id of attendues) {
      expect(categorie.fins.some((f) => f.id === id), `fin manquante : ${id}`).toBe(true);
    }
  });

  /* La posture est le premier choix du joueur, le plus engageant : si elle ne
     changeait pas la fin, elle serait decorative (SPEC.md §3). */
  it("fait compter la posture dans la fin obtenue", () => {
    for (const appui of [true, false]) {
      for (const verdict of VERDICTS) {
        const avec = (posture: Posture) =>
          trouverFin(categorie, variables({ posture, appui, verdict }));
        expect(avec("face").titre).not.toBe(avec("silence").titre);
        expect(avec("face").morale).not.toBe(avec("silence").morale);
      }
    }
  });

  /* Le nom de chapitre affiche sur le rail se lit a l'index `chapitre - 1` :
     une table plus courte que le recit rendrait ce rail vide sans rien casser
     ailleurs. */
  it("nomme autant de chapitres que le récit en compte", () => {
    const dernier = Math.max(...categorie.noeuds.map((n) => n.chapitre));
    expect(categorie.chapitres.length).toBe(dernier);
  });
});

describe("tirages", () => {
  it("tire l'époux dans le pool opposé au joueur", () => {
    expect(categorie.prenomsAmour.h).toContain(tirerAmour(categorie, "h", () => 0));
    expect(categorie.prenomsAmour.f).toContain(tirerAmour(categorie, "f", () => 0.99));
  });

  it("ne retire pas l'appui si le nœud est revu", () => {
    const maman = trouverNoeud(categorie, "maman");
    const dejaTire = variables({ appui: true });
    expect(appliquerTirage(maman, dejaTire, () => 0.99).appui).toBe(true);
  });

  it("ne tire rien sur un nœud sans tirage", () => {
    const matin = trouverNoeud(categorie, "matin");
    expect(appliquerTirage(matin, variables(), () => 0).appui).toBeUndefined();
  });
});

describe("choix", () => {
  it("pose la variable portée par le choix", () => {
    const gateau = trouverNoeud(categorie, "gateau");
    const apres = appliquerChoix(variables(), gateau.choix![0]);
    expect(apres.posture).toBe("face");
  });

  it("ne pose rien sur un choix d'immersion", () => {
    const promesse = trouverNoeud(categorie, "la-promesse");
    const apres = appliquerChoix(variables(), promesse.choix![0]);
    expect(apres).toEqual(variables());
  });
});
