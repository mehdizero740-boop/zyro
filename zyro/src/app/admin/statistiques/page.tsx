import { TrendingUp, Users, Bike, Euro } from "lucide-react";
import { StatCard } from "@/components/admin/StatsCards";

export default function AdminStatistiquesPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Statistiques</h1>
      <p className="mt-2 text-white/50">Performance de l&apos;activité ZYRO.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Revenu total" valeur="0 €" icon={Euro} />
        <StatCard label="Taux d'occupation" valeur="0 %" icon={TrendingUp} />
        <StatCard label="Clients uniques" valeur="0" icon={Users} />
        <StatCard label="Locations totales" valeur="0" icon={Bike} />
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-zyro-line bg-zyro-gray p-8">
          <h2 className="font-display text-lg font-bold text-white">
            Répartition par formule
          </h2>
          <p className="mt-4 text-sm text-white/40">
            Connecte Supabase pour afficher la répartition réelle des réservations
            par formule (journée, week-end, semaine, mois).
          </p>
        </div>
        <div className="rounded-2xl border border-zyro-line bg-zyro-gray p-8">
          <h2 className="font-display text-lg font-bold text-white">
            Évolution du revenu
          </h2>
          <p className="mt-4 text-sm text-white/40">
            Un graphique d&apos;évolution mensuelle s&apos;affichera ici une fois les
            données connectées.
          </p>
        </div>
      </div>
    </div>
  );
}
