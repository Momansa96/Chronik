import { describe, expect, it } from "vitest";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import { chapitresSuivants } from "@/contenu/le-poids-d-un-mariage-suite";
import {
  appliquerChoix,
  appliquerTirage,
  calculerFinId,
  resoudreTexte,
  trouverNoeud,
} from "@/lib/moteur";
import { ETAT_INITIAL, reducteur, type Etat } from "@/lib/parcours";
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

/* Parcours joue a travers le reducteur, donc soumis a la borne de livraison :
   c'est ce que voit reellement un lecteur aujourd'hui. */
function jouer(i: Intentions): { etat: Etat; episodes: number[] } {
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

/* Le recit entier, chapitres publies et suite reunis. Il n'existe que dans les
   tests : c'est precisement ce qui permet a l'application de ne pas l'embarquer. */
const recitComplet = { ...categorie, noeuds: [...categorie.noeuds, ...chapitresSuivants] };

/* Meme traversee, mais sans la borne : elle prouve que les chapitres deja
   ecrits et pas encore publies mènent bien quelque part. Sans ce test, une
   erreur de cablage au chapitre 6 ne se decouvrirait que le jour de sa mise en
   ligne. */
function traverserToutLArbre(i: Intentions): { finId: string; variables: Variables } {
  let variables: Variables = { prenom: "Ednord", genre: i.genre, amour: "Chimène" };
  const alea = () => tirageDe(i.appui);
  let id = recitComplet.noeudInitial;

  for (let pas = 0; pas < 40; pas++) {
    const noeud = trouverNoeud(recitComplet, id);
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

describe("parcours publié", () => {
  it("s'arrête sur la pause en entrant dans le premier chapitre non publié", () => {
    for (const i of toutesLesIntentions()) {
      const { etat, episodes } = jouer(i);
      expect(etat.etape, `le parcours n'atteint pas la pause (${i.genre}/${i.posture})`).toBe(
        "pause",
      );
      expect(episodes.at(-1)).toBe(categorie.livraison.episodes);
    }
  });

  it("pose la posture avant la pause, et rien d'autre", () => {
    const { etat } = jouer({
      genre: "f",
      posture: "silence",
      appui: true,
      verdict: "oubli",
      immersion: 0,
    });
    if (etat.etape !== "pause") throw new Error("état inattendu");
    expect(etat.variables.posture).toBe("silence");
    expect(etat.variables.appui).toBeUndefined();
    expect(etat.variables.verdict).toBeUndefined();
  });

  it("fait progresser les épisodes sans jamais reculer", () => {
    const { episodes } = jouer({
      genre: "f",
      posture: "face",
      appui: false,
      verdict: "justice",
      immersion: 0,
    });
    expect(episodes[0]).toBe(1);
    for (let n = 1; n < episodes.length; n++) {
      expect(episodes[n]).toBeGreaterThan(episodes[n - 1]);
    }
  });

  it("revient à l'écran du prénom quand on recommence", () => {
    const { etat } = jouer({
      genre: "h",
      posture: "face",
      appui: false,
      verdict: "justice",
      immersion: 0,
    });
    expect(reducteur(etat, { type: "recommencer" })).toEqual(ETAT_INITIAL);
  });
});
