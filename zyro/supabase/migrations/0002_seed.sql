-- ZYRO - Données de démonstration
insert into scooters (nom, immatriculation, statut, autonomie_km, batterie_pourcent, kilometrage)
values
  ('ZYRO One #1', 'ZY-001-BR', 'disponible', 90, 100, 320),
  ('ZYRO One #2', 'ZY-002-BR', 'disponible', 88, 95, 540),
  ('ZYRO One #3', 'ZY-003-BR', 'maintenance', 85, 60, 1200)
on conflict (immatriculation) do nothing;
