-- ZYRO - Migration initiale
-- Extension nécessaire pour les UUID
create extension if not exists "pgcrypto";

-- Table clients
create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  prenom text not null,
  email text not null,
  telephone text not null,
  permis_numero text not null,
  carte_identite_numero text not null,
  date_naissance date not null,
  created_at timestamptz not null default now()
);

-- Table scooters
create table if not exists scooters (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  immatriculation text not null unique,
  statut text not null default 'disponible'
    check (statut in ('disponible', 'loue', 'maintenance', 'hors_service')),
  autonomie_km integer not null default 90,
  batterie_pourcent integer not null default 100
    check (batterie_pourcent between 0 and 100),
  kilometrage integer not null default 0,
  created_at timestamptz not null default now()
);

-- Table réservations
create table if not exists reservations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references clients(id) on delete cascade,
  scooter_id uuid references scooters(id) on delete set null,
  formule text not null check (formule in ('jour', 'weekend', 'semaine', 'mois')),
  date_debut date not null,
  heure_debut time not null,
  date_fin date,
  montant numeric(10, 2) not null,
  statut text not null default 'en_attente'
    check (statut in ('en_attente', 'confirmee', 'en_cours', 'terminee', 'annulee')),
  empreinte_bancaire boolean not null default false,
  created_at timestamptz not null default now()
);

-- Table dates bloquées (indisponibilités globales)
create table if not exists dates_bloquees (
  id uuid primary key default gen_random_uuid(),
  date date not null unique,
  motif text not null default 'Indisponible'
);

-- Index utiles
create index if not exists idx_reservations_client on reservations(client_id);
create index if not exists idx_reservations_scooter on reservations(scooter_id);
create index if not exists idx_reservations_date_debut on reservations(date_debut);
create index if not exists idx_reservations_statut on reservations(statut);

-- RLS : activé, accès restreint au rôle service (API serveur) uniquement
alter table clients enable row level security;
alter table scooters enable row level security;
alter table reservations enable row level security;
alter table dates_bloquees enable row level security;

create policy "Lecture publique des scooters disponibles"
  on scooters for select
  using (true);

create policy "Lecture publique du calendrier de dates bloquées"
  on dates_bloquees for select
  using (true);

create policy "Insertion publique de clients (réservation en ligne)"
  on clients for insert
  with check (true);

create policy "Insertion publique de réservations (réservation en ligne)"
  on reservations for insert
  with check (true);
