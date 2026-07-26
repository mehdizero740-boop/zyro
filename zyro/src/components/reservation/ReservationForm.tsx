"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { reservationSchema, type ReservationFormValues } from "@/lib/validations/reservation";
import { FORMULES } from "@/types";
import { formatEuros, cn } from "@/lib/utils";
import { useCreerReservation } from "@/hooks/useReservation";
import { CheckCircle2, Loader2 } from "lucide-react";

interface ReservationFormProps {
  formuleInitiale?: string;
}

export function ReservationForm({ formuleInitiale }: ReservationFormProps) {
  const [etape, setEtape] = useState(1);
  const { mutate, isPending, isSuccess, isError } = useCreerReservation();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      formule: (formuleInitiale as ReservationFormValues["formule"]) || "jour",
    },
  });

  const formuleChoisie = watch("formule");
  const formule = FORMULES.find((f) => f.id === formuleChoisie);

  async function passerEtape2() {
    const valide = await trigger(["formule", "date_debut", "heure_debut"]);
    if (valide) setEtape(2);
  }

  function onSubmit(values: ReservationFormValues) {
    mutate(values);
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-lg rounded-2xl border border-zyro-yellow/40 bg-zyro-gray p-10 text-center"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-zyro-yellow" />
        <h2 className="mt-6 font-display text-2xl font-bold text-white">
          Réservation envoyée !
        </h2>
        <p className="mt-3 text-white/60">
          Nous te contactons rapidement pour confirmer ton créneau et finaliser
          le paiement en agence.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-2xl">
      <div className="mb-10 flex items-center gap-3">
        {[1, 2].map((n) => (
          <div key={n} className="flex flex-1 items-center gap-3">
            <div
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-full font-display text-sm font-bold",
                etape >= n ? "bg-zyro-yellow text-zyro-black" : "bg-zyro-line text-white/50"
              )}
            >
              {n}
            </div>
            {n === 1 && <div className="h-px flex-1 bg-zyro-line" />}
          </div>
        ))}
      </div>

      {etape === 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
          <div>
            <label className="mb-3 block font-display text-sm uppercase tracking-wider text-white">
              Choisis ta formule
            </label>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {FORMULES.map((f) => (
                <button
                  type="button"
                  key={f.id}
                  onClick={() => setValue("formule", f.id)}
                  className={cn(
                    "rounded-xl border p-4 text-left transition-colors",
                    formuleChoisie === f.id
                      ? "border-zyro-yellow bg-zyro-yellow/10"
                      : "border-zyro-line bg-zyro-gray hover:border-white/30"
                  )}
                >
                  <p className="text-xs uppercase tracking-wider text-white/50">{f.label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-white">
                    {formatEuros(f.prix)}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-display text-sm uppercase tracking-wider text-white">
                Date de départ
              </label>
              <input
                type="date"
                {...register("date_debut")}
                className="w-full rounded-lg border border-zyro-line bg-zyro-gray px-4 py-3 text-white outline-none focus:border-zyro-yellow"
              />
              {errors.date_debut && (
                <p className="mt-1 text-xs text-red-400">{errors.date_debut.message}</p>
              )}
            </div>
            <div>
              <label className="mb-2 block font-display text-sm uppercase tracking-wider text-white">
                Heure de départ
              </label>
              <input
                type="time"
                {...register("heure_debut")}
                className="w-full rounded-lg border border-zyro-line bg-zyro-gray px-4 py-3 text-white outline-none focus:border-zyro-yellow"
              />
              {errors.heure_debut && (
                <p className="mt-1 text-xs text-red-400">{errors.heure_debut.message}</p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={passerEtape2}
            className="w-full rounded-full bg-zyro-yellow py-4 font-display text-sm font-semibold uppercase tracking-wider text-zyro-black transition-transform hover:scale-[1.01]"
          >
            Continuer {formule && `— ${formatEuros(formule.prix)}`}
          </button>
        </motion.div>
      )}

      {etape === 2 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <Champ label="Prénom" error={errors.prenom?.message}>
              <input {...register("prenom")} className={inputClass} />
            </Champ>
            <Champ label="Nom" error={errors.nom?.message}>
              <input {...register("nom")} className={inputClass} />
            </Champ>
            <Champ label="Email" error={errors.email?.message}>
              <input type="email" {...register("email")} className={inputClass} />
            </Champ>
            <Champ label="Téléphone" error={errors.telephone?.message}>
              <input {...register("telephone")} className={inputClass} />
            </Champ>
            <Champ label="Date de naissance" error={errors.date_naissance?.message}>
              <input type="date" {...register("date_naissance")} className={inputClass} />
            </Champ>
            <Champ label="Numéro de permis" error={errors.permis_numero?.message}>
              <input {...register("permis_numero")} className={inputClass} />
            </Champ>
            <Champ label="Numéro de carte d'identité" error={errors.carte_identite_numero?.message}>
              <input {...register("carte_identite_numero")} className={inputClass} />
            </Champ>
          </div>

          <label className="flex items-start gap-3 text-sm text-white/60">
            <input
              type="checkbox"
              {...register("accepte_conditions")}
              className="mt-1 h-4 w-4 accent-zyro-yellow"
            />
            J&apos;ai 18 ans minimum, je détiens un permis B ou BSR valide et j&apos;accepte
            les conditions générales de location.
          </label>
          {errors.accepte_conditions && (
            <p className="text-xs text-red-400">{errors.accepte_conditions.message}</p>
          )}

          {isError && (
            <p className="text-sm text-red-400">
              Une erreur est survenue. Réessaie ou contacte-nous par téléphone.
            </p>
          )}

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setEtape(1)}
              className="rounded-full border border-white/20 px-6 py-4 text-sm uppercase tracking-wider text-white hover:border-white/50"
            >
              Retour
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-zyro-yellow py-4 font-display text-sm font-semibold uppercase tracking-wider text-zyro-black transition-transform hover:scale-[1.01] disabled:opacity-60"
            >
              {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Valider la réservation
            </button>
          </div>
        </motion.div>
      )}
    </form>
  );
}

const inputClass =
  "w-full rounded-lg border border-zyro-line bg-zyro-gray px-4 py-3 text-white outline-none focus:border-zyro-yellow";

function Champ({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block font-display text-sm uppercase tracking-wider text-white">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
