import { describe, expect, it } from "vitest";
import { poidsDuMariage as publie } from "@/contenu/le-poids-d-un-mariage";
import { chapitresSuivants } from "@/contenu/le-poids-d-un-mariage-suite";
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

/* Les tests de contenu portent sur le recit entier : un chapitre pas encore
   publie doit rester relisible et resolvable, sinon il pourrit en attendant son
   tour. Les tests de borne, eux, interrogent `publie`. */
const categorie = { ...publie, noeuds: [...publie.noeuds, ...chapitresSuivants] };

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
              resoudreTexte(categorie.pause.texte, v),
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

  /* La borne de livraison est un chiffre facile a bouger seul. Ces deux tests
     disent tout de suite que le repere "EPISODE 03 / 07" a cesse d'etre vrai. */
  it("déclare une borne de livraison qui existe dans les chapitres", () => {
    expect(publie.livraison.chapitres).toBeGreaterThanOrEqual(1);
    expect(publie.livraison.chapitres).toBeLessThanOrEqual(publie.chapitres.length);
  });

  /* Le piege du decoupage en deux fichiers : deplacer un bloc sans bouger les
     nombres, ou l'inverse. Ces deux tests disent lequel des deux a ete oublie. */
  it("n'embarque dans l'application que les chapitres publiés", () => {
    for (const noeud of publie.noeuds) {
      expect(noeud.chapitre, `${noeud.id} dépasse la borne`).toBeLessThanOrEqual(
        publie.livraison.chapitres,
      );
    }
    for (const noeud of chapitresSuivants) {
      expect(noeud.chapitre, `${noeud.id} devrait être publié`).toBeGreaterThan(
        publie.livraison.chapitres,
      );
    }
  });

  /* Le garde-fou de la borne : `derniers` doit decrire exactement la frontiere.
     Trop court, un lecteur tombe sur « noeud inconnu » au milieu du recit ;
     trop long, une erreur de cablage se deguise en pause. */
  it("déclare exactement les nœuds dont la suite n'est pas publiée", () => {
    const publies = new Set(publie.noeuds.map((n) => n.id));
    const sortants = publie.noeuds
      .filter((n) =>
        [...(n.suivant ? [n.suivant] : []), ...(n.choix ?? []).map((c) => c.suivant)].some(
          (cible) => cible !== "fin" && !publies.has(cible),
        ),
      )
      .map((n) => n.id);

    expect([...publie.livraison.derniers].sort()).toEqual(sortants.sort());
    for (const id of publie.livraison.derniers) {
      expect(publies.has(id), `nœud de borne inconnu : ${id}`).toBe(true);
    }
  });

  it("annonce autant d'épisodes que le plus long parcours publié", () => {
    const dernier = Math.max(...publie.noeuds.map((n) => n.episode));
    expect(publie.livraison.episodes).toBe(dernier);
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
