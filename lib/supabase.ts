import "server-only";
import { normaliserUrlSupabase } from "@/lib/validation";

/* Acces a Supabase par l'API REST, sans client officiel : quatre requetes ne
   justifient pas une dependance, et ce qui n'est pas installe ne peut pas
   finir par accident dans le bundle navigateur (docs/BACKEND.md §1).

   Les variables sont lues a l'appel et non au chargement du module : une
   valeur absente au build ne doit pas etre figee dans le deploiement. */

type Methode = "GET" | "POST" | "PATCH" | "DELETE";

function configuration(): { url: string; cle: string } {
  const url = process.env.SUPABASE_URL;
  const cle = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !cle) {
    throw new Error(
      "[chronik] configuration Supabase absente : SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY",
    );
  }
  /* Valide avant tout appel : une URL porteuse d'identifiants ne doit jamais
     atteindre fetch, dont la trace d'erreur reproduirait l'URL en entier. */
  return { url: normaliserUrlSupabase(url), cle };
}

export async function requete(
  chemin: string,
  options: { methode: Methode; corps?: unknown; entetes?: Record<string, string> },
): Promise<Response> {
  const { url, cle } = configuration();

  const reponse = await fetch(`${url}/rest/v1/${chemin}`, {
    method: options.methode,
    headers: {
      apikey: cle,
      Authorization: `Bearer ${cle}`,
      "Content-Type": "application/json",
      ...options.entetes,
    },
    body: options.corps === undefined ? undefined : JSON.stringify(options.corps),
    cache: "no-store",
  });

  if (!reponse.ok) {
    /* Motif stable et greppable : une alerte peut s'y accrocher. */
    throw new Error(
      `[chronik] supabase ${options.methode} ${chemin} : ${reponse.status} ${await reponse.text()}`,
    );
  }

  return reponse;
}
