-- Crear la tabla de obras
create table if not exists public.obras (
  id uuid primary key default gen_random_uuid(),
  categoria text not null default '',
  numero text not null default '',
  obra text not null default '',
  tipo_impresion text not null default '',
  enmarcado text not null default '',
  medidas text not null default '',
  lugar text not null default '',
  anio text not null default '',
  precio text not null default '',
  observaciones text not null default '',
  imagen text not null default '',
  link text not null default '',
  orden integer not null default 0,
  created_at timestamptz not null default now()
);

-- Habilitar RLS (los accesos se hacen con service role desde el servidor)
alter table public.obras enable row level security;
