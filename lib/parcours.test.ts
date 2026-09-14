import { describe, expect, it } from "vitest";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import {
  appliquerChoix,
  appliquerTirage,
  calculerFinId,
  resoudreTexte,
  trouverNoeud,
} from "@/lib/moteur";
import { ETAT_INITIAL, creerReducteur, type Etat } from "@/lib/parcours";
import type { Choix, Genre, Posture, Variables, Verdict } from "@/types/narration";

type Intentions = {
  genre: Genre;
  posture: Posture;
  appui: boolean;
  verdict: Verdict;
  immersion: 0 | 1;
};

/* Le tirage vaut 0 pour un appui, 0.99 sinon : appliquerTirage compare a 0,5. */
const tirageDe = (appui: boolean) => (appui ? 0 : 0.99);

function choixVoulu(noeudId: string, choix: Choix[], i: Intentions): Choix {
  const pose = (predicat: (c: Choix) => boolean) => {
    const trouve = choix.find(predicat);
    expect(trouve, `choix introuvable sur ${noeudId}`).toBeDefined();
    return trouve!;
  };
  if (noeudId === "gateau") {
    return pose((c) => !!c.pose && "posture" in c.pose && c.pose.posture === i.posture);
  }
  if (noeudId === "la-fete") {
    return pose((c) => !!c.pose && "verdict" in c.pose && c.pose.verdict === i.verdict);
  }
  return choix[i.immersion];
}

/* Parcours joue a travers le reducteur, donc soumis a la borne : c'est ce que
   voit reellement un lecteur le jour ou `ouverts` chapitres sont ouverts. */
function jouer(i: Intentions, ouverts: number): { etat: Etat; episodes: number[] } {
  const reducteur = creerReducteur(ouverts);
  const variables: Variables = { prenom: "Ednord", genre: i.genre, amour: "Chimène" };
  const tirage = tirageDe(i.appui);
  let etat = reducteur(ETAT_INITIAL, { type: "demarrer", variables, tirage });
  const episodes: number[] = [];

  /* Garde-fou : un arbre mal cable bouclerait sans fin. */
  for (let pas = 0; pas < 40; pas++) {
    /* Copie locale : `etat` est reaffecte a chaque tour, une condition de
       boucle ne le retrecit donc pas dans le corps. */
    const courant = etat;
    if (courant.etape !== "histoire") break;

    const noeud = trouverNoeud(categorie, courant.noeudId);
    episodes.push(noeud.episode);
    expect(() => resoudreTexte(noeud.texte, courant.variables)).not.toThrow();

    etat = noeud.choix
      ? reducteur(courant, {
          type: "choisir",
          choix: choixVoulu(noeud.id, noeud.choix, i),
          tirage,
        })
      : reducteur(courant, { type: "avancer", tirage });
  }
  return { etat, episodes };
}

/* Meme traversee, mais sans la borne : elle prouve que les chapitres pas encore
   ouverts mènent bien quelque part. Sans ce test, une erreur de cablage au
   chapitre 6 ne se decouvrirait que le matin de son ouverture — et il n'y aurait
   alors personne pour la voir avant les lecteurs. */
function traverserToutLArbre(i: Intentions): { finId: string; variables: Variables } {
  let variables: Variables = { prenom: "Ednord", genre: i.genre, amour: "Chimène" };
  const alea = () => tirageDe(i.appui);
  let id = categorie.noeudInitial;

  for (let pas = 0; pas < 40; pas++) {
    const noeud = trouverNoeud(categorie, id);
    variables = appliquerTirage(noeud, variables, alea);
    expect(() => resoudreTexte(noeud.texte, variables)).not.toThrow();

    if (noeud.choix) {
      const choix = choixVoulu(noeud.id, noeud.choix, i);
      variables = appliquerChoix(variables, choix);
      id = choix.suivant;
    } else {
      expect(noeud.suivant, `nœud sans issue : ${noeud.id}`).toBeDefined();
      id = noeud.suivant!;
    }
    if (id === "fin") break;
  }

  expect(id, "le récit n'aboutit pas à une fin").toBe("fin");
  return { finId: calculerFinId(variables.posture!, variables.appui!, variables.verdict!), variables };
}

const GENRES: Genre[] = ["h", "f"];
const POSTURES: Posture[] = ["face", "silence"];
const VERDICTS: Verdict[] = ["justice", "oubli"];

function toutesLesIntentions(): Intentions[] {
  const liste: Intentions[] = [];
  for (const genre of GENRES)
    for (const posture of POSTURES)
      for (const appui of [true, false])
        for (const verdict of VERDICTS)
          for (const immersion of [0, 1] as const)
            liste.push({ genre, posture, appui, verdict, immersion });
  return liste;
}

describe("récit complet, hors borne de livraison", () => {
  it("mène toujours à la fin correspondant aux choix, sur les 32 parcours", () => {
    for (const i of toutesLesIntentions()) {
      const { finId } = traverserToutLArbre(i);
      expect(finId).toBe(calculerFinId(i.posture, i.appui, i.verdict));
      expect(categorie.fins.some((f) => f.id === finId), `fin ${finId}`).toBe(true);
    }
  });

  it("laisse le choix d'immersion sans effet sur la fin", () => {
    const commun = { genre: "h", posture: "face", appui: true, verdict: "justice" } as const;
    const a = traverserToutLArbre({ ...commun, immersion: 0 });
    const b = traverserToutLArbre({ ...commun, immersion: 1 });
    expect(a.variables).toEqual(b.variables);
  });
});

describe("parcours borné par la date", () => {
  const TOUS = categorie.chapitres.length;

  /* Le test est joue a CHAQUE borne possible, pas seulement a celle du jour :
     un chapitre s'ouvre desormais tout seul, et personne ne sera devant l'ecran
     le matin ou il s'ouvre. Une erreur de cablage au chapitre 6 doit tomber
     aujourd'hui, pas le 17 a six heures. */
  it("s'arrête sur la pause en entrant dans le premier chapitre non ouvert", () => {
    for (let ouverts = 1; ouverts < TOUS; ouverts++) {
      for (const i of toutesLesIntentions()) {
        const { etat, episodes } = jouer(i, ouverts);
        expect(etat.etape, `pause manquée à ${ouverts} chapitres (${i.genre}/${i.posture})`).toBe(
          "pause",
        );
        if (etat.etape !== "pause") throw new Error("état inattendu");

        /* Le teaser affiche est celui du chapitre qu'on QUITTE. S'il annoncait
           le chapitre suivant, l'ecran promettrait ce que le lecteur vient de
           lire. */
        expect(etat.chapitre).toBe(ouverts);
        expect(categorie.chapitres[ouverts - 1].suite, `teaser manquant (${ouverts})`).toBeTruthy();

        const dernier = Math.max(
          ...categorie.noeuds.filter((n) => n.chapitre <= ouverts).map((n) => n.episode),
        );
        expect(episodes.at(-1)).toBe(dernier);
      }
    }
  });

  /* Le dernier chapitre ouvert, il n'y a plus de rendez-vous : une pause
     afficherait un teaser qui n'existe pas, et le partage ne viendrait jamais. */
  it("mène à la fin quand tous les chapitres sont ouverts", () => {
    for (const i of toutesLesIntentions()) {
      const { etat } = jouer(i, TOUS);
      expect(etat.etape, `fin manquée (${i.genre}/${i.posture})`).toBe("fin");
    }
  });

  it("pose la posture avant la pause, et rien d'autre", () => {
    const { etat } = jouer(
      { genre: "f", posture: "silence", appui: true, verdict: "oubli", immersion: 0 },
      3,
    );
    if (etat.etape !== "pause") throw new Error("état inattendu");
    expect(etat.variables.posture).toBe("silence");
    expect(etat.variables.appui).toBeUndefined();
    expect(etat.variables.verdict).toBeUndefined();
  });

  it("fait progresser les épisodes sans jamais reculer", () => {
    for (let ouverts = 1; ouverts <= TOUS; ouverts++) {
      const { episodes } = jouer(
        { genre: "f", posture: "face", appui: false, verdict: "justice", immersion: 0 },
        ouverts,
      );
      expect(episodes[0]).toBe(1);
      for (let n = 1; n < episodes.length; n++) {
        expect(episodes[n]).toBeGreaterThan(episodes[n - 1]);
      }
    }
  });

  it("revient à l'écran du prénom quand on recommence", () => {
    const { etat } = jouer(
      { genre: "h", posture: "face", appui: false, verdict: "justice", immersion: 0 },
      3,
    );
    expect(creerReducteur(3)(etat, { type: "recommencer" })).toEqual(ETAT_INITIAL);
  });
});
