import { CalendarDays, Bike, Users, Euro } from "lucide-react";
import { StatCard } from "@/components/admin/StatsCards";

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Dashboard</h1>
      <p className="mt-2 text-white/50">Vue d&apos;ensemble de l&apos;activité ZYRO.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Réservations en cours" valeur="0" icon={CalendarDays} />
        <StatCard label="Scooters disponibles" valeur="0 / 0" icon={Bike} />
        <StatCard label="Clients enregistrés" valeur="0" icon={Users} />
        <StatCard label="Revenu du mois" valeur="0 €" icon={Euro} />
      </div>

      <div className="mt-10 rounded-2xl border border-zyro-line bg-zyro-gray p-8">
        <h2 className="font-display text-xl font-bold text-white">
          Dernières réservations
        </h2>
        <p className="mt-4 text-sm text-white/40">
          Connecte Supabase (variables .env) pour afficher les réservations en
          temps réel ici.
        </p>
      </div>
    </div>
  );
}
