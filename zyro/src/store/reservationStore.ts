import { create } from "zustand";
import type { FormuleId } from "@/types";

interface ReservationState {
  formule: FormuleId | null;
  date_debut: string;
  heure_debut: string;
  setFormule: (formule: FormuleId) => void;
  setDate: (date: string) => void;
  setHeure: (heure: string) => void;
  reset: () => void;
}

export const useReservationStore = create<ReservationState>((set) => ({
  formule: null,
  date_debut: "",
  heure_debut: "",
  setFormule: (formule) => set({ formule }),
  setDate: (date_debut) => set({ date_debut }),
  setHeure: (heure_debut) => set({ heure_debut }),
  reset: () => set({ formule: null, date_debut: "", heure_debut: "" }),
}));
