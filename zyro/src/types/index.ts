export type FormuleId = "jour" | "weekend" | "semaine" | "mois";

export interface Formule {
  id: FormuleId;
  label: string;
  prix: number;
  description: string;
}

export const FORMULES: Formule[] = [
  { id: "jour", label: "Journée", prix: 49, description: "24h de liberté sur les pavés brestois." },
  { id: "weekend", label: "Week-end", prix: 149, description: "Du vendredi soir au lundi matin." },
  { id: "semaine", label: "Semaine", prix: 279, description: "7 jours pour explorer sans compter." },
  { id: "mois", label: "Mois", prix: 699, description: "Le scooter devient le tien, un mois entier." },
];

export type StatutReservation =
  | "en_attente"
  | "confirmee"
  | "en_cours"
  | "terminee"
  | "annulee";

export interface Client {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  telephone: string;
  permis_numero: string;
  carte_identite_numero: string;
  date_naissance: string;
  created_at: string;
}

export interface Scooter {
  id: string;
  nom: string;
  immatriculation: string;
  statut: "disponible" | "loue" | "maintenance" | "hors_service";
  autonomie_km: number;
  batterie_pourcent: number;
  kilometrage: number;
  created_at: string;
}

export interface Reservation {
  id: string;
  client_id: string;
  scooter_id: string | null;
  formule: FormuleId;
  date_debut: string;
  heure_debut: string;
  date_fin: string;
  montant: number;
  statut: StatutReservation;
  empreinte_bancaire: boolean;
  created_at: string;
}

export interface DateBloquee {
  id: string;
  date: string;
  motif: string;
}
