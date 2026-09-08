/* Base des URL absolues. Les metadonnees de partage sont rendues par le serveur :
   une URL relative dans og:image et le robot d'apercu de Facebook ne trouve rien
   — donc pas d'apercu, donc pas de clic (docs/BACKEND.md §4).

   Le navigateur ne passe jamais par ici : il connait sa propre origine, qui ne
   peut pas etre mal configuree. */

function sansBarreFinale(valeur: string): string {
  return valeur.replace(/\/+$/, "");
}

export function origineSite(env: Record<string, string | undefined> = process.env): string {
  /* Une variable declaree vide sur la plateforme est le piege : elle existe,
     donc un simple test de presence la retiendrait, et toutes les URL de
     partage deviendraient relatives. */
  const declaree = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (declaree) return sansBarreFinale(declaree);

  /* Repli sur l'URL que Vercel injecte de lui-meme : tant que le domaine n'est
     pas tranche, un apercu pointant vers une adresse de deploiement vaut mieux
     qu'un apercu pointant vers localhost. */
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL?.trim() || env.VERCEL_URL?.trim();
  if (vercel) return `https://${sansBarreFinale(vercel)}`;

  return "http://localhost:3000";
}
