import type { Categorie, Texte } from "@/types/narration";

/* La borne de livraison est un calcul, plus une constante qu'on incremente a la
   main un matin sur deux. Tout part d'ici, et tout prend la date en parametre :
   aucune fonction de ce fichier ne lit l'horloge.

   Ce n'est pas de la coquetterie de testabilite. Si l'instant etait lu au fond
   du moteur, il serait lu dans le navigateur, donc sur l'horloge du telephone —
   et un Android d'entree de gamme mal regle ouvrirait le dernier chapitre le
   premier jour. La date vient du serveur, elle descend en parametre, et le
   client ne decide de rien. */

/* Nombre de chapitres ouverts a cet instant. Les chapitres sont ranges dans
   l'ordre et leurs dates sont croissantes (test dans livraison.test.ts) : on
   compte, on ne cherche pas.

   Une date d'ouverture illisible ne se rattrape pas en silence — un NaN
   comparerait faux et fermerait tout le recit sans rien dire. */
export function chapitresOuverts(categorie: Categorie, maintenant: Date): number {
  let ouverts = 0;
  for (const chapitre of categorie.chapitres) {
    const ouverture = Date.parse(chapitre.ouverture);
    if (Number.isNaN(ouverture)) {
      throw new Error(`date d'ouverture illisible sur « ${chapitre.nom} » : ${chapitre.ouverture}`);
    }
    if (ouverture > maintenant.getTime()) break;
    ouverts++;
  }
  return ouverts;
}

/* Le total affiche a droite du numero d'episode. Il se compte au lieu de se
   declarer : les branches sautent des noeuds, mais le plus long parcours passe
   toujours par le dernier episode des chapitres ouverts. */
export function episodesOuverts(categorie: Categorie, ouverts: number): number {
  const episodes = categorie.noeuds
    .filter((noeud) => noeud.chapitre <= ouverts)
    .map((noeud) => noeud.episode);
  return episodes.length === 0 ? 0 : Math.max(...episodes);
}

/* L'ecran de pause promet une relecture differente. La promesse doit rester
   vraie quand un chapitre s'ouvre tout seul : on compte les episodes ouverts
   qui dependent reellement de la posture, plutot que d'ecrire « trois » et de
   laisser le chiffre pourrir au premier lever de soleil. */
function dependDeLaPosture(texte: Texte): boolean {
  if (typeof texte === "string") return false;
  if (texte.selon === "posture") return true;
  return Object.values(texte.cas).some((sous) => dependDeLaPosture(sous as Texte));
}

export function episodesSelonPosture(categorie: Categorie, ouverts: number): number {
  return categorie.noeuds.filter(
    (noeud) => noeud.chapitre <= ouverts && dependDeLaPosture(noeud.texte),
  ).length;
}

/* « Nouveau chapitre demain » etait vrai tant qu'un humain publiait chaque
   matin. Avec des dates ecrites une fois pour toutes, un rythme qui change
   transformerait cette phrase en mensonge sans que personne ne la relise : elle
   se derive donc de l'ecart reel, en jours de calendrier UTC — l'heure
   d'Abidjan. */
export function delaiProchainChapitre(
  categorie: Categorie,
  ouverts: number,
  maintenant: Date,
): number | null {
  const prochain = categorie.chapitres[ouverts];
  if (!prochain) return null;

  const jour = 24 * 60 * 60 * 1000;
  const minuitDe = (instant: number) => Math.floor(instant / jour);
  return minuitDe(Date.parse(prochain.ouverture)) - minuitDe(maintenant.getTime());
}

export function etiquetteProchainChapitre(
  categorie: Categorie,
  ouverts: number,
  maintenant: Date,
): string {
  const jours = delaiProchainChapitre(categorie, ouverts, maintenant);
  if (jours === null) return "";
  if (jours <= 0) return "Nouveau chapitre aujourd'hui";
  if (jours === 1) return "Nouveau chapitre demain";
  return `Nouveau chapitre dans ${jours} jours`;
}
