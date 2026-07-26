"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FORMULES } from "@/types";
import { formatEuros } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function PricingSection() {
  return (
    <section className="bg-zyro-gray px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
              Tarifs
            </p>
            <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
              Simple. Transparent.
            </h2>
          </div>
          <Link
            href="/tarifs"
            className="flex items-center gap-2 font-sans text-sm uppercase tracking-wider text-white/70 hover:text-zyro-yellow"
          >
            Voir tous les détails <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-4">
          {FORMULES.map((formule, i) => (
            <motion.div
              key={formule.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-zyro-line bg-zyro-black p-8"
            >
              <div>
                <p className="font-sans text-sm uppercase tracking-wider text-white/50">
                  {formule.label}
                </p>
                <p className="mt-4 font-display text-4xl font-bold text-white">
                  {formatEuros(formule.prix)}
                </p>
                <p className="mt-3 text-sm text-white/50">{formule.description}</p>
              </div>
              <Link
                href={`/reservation?formule=${formule.id}`}
                className="mt-8 inline-flex items-center justify-center rounded-full border border-white/20 py-3 text-sm uppercase tracking-wider text-white transition-colors hover:border-zyro-yellow hover:text-zyro-yellow"
              >
                Choisir
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
