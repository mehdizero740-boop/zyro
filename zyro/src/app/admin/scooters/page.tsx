import { createClient } from "@/lib/supabase/server";
import { cn } from "@/lib/utils";

const STATUT_STYLES: Record<string, string> = {
  disponible: "bg-emerald-500/15 text-emerald-400",
  loue: "bg-zyro-yellow/15 text-zyro-yellow",
  maintenance: "bg-orange-500/15 text-orange-400",
  hors_service: "bg-red-500/15 text-red-400",
};

export default async function AdminScootersPage() {
  const supabase = await createClient();
  const { data: scooters } = await supabase
    .from("scooters")
    .select("*")
    .order("nom");

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Scooters</h1>
          <p className="mt-2 text-white/50">État de la flotte ZYRO.</p>
        </div>
        <button className="rounded-full bg-zyro-yellow px-6 py-3 text-sm font-semibold uppercase tracking-wider text-zyro-black">
          Ajouter un scooter
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {scooters && scooters.length > 0 ? (
          scooters.map((s) => (
            <div key={s.id} className="rounded-2xl border border-zyro-line bg-zyro-gray p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-bold text-white">{s.nom}</p>
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold capitalize",
                    STATUT_STYLES[s.statut]
                  )}
                >
                  {s.statut.replace("_", " ")}
                </span>
              </div>
              <p className="mt-2 text-sm text-white/50">{s.immatriculation}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    {s.batterie_pourcent}%
                  </p>
                  <p className="text-xs text-white/40">Batterie</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    {s.autonomie_km} km
                  </p>
                  <p className="text-xs text-white/40">Autonomie</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    {s.kilometrage}
                  </p>
                  <p className="text-xs text-white/40">Km total</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white/40">
            Aucun scooter enregistré. Connecte Supabase pour gérer la flotte.
          </p>
        )}
      </div>
    </div>
  );
}
