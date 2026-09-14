import { describe, expect, it } from "vitest";
import { poidsDuMariage as categorie } from "@/contenu/le-poids-d-un-mariage";
import {
  chapitresOuverts,
  episodesOuverts,
  episodesSelonPosture,
  etiquetteProchainChapitre,
} from "@/lib/livraison";

/* La publication ne dépend plus de personne : elle dépend d'un tableau de dates
   que personne ne relira le matin où il s'applique. Ces tests sont donc la seule
   relecture qu'il aura. */

const instant = (iso: string) => new Date(Date.parse(iso));

describe("table des chapitres", () => {
  it("date chaque chapitre du récit", () => {
    const dernier = Math.max(...categorie.noeuds.map((n) => n.chapitre));
    expect(categorie.chapitres.length).toBe(dernier);
    for (const chapitre of categorie.chapitres) {
      expect(Number.isNaN(Date.parse(chapitre.ouverture)), chapitre.nom).toBe(false);
    }
  });

  /* Une date qui recule ferme un chapitre déjà ouvert : le lecteur revenu pour
     la suite retrouverait la pause d'hier, ou pire, un chapitre disparu au
     milieu de sa lecture. Le comptage de `chapitresOuverts` suppose l'ordre. */
  it("n'ouvre jamais un chapitre avant son précédent", () => {
    const dates = categorie.chapitres.map((c) => Date.parse(c.ouverture));
    for (let n = 1; n < dates.length; n++) {
      expect(dates[n], `chapitre ${n + 1}`).toBeGreaterThanOrEqual(dates[n - 1]);
    }
  });

  /* Sans teaser, l'écran de pause lève. Le dernier chapitre n'en a pas besoin :
     après lui il y a une fin. */
  it("porte un teaser sur tous les chapitres sauf le dernier", () => {
    const dernier = categorie.chapitres.length - 1;
    categorie.chapitres.forEach((chapitre, index) => {
      if (index === dernier) expect(chapitre.suite, chapitre.nom).toBeUndefined();
      else expect(chapitre.suite, chapitre.nom).toBeTruthy();
    });
  });
});

describe("borne du jour", () => {
  it("n'ouvre rien avant la première date", () => {
    const premiere = Date.parse(categorie.chapitres[0].ouverture);
    expect(chapitresOuverts(categorie, new Date(premiere - 1))).toBe(0);
    expect(chapitresOuverts(categorie, new Date(premiere))).toBeGreaterThanOrEqual(1);
  });

  /* Une seconde avant sa date, un chapitre est fermé ; à sa date, il est ouvert.
     C'est la seule chose que ce mécanisme promet, et elle se vérifie chapitre
     par chapitre plutôt qu'une fois sur le premier. */
  it("ouvre chaque chapitre à sa date, pas une seconde avant", () => {
    categorie.chapitres.forEach((chapitre, index) => {
      const date = Date.parse(chapitre.ouverture);
      const memeInstantQueLePrecedent =
        index > 0 && Date.parse(categorie.chapitres[index - 1].ouverture) === date;

      expect(chapitresOuverts(categorie, new Date(date)), chapitre.nom).toBeGreaterThanOrEqual(
        index + 1,
      );
      if (!memeInstantQueLePrecedent) {
        expect(chapitresOuverts(categorie, new Date(date - 1)), chapitre.nom).toBe(index);
      }
    });
  });

  it("ouvre tout le récit une fois la dernière date passée", () => {
    const derniere = Date.parse(categorie.chapitres.at(-1)!.ouverture);
    expect(chapitresOuverts(categorie, new Date(derniere + 1))).toBe(categorie.chapitres.length);
  });

  it("refuse une date d'ouverture illisible", () => {
    const casse = {
      ...categorie,
      chapitres: [{ nom: "Cassé", ouverture: "demain matin" }],
    };
    expect(() => chapitresOuverts(casse, instant("2026-09-20T06:00:00Z"))).toThrow(/illisible/);
  });
});

describe("compteurs affichés", () => {
  /* Le rail annonce « ÉPISODE 03 / N ». Un N qui déborde des chapitres ouverts
     promet des épisodes que le lecteur va chercher en vain. */
  it("compte le dernier épisode des chapitres ouverts", () => {
    for (let ouverts = 1; ouverts <= categorie.chapitres.length; ouverts++) {
      const attendu = Math.max(
        ...categorie.noeuds.filter((n) => n.chapitre <= ouverts).map((n) => n.episode),
      );
      expect(episodesOuverts(categorie, ouverts), `${ouverts} chapitres`).toBe(attendu);
    }
  });

  it("ne compte aucun épisode quand rien n'est ouvert", () => {
    expect(episodesOuverts(categorie, 0)).toBe(0);
    expect(episodesSelonPosture(categorie, 0)).toBe(0);
  });

  /* L'écran de pause promet une relecture différente. Si le compte tombait à
     zéro, la promesse serait fausse — et elle est la seule raison de rester. */
  it("trouve des épisodes qui dépendent de la posture dès le premier chapitre", () => {
    for (let ouverts = 1; ouverts <= categorie.chapitres.length; ouverts++) {
      expect(episodesSelonPosture(categorie, ouverts), `${ouverts} chapitres`).toBeGreaterThan(0);
    }
    expect(episodesSelonPosture(categorie, categorie.chapitres.length)).toBeGreaterThan(
      episodesSelonPosture(categorie, 1),
    );
  });
});

describe("relance affichée sur la pause", () => {
  const fictive = {
    ...categorie,
    chapitres: [
      { nom: "Un", ouverture: "2026-09-14T06:00:00Z", suite: "..." },
      { nom: "Deux", ouverture: "2026-09-15T06:00:00Z", suite: "..." },
      { nom: "Trois", ouverture: "2026-09-18T06:00:00Z" },
    ],
  };

  it("dit demain quand le prochain chapitre ouvre le lendemain", () => {
    expect(etiquetteProchainChapitre(fictive, 1, instant("2026-09-14T20:00:00Z"))).toBe(
      "Nouveau chapitre demain",
    );
  });

  /* Le jour de calendrier compte, pas les 24 heures : à 05h00, l'ouverture de
     06h00 est bien « aujourd'hui », et annoncer « demain » enverrait le lecteur
     revenir un jour trop tard. */
  it("compte en jours de calendrier, pas en tranches de 24 heures", () => {
    expect(etiquetteProchainChapitre(fictive, 1, instant("2026-09-15T05:00:00Z"))).toBe(
      "Nouveau chapitre aujourd'hui",
    );
  });

  it("dit le nombre de jours quand le rythme n'est pas quotidien", () => {
    expect(etiquetteProchainChapitre(fictive, 2, instant("2026-09-15T06:00:00Z"))).toBe(
      "Nouveau chapitre dans 3 jours",
    );
  });

  it("ne promet rien après le dernier chapitre", () => {
    expect(etiquetteProchainChapitre(fictive, 3, instant("2026-09-19T06:00:00Z"))).toBe("");
  });
});
