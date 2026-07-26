"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-zyro-black px-6 py-32 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-zyro-yellow/10 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-2xl"
      >
        <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Prêt à rouler différemment ?
        </h2>
        <p className="mt-6 text-white/60">
          Réserve ton ZYRO en 3 minutes, récupère-le à l'agence de Brest.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href="/reservation">Réserver maintenant</Button>
        </div>
      </motion.div>
    </section>
  );
}
