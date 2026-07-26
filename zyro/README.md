# ZYRO — Ride Different.

Site de location de scooters électriques premium à Brest. Réservation en
ligne, retrait en agence au Port de Commerce.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS + Framer Motion
- Supabase (base de données + auth prête)
- React Hook Form + Zod
- React Query + Zustand
- Lucide Icons

## Démarrage

\`\`\`bash
npm install
cp .env.example .env
# renseigner les clés Supabase et Google Maps dans .env
npm run dev
\`\`\`

Le site est disponible sur http://localhost:3000

## Base de données

Les migrations SQL se trouvent dans `supabase/migrations/`. À exécuter dans
l'éditeur SQL de ton projet Supabase, dans l'ordre :

1. `0001_init.sql` — tables clients, scooters, reservations, dates_bloquees + RLS
2. `0002_seed.sql` — quelques scooters de démonstration

## Pages

- `/` — Accueil (Hero, Pourquoi ZYRO, présentation scooter, galerie, tarifs, CTA)
- `/tarifs` — Détail des formules et conditions d'accès
- `/reservation` — Formulaire de réservation en 2 étapes, sans création de compte
- `/conditions` — Conditions générales de location
- `/contact` — Coordonnées de l'agence + carte Google Maps
- `/admin` — Dashboard (réservations, scooters, clients, calendrier, statistiques, tarifs)

## Paiement

Stripe est préparé (variables d'environnement présentes dans `.env.example`)
mais désactivé (`NEXT_PUBLIC_STRIPE_ENABLED=false`). Le paiement se fait
actuellement en agence, avant le départ.

## PWA / SEO

Manifest, sitemap.xml, robots.txt et données Schema.org (LocalBusiness) sont
générés automatiquement. Pense à ajouter un vrai favicon dans `public/`.
