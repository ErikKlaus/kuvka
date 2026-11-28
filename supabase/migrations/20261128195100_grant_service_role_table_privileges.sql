-- Mengembalikan hak akses tabel untuk service_role (Edge Function game-engine) dan hak SELECT ber-RLS untuk authenticated.
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

grant select on public.profiles, public.categories, public.rooms, public.room_players, public.drawings to authenticated;

revoke all on all tables in schema public from anon;
