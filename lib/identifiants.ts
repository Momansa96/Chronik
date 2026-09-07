/* Alphabet URL-safe de 64 caracteres : 64 divise 256, donc le tirage par octet
   masque est non biaise. 64^8 fait environ 2,8 * 10^14 combinaisons pour un
   identifiant de chronique — l'enumeration n'est pas un risque serieux, d'autant
   qu'aucune route ne permet de lister. */
const ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-";

function tirerIdentifiant(longueur: number): string {
  const octets = new Uint8Array(longueur);
  crypto.getRandomValues(octets);
  let sortie = "";
  for (const octet of octets) sortie += ALPHABET[octet & 63];
  return sortie;
}

export function identifiantChronique(): string {
  return tirerIdentifiant(8);
}

export function jetonSuppression(): string {
  return tirerIdentifiant(16);
}
