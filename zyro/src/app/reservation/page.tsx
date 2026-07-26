import type { Metadata } from "next";
import { ReservationForm } from "@/components/reservation/ReservationForm";

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réserve ton scooter électrique ZYRO à Brest en quelques minutes.",
};

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ formule?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="min-h-screen bg-zyro-black px-6 pb-28 pt-40">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <p className="mb-3 font-sans text-sm uppercase tracking-[0.3em] text-zyro-yellow">
          Réservation
        </p>
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Réserve ton ZYRO
        </h1>
        <p className="mt-4 text-white/60">
          Pas de compte à créer. Renseigne tes infos, on s'occupe du reste.
        </p>
      </div>

      <ReservationForm formuleInitiale={params.formule} />
    </div>
  );
}
