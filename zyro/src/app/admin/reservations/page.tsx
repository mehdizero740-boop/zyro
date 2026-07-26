import { createClient } from "@/lib/supabase/server";
import { formatEuros, formatDateFR } from "@/lib/utils";

export default async function AdminReservationsPage() {
  const supabase = await createClient();
  const { data: reservations } = await supabase
    .from("reservations")
    .select("*, clients(nom, prenom)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Réservations</h1>
      <p className="mt-2 text-white/50">Liste de toutes les réservations clients.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-zyro-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-zyro-gray text-white/50">
            <tr>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Formule</th>
              <th className="px-6 py-4">Départ</th>
              <th className="px-6 py-4">Montant</th>
              <th className="px-6 py-4">Statut</th>
            </tr>
          </thead>
          <tbody>
            {reservations && reservations.length > 0 ? (
              reservations.map((r) => (
                <tr key={r.id} className="border-t border-zyro-line text-white/80">
                  <td className="px-6 py-4">
                    {r.clients?.prenom} {r.clients?.nom}
                  </td>
                  <td className="px-6 py-4 capitalize">{r.formule}</td>
                  <td className="px-6 py-4">
                    {formatDateFR(r.date_debut)} — {r.heure_debut}
                  </td>
                  <td className="px-6 py-4">{formatEuros(r.montant)}</td>
                  <td className="px-6 py-4 capitalize">{r.statut.replace("_", " ")}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-white/40">
                  Aucune réservation pour le moment. Connecte Supabase pour voir les données réelles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
