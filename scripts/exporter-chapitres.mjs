/* Exporte les chapitres pas encore publies en Markdown relisible.
   Usage : node scripts/exporter-chapitres.mjs

   Pourquoi un script plutot qu'un fichier ecrit a la main : le Markdown serait
   alors une seconde version des memes textes, et deux versions d'un meme texte
   finissent toujours par diverger — celle qu'on corrige et celle qu'on oublie.
   Ici la source reste contenu/le-poids-d-un-mariage-suite.ts, et le document se
   regenere.

   Les marqueurs {prenom}, {amour}, [m/f] et <m/f> sont laisses tels quels :
   c'est ce qu'une relecture doit voir. Les resoudre pour un joueur imaginaire
   cacherait justement les accords a verifier.

   Node avertit qu'il reparse le .ts importe faute de "type": "module" dans le
   package.json. NE PAS l'ajouter pour faire taire l'avertissement : il changerait
   la resolution de modules de tout le projet, a commencer par les fichiers de
   configuration de Next. Le bruit est le moindre des deux maux. */

import { readFileSync, writeFileSync } from "node:fs";
import { chapitresSuivants } from "../contenu/le-poids-d-un-mariage-suite.ts";

const SOURCE = "contenu/le-poids-d-un-mariage.ts";
const SORTIE = "docs/CHAPITRES_A_VENIR.md";

/* Les noms de chapitres vivent dans le fichier publie, qu'on ne veut pas
   importer pour ca : il embarque les sept episodes en ligne. Une lecture
   textuelle suffit, et son echec se voit tout de suite. */
function nomsDeChapitres() {
  const fichier = readFileSync(SOURCE, "utf8");
  const bloc = fichier.match(/chapitres: \[([\s\S]*?)\],/);
  if (!bloc) throw new Error(`chapitres introuvables dans ${SOURCE}`);
  return [...bloc[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
}

const ETIQUETTES = {
  genre: { h: "joueur : homme", f: "joueuse : femme" },
  posture: { face: "posture : face", silence: "posture : silence" },
  appui: { oui: "appui : la famille répond", non: "appui : personne" },
};

/* Rend un Texte en une liste de variantes { chemin, texte }. La forme est
   recursive : un episode peut varier selon le genre puis, dans chaque branche,
   selon la posture. */
function variantes(texte, chemin = []) {
  if (typeof texte === "string") return [{ chemin, texte }];
  return Object.entries(texte.cas).flatMap(([cle, sous]) =>
    variantes(sous, [...chemin, ETIQUETTES[texte.selon][cle]]),
  );
}

function rendreTexte(texte) {
  const liste = variantes(texte);
  if (liste.length === 1) return `${liste[0].texte}\n`;
  return liste
    .map((v) => `**${v.chemin.join(" · ")}**\n\n${v.texte}\n`)
    .join("\n---\n\n");
}

const chapitres = nomsDeChapitres();
const lignes = [
  "# Le poids d'un mariage — chapitres à venir",
  "",
  "**Document généré. Ne pas le modifier à la main.**",
  "",
  "La source des textes est `contenu/le-poids-d-un-mariage-suite.ts` ; ce fichier",
  "n'est là que pour se relire. Après toute réécriture :",
  "",
  "```",
  "node scripts/exporter-chapitres.mjs",
  "```",
  "",
  "Les marqueurs sont laissés en place, parce que ce sont eux qu'une relecture",
  "doit vérifier : `{prenom}` et `{amour}` sont remplacés à l'affichage,",
  "`[masculin/féminin]` s'accorde sur le joueur, `<masculin/féminin>` sur l'époux.",
  "",
  "Publier un chapitre demande deux gestes solidaires : déplacer son bloc de nœuds",
  "vers `contenu/le-poids-d-un-mariage.ts`, et augmenter les deux nombres de",
  "`livraison`. Trois tests tombent si l'un des deux est oublié.",
  "",
];

let chapitreCourant = null;
for (const noeud of chapitresSuivants) {
  if (noeud.chapitre !== chapitreCourant) {
    chapitreCourant = noeud.chapitre;
    lignes.push("", "---", "", `## Chapitre ${chapitreCourant} — ${chapitres[chapitreCourant - 1]}`, "");
  }

  lignes.push(`### Épisode ${noeud.episode} — ${noeud.titre}`, "");
  if (noeud.tirage) lignes.push(`*Tirage 50/50 de \`${noeud.tirage}\`.*`, "");
  lignes.push(rendreTexte(noeud.texte));

  if (noeud.question) {
    lignes.push("", `**Question :** ${variantes(noeud.question)[0].texte}`, "");
    for (const [i, choix] of noeud.choix.entries()) {
      const pose = choix.pose ? ` → pose \`${JSON.stringify(choix.pose)}\`` : "";
      lignes.push(`- **${String.fromCharCode(65 + i)}.** ${variantes(choix.libelle)[0].texte}${pose}`);
    }
    lignes.push("");
  }
}

const rendu = lignes.join("\n").replace(/\n{4,}/g, "\n\n\n") + "\n";

/* Un document genere qui a pris du retard est pire qu'aucun document : quelqu'un
   relit et corrige un texte qui n'est plus celui que le moteur affiche. Le mode
   --verifier permet de le dire au lieu de l'esperer. */
if (process.argv.includes("--verifier")) {
  const surDisque = readFileSync(SORTIE, "utf8");
  if (surDisque !== rendu) {
    console.error(`${SORTIE} n'est plus a jour. Relancer : npm run chapitres`);
    process.exit(1);
  }
  console.log(`${SORTIE} — a jour`);
} else {
  writeFileSync(SORTIE, rendu);
  console.log(`${SORTIE} — ${chapitresSuivants.length} épisodes`);
}
