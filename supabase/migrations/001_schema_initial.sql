-- Chronik — schema initial (docs/BACKEND.md §2)
-- A jouer une fois dans l'editeur SQL du projet Supabase.

create table if not exists chroniques (
  id                text primary key,
  prenom            text not null check (char_length(prenom) between 2 and 20),
  genre             text not null check (genre in ('h', 'f')),
  amour             text not null check (char_length(amour) between 2 and 20),
  amour_saisi       boolean not null default false,
  posture           text not null check (posture in ('charme', 'prudence')),
  doute             boolean not null,
  verdict           text not null check (verdict in ('pardon', 'rupture')),
  fin_id            text not null,
  jeton_suppression text not null,
  created_at        timestamptz not null default now()
);

create table if not exists evenements (
  id           bigserial primary key,
  type         text not null check (type in
                 ('demarrage', 'fin_atteinte', 'partage_clique', 'lecture_partagee')),
  chronique_id text references chroniques(id) on delete set null,
  created_at   timestamptz not null default now()
);

create index if not exists evenements_type_date on evenements (type, created_at);

-- RLS activee sans aucune policy : le role anon ne peut rien, seul le role de
-- service (exclusivement cote serveur) passe. Plus simple a raisonner qu'un jeu
-- de policies permissives, et ca echoue du bon cote si une cle fuite.
alter table chroniques enable row level security;
alter table evenements enable row level security;
