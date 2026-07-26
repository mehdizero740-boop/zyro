import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { reservationSchema } from "@/lib/validations/reservation";
import { FORMULES } from "@/types";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("reservations")
    .select("*, clients(*)")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = reservationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const values = parsed.data;
  const formule = FORMULES.find((f) => f.id === values.formule);
  if (!formule) {
    return NextResponse.json({ error: "Formule invalide" }, { status: 400 });
  }

  const supabase = await createClient();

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

  if (clientError) {
    return NextResponse.json({ error: clientError.message }, { status: 500 });
  }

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

  if (reservationError) {
    return NextResponse.json({ error: reservationError.message }, { status: 500 });
  }

  return NextResponse.json(reservation, { status: 201 });
}
