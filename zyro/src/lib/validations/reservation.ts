import { z } from "zod";

export const reservationSchema = z.object({
  formule: z.enum(["jour", "weekend", "semaine", "mois"]),
  date_debut: z.string().min(1, "Sélectionne une date de départ"),
  heure_debut: z.string().min(1, "Sélectionne une heure"),
  nom: z.string().min(2, "Nom requis"),
  prenom: z.string().min(2, "Prénom requis"),
  email: z.string().email("Email invalide"),
  telephone: z
    .string()
    .min(10, "Numéro de téléphone invalide")
    .max(15, "Numéro de téléphone invalide"),
  date_naissance: z.string().refine((val) => {
    const age = (Date.now() - new Date(val).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    return age >= 18;
  }, "Tu dois avoir 18 ans minimum"),
  permis_numero: z.string().min(4, "Numéro de permis requis"),
  carte_identite_numero: z.string().min(4, "Numéro de carte d'identité requis"),
  accepte_conditions: z.literal(true, {
    errorMap: () => ({ message: "Tu dois accepter les conditions" }),
  }),
});

export type ReservationFormValues = z.infer<typeof reservationSchema>;
