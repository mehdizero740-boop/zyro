"use client";

import { useState } from "react";
import { FORMULES } from "@/types";
import { formatEuros } from "@/lib/utils";

export default function AdminTarifsPage() {
  const [tarifs, setTarifs] = useState(FORMULES);

  function modifierPrix(id: string, prix: number) {
    setTarifs((prev) => prev.map((f) => (f.id === id ? { ...f, prix } : f)));
  }

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">Tarifs</h1>
      <p className="mt-2 text-white/50">
        Modifie les prix des formules affichées sur le site.
      </p>

      <div className="mt-8 space-y-4">
        {tarifs.map((formule) => (
          <div
            key={formule.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zyro-line bg-zyro-gray p-6"
          >
            <div>
              <p className="font-display text-lg font-bold text-white">
                {formule.label}
              </p>
              <p className="text-sm text-white/40">{formule.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formule.prix}
                onChange={(e) => modifierPrix(formule.id, Number(e.target.value))}
                className="w-28 rounded-lg border border-zyro-line bg-zyro-black px-4 py-2 text-right text-white outline-none focus:border-zyro-yellow"
              />
              <span className="text-white/50">€</span>
            </div>
          </div>
        ))}
      </div>

      <button className="mt-8 rounded-full bg-zyro-yellow px-8 py-4 text-sm font-semibold uppercase tracking-wider text-zyro-black">
        Enregistrer ({tarifs.map((t) => formatEuros(t.prix)).join(" / ")})
      </button>
      <p className="mt-3 text-xs text-white/30">
        Connecte Supabase pour persister ces modifications côté serveur.
      </p>
    </div>
  );
}
