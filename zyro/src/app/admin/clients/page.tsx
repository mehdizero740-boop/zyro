import { createClient } from "@/lib/supabase/server";

export default async function AdminClientsPage() {
  const supabase = await createClient();
  const { data: clients } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Clients</h1>
      <p className="mt-2 text-white/50">Base clients enregistrée lors des réservations.</p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-zyro-line">
        <table className="w-full text-left text-sm">
          <thead className="bg-zyro-gray text-white/50">
            <tr>
              <th className="px-6 py-4">Nom</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Téléphone</th>
              <th className="px-6 py-4">Permis</th>
            </tr>
          </thead>
          <tbody>
            {clients && clients.length > 0 ? (
              clients.map((c) => (
                <tr key={c.id} className="border-t border-zyro-line text-white/80">
                  <td className="px-6 py-4">
                    {c.prenom} {c.nom}
                  </td>
                  <td className="px-6 py-4">{c.email}</td>
                  <td className="px-6 py-4">{c.telephone}</td>
                  <td className="px-6 py-4">{c.permis_numero}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-6 py-10 text-center text-white/40">
                  Aucun client pour le moment.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
