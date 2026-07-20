-- Activa el modo de analisis grupal con consentimiento.
-- Ejecuta este script en Supabase > SQL Editor.

alter table public.perfiles
add column if not exists comparte_datos boolean not null default false;

grant usage on schema public to anon, authenticated;

grant select, insert, update
on public.perfiles
to authenticated;

grant select, insert, update, delete
on public.registros_videojuegos
to authenticated;

create or replace function public.usuario_comparte_datos(registro_user_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.perfiles p
    where p.id = registro_user_id
      and p.comparte_datos = true
  );
$$;

grant execute on function public.usuario_comparte_datos(uuid) to authenticated;

drop policy if exists "Usuarios pueden crear su perfil"
on public.perfiles;

create policy "Usuarios pueden crear su perfil"
on public.perfiles
for insert
to authenticated
with check (auth.uid() = id);

drop policy if exists "Usuarios pueden ver registros propios o compartidos"
on public.registros_videojuegos;

create policy "Usuarios pueden ver registros propios o compartidos"
on public.registros_videojuegos
for select
to authenticated
using (
  auth.uid() = user_id
  or public.usuario_comparte_datos(user_id)
);

drop policy if exists "Usuarios pueden actualizar su consentimiento"
on public.perfiles;

create policy "Usuarios pueden actualizar su consentimiento"
on public.perfiles
for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Usuarios pueden ver perfiles propios o compartidos"
on public.perfiles;

create policy "Usuarios pueden ver perfiles propios o compartidos"
on public.perfiles
for select
to authenticated
using (
  auth.uid() = id
  or comparte_datos = true
);

notify pgrst, 'reload schema';
