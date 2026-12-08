-- Portfólio annabia: cadastro de projetos.
-- Roda no projeto Supabase "annabia", compartilhado com o Controle de Horas
-- (tabela registros_horas), por isso tudo tem o prefixo "portfolio_".
-- Para recriar em outro projeto: SQL Editor > New query > cole este arquivo > Run.

-- Quem pode cadastrar/editar projetos. Criar conta no Supabase NÃO dá acesso:
-- é preciso ter uma linha aqui (veja o README, "Liberar acesso ao /admin").
create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  criado_em timestamptz not null default now()
);

alter table public.portfolio_admins enable row level security;
-- Sem policies: ninguém lê ou altera esta tabela pela API; só a função abaixo.

create or replace function public.portfolio_is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.portfolio_admins where user_id = (select auth.uid())
  );
$$;

revoke execute on function public.portfolio_is_admin() from public, anon;
grant execute on function public.portfolio_is_admin() to authenticated;

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 1 and 120),
  category text not null
    check (category in ('identidade-visual', 'social-media', 'desenvolvimento', 'extras')),
  -- Só para "extras": animacoes, ensaios, podcast, institucionais, impressos.
  subcategory text
    check (subcategory is null or subcategory in ('animacoes', 'ensaios', 'podcast', 'institucionais', 'impressos')),
  -- Frase curta usada na descrição do Google e no compartilhamento.
  summary text not null default '' check (char_length(summary) <= 300),
  -- Texto completo. Aceita **negrito** e parágrafos separados por linha em branco.
  description text not null default '',
  cover_url text not null,
  logo_url text,
  gallery text[] not null default '{}',
  -- Links de YouTube ou arquivos .mp4.
  videos text[] not null default '{}',
  -- [{"label": "Veja o repositório", "url": "https://..."}]
  links jsonb not null default '[]'::jsonb check (jsonb_typeof(links) = 'array'),
  coming_soon boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists portfolio_projects_category_idx
  on public.portfolio_projects (category, sort_order);

create or replace function public.portfolio_projects_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists portfolio_projects_touch on public.portfolio_projects;
create trigger portfolio_projects_touch
  before update on public.portfolio_projects
  for each row execute function public.portfolio_projects_touch();

-- Row Level Security: o site lê só os publicados; admins leem e alteram tudo.
alter table public.portfolio_projects enable row level security;

drop policy if exists "publico le projetos publicados" on public.portfolio_projects;
create policy "publico le projetos publicados" on public.portfolio_projects
  for select to anon using (published);

drop policy if exists "logado le publicados ou e admin" on public.portfolio_projects;
create policy "logado le publicados ou e admin" on public.portfolio_projects
  for select to authenticated using (published or (select public.portfolio_is_admin()));

drop policy if exists "admin insere projetos" on public.portfolio_projects;
create policy "admin insere projetos" on public.portfolio_projects
  for insert to authenticated with check ((select public.portfolio_is_admin()));

drop policy if exists "admin atualiza projetos" on public.portfolio_projects;
create policy "admin atualiza projetos" on public.portfolio_projects
  for update to authenticated
  using ((select public.portfolio_is_admin()))
  with check ((select public.portfolio_is_admin()));

drop policy if exists "admin exclui projetos" on public.portfolio_projects;
create policy "admin exclui projetos" on public.portfolio_projects
  for delete to authenticated using ((select public.portfolio_is_admin()));

-- Storage: imagens e vídeos dos projetos. Leitura pública pela URL;
-- só admins enviam, trocam ou apagam arquivos.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio', 'portfolio', true, 52428800,
  array['image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif', 'image/svg+xml', 'video/mp4']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "portfolio admin envia arquivos" on storage.objects;
create policy "portfolio admin envia arquivos" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'portfolio' and (select public.portfolio_is_admin()));

drop policy if exists "portfolio admin atualiza arquivos" on storage.objects;
create policy "portfolio admin atualiza arquivos" on storage.objects
  for update to authenticated
  using (bucket_id = 'portfolio' and (select public.portfolio_is_admin()));

drop policy if exists "portfolio admin apaga arquivos" on storage.objects;
create policy "portfolio admin apaga arquivos" on storage.objects
  for delete to authenticated
  using (bucket_id = 'portfolio' and (select public.portfolio_is_admin()));
