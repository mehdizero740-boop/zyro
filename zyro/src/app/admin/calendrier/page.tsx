import { createClient } from "@/lib/supabase/server";
import { formatDateFR } from "@/lib/utils";

export default async function AdminCalendrierPage() {
  const supabase = await createClient();
  const { data: datesBloquees } = await supabase
    .from("dates_bloquees")
    .select("*")
    .order("date");

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Calendrier</h1>
          <p className="mt-2 text-white/50">Gère les dates bloquées pour la location.</p>
        </div>
        <button className="rounded-full bg-zyro-yellow px-6 py-3 text-sm font-semibold uppercase tracking-wider text-zyro-black">
          Bloquer une date
        </button>
      </div>

      <div className="mt-8 rounded-2xl border border-zyro-line bg-zyro-gray p-8">
        <h2 className="font-display text-lg font-bold text-white">Dates bloquées</h2>
        <ul className="mt-6 space-y-3">
          {datesBloquees && datesBloquees.length > 0 ? (
            datesBloquees.map((d) => (
              <li
                key={d.id}
                className="flex items-center justify-between rounded-lg border border-zyro-line px-4 py-3 text-sm text-white/80"
              >
                <span>{formatDateFR(d.date)}</span>
                <span className="text-white/40">{d.motif}</span>
              </li>
            ))
          ) : (
            <p className="text-sm text-white/40">Aucune date bloquée actuellement.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
