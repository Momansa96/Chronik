-- Chronik — passage de « Amour et trahison » a « Le poids d'un mariage »
-- A jouer une fois dans l'editeur SQL du projet Supabase.
--
-- DESTRUCTIF : le premier statement supprime les chroniques existantes.
-- Pourquoi on ne peut pas faire autrement : une chronique stocke posture,
-- appui et verdict, et la page /chronique/[id] recalcule la fin a partir de
-- ces trois valeurs. Les fins de l'ancienne histoire (charme_serein_pardon…)
-- n'existent plus. Une ligne conservee ne serait donc pas « une vieille
-- chronique lisible » : ce serait une page qui leve une exception a chaque
-- ouverture. On ne garde pas une donnee qu'aucun code ne sait plus rendre.
--
-- Les evenements sont conserves : ils ne portent aucune donnee personnelle et
-- leur chronique_id passe a NULL tout seul (on delete set null).

begin;

delete from chroniques;

alter table chroniques rename column doute to appui;

alter table chroniques drop constraint if exists chroniques_posture_check;
alter table chroniques drop constraint if exists chroniques_verdict_check;

alter table chroniques
  add constraint chroniques_posture_check check (posture in ('face', 'silence'));
alter table chroniques
  add constraint chroniques_verdict_check check (verdict in ('justice', 'oubli'));

-- Nouveau type d'evenement : la chronique est publiee chapitre par chapitre, et
-- la fin de la livraison en cours n'est pas la fin de l'histoire. Sans ce type,
-- on ne sait pas combien de lecteurs atteignent le rendez-vous.
alter table evenements drop constraint if exists evenements_type_check;
alter table evenements
  add constraint evenements_type_check check (type in
    ('demarrage', 'pause_atteinte', 'fin_atteinte', 'partage_clique', 'lecture_partagee'));

commit;
