import type { Metadata } from "next";
import Link from "next/link";
import { FORMULES } from "@/types";
import { formatEuros } from "@/lib/utils";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Tarifs",
  description: "Tarifs de location de scooters électriques ZYRO à Brest : journée, week-end, semaine, mois.",
};

const INCLUS = [
  "Casque et gants fournis",
  "Assurance responsabilité civile",
  "Assistance 24h/24 en cas de panne",
  "Recharge complète au départ",
  "Coffre top-case inclus",
];

export default function TarifsPage() {
  return (
    <div className="min-h-screen bg-zyro-black px-6 pb-28 pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
          Tarifs
        </p>
        <h1 className="font-display text-5xl font-bold text-white sm:text-6xl">
          Un prix simple, sans surprise.
        </h1>
        <p className="mt-6 max-w-xl text-white/60">
          Chaque formule inclut l'essentiel. Une empreinte bancaire de 600€ est
          demandée au retrait, non débitée sauf dommage constaté.
        </p>

        <div className="mt-16 grid gap-6 md:grid-cols-4">
          {FORMULES.map((formule) => (
            <div
              key={formule.id}
              className="flex flex-col justify-between rounded-2xl border border-zyro-line bg-zyro-gray p-8"
            >
              <div>
                <p className="font-sans text-sm uppercase tracking-wider text-white/50">
                  {formule.label}
                </p>
                <p className="mt-4 font-display text-5xl font-bold text-white">
                  {formatEuros(formule.prix)}
                </p>
                <p className="mt-3 text-sm text-white/50">{formule.description}</p>
              </div>
              <Link
                href={`/reservation?formule=${formule.id}`}
                className="mt-8 inline-flex items-center justify-center rounded-full bg-zyro-yellow py-3 text-sm font-semibold uppercase tracking-wider text-zyro-black transition-transform hover:scale-105"
              >
                Réserver
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Inclus dans chaque location
            </h2>
            <ul className="mt-6 space-y-4">
              {INCLUS.map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70">
                  <Check className="h-5 w-5 shrink-0 text-zyro-yellow" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Conditions d'accès
            </h2>
            <ul className="mt-6 space-y-4 text-white/70">
              <li>18 ans minimum</li>
              <li>Permis B ou BSR en cours de validité</li>
              <li>Empreinte bancaire de 600€ à la prise en charge</li>
              <li>Paiement intégral avant le départ</li>
            </ul>
            <Link
              href="/conditions"
              className="mt-6 inline-block text-sm uppercase tracking-wider text-zyro-yellow hover:underline"
            >
              Voir toutes les conditions →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
