"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex h-screen min-h-[720px] w-full items-end overflow-hidden bg-zyro-black">
      <div className="absolute inset-0">
        <div
          className="h-full w-full animate-zoom-slow bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-scooter-brest.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zyro-black via-zyro-black/40 to-zyro-black/60" />
        <div className="absolute inset-0 bg-zyro-black/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-40">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mb-4 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow"
        >
          Location premium — Brest
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="font-display text-6xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          Ride
          <br />
          Different.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 max-w-md font-sans text-lg text-white/70"
        >
          Découvre Brest autrement. Un scooter électrique premium, réservé en
          ligne, à récupérer en agence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-10"
        >
          <Button href="/reservation">Réserver maintenant</Button>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/50"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}
