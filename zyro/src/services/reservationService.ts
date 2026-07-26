import { createClient } from "@/lib/supabase/client";
import type { ReservationFormValues } from "@/lib/validations/reservation";
import { FORMULES } from "@/types";

export async function creerReservation(values: ReservationFormValues) {
  const supabase = createClient();
  const formule = FORMULES.find((f) => f.id === values.formule);
  if (!formule) throw new Error("Formule invalide");

  const { data: client, error: clientError } = await supabase
    .from("clients")
    .insert({
      nom: values.nom,
      prenom: values.prenom,
      email: values.email,
      telephone: values.telephone,
      permis_numero: values.permis_numero,
      carte_identite_numero: values.carte_identite_numero,
      date_naissance: values.date_naissance,
    })
    .select()
    .single();

  if (clientError) throw clientError;

  const { data: reservation, error: reservationError } = await supabase
    .from("reservations")
    .insert({
      client_id: client.id,
      formule: values.formule,
      date_debut: values.date_debut,
      heure_debut: values.heure_debut,
      montant: formule.prix,
      statut: "en_attente",
      empreinte_bancaire: false,
    })
    .select()
    .single();

  if (reservationError) throw reservationError;

  return reservation;
}

export async function getDisponibilites(date: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("dates_bloquees")
    .select("*")
    .eq("date", date);

  if (error) throw error;
  return data.length === 0;
}
