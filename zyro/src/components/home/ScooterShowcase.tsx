"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const SPECS = [
  { label: "Autonomie", valeur: "90 km" },
  { label: "Vitesse max", valeur: "45 km/h" },
  { label: "Recharge", valeur: "3h30" },
  { label: "Coffre", valeur: "30 L" },
];

export function ScooterShowcase() {
  return (
    <section className="relative overflow-hidden bg-zyro-gray px-6 py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/3] overflow-hidden rounded-3xl"
        >
          <Image
            src="/images/hero-scooter-brest.png"
            alt="Scooter électrique ZYRO devant le château de Brest"
            fill
            className="object-cover"
          />
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow"
          >
            Le modèle ZYRO One
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl font-bold text-white sm:text-5xl"
          >
            Conçu pour la ville, taillé pour durer.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-lg text-white/60"
          >
            Habillage carbone, suspensions à gaz, freinage à disque double.
            Chaque ZYRO One est révisé avant chaque location pour une
            expérience sans compromis.
          </motion.p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            {SPECS.map((spec, i) => (
              <motion.div
                key={spec.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="border-l-2 border-zyro-yellow pl-4"
              >
                <p className="font-display text-2xl font-bold text-white">
                  {spec.valeur}
                </p>
                <p className="text-xs uppercase tracking-wider text-white/50">
                  {spec.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
