"use client";

import { motion } from "framer-motion";
import { BatteryCharging, ShieldCheck, MapPinned, Sparkles } from "lucide-react";

const RAISONS = [
  {
    icon: BatteryCharging,
    titre: "100% électrique",
    texte: "Silencieux, propre, jusqu'à 90 km d'autonomie réelle sur les collines brestoises.",
  },
  {
    icon: ShieldCheck,
    titre: "Zéro paperasse",
    texte: "Réservation en ligne en 3 minutes. Pas de compte à créer, pas d'abonnement.",
  },
  {
    icon: MapPinned,
    titre: "Une seule agence",
    texte: "Retrait au Port de Commerce. Un contact humain, pas une appli en libre-service.",
  },
  {
    icon: Sparkles,
    titre: "Finition premium",
    texte: "Carbone, selle piquée, suspensions réglables. Un scooter pensé comme une pièce de design.",
  },
];

export function WhyZyro() {
  return (
    <section className="bg-zyro-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
            Pourquoi ZYRO
          </p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Une autre façon de rouler à Brest.
          </h2>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {RAISONS.map((raison, i) => (
            <motion.div
              key={raison.titre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-zyro-line bg-zyro-gray p-8 transition-colors hover:border-zyro-yellow/50"
            >
              <raison.icon className="h-8 w-8 text-zyro-yellow" />
              <h3 className="mt-6 font-display text-xl font-semibold text-white">
                {raison.titre}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {raison.texte}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
