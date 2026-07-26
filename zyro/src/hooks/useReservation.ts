import { useMutation } from "@tanstack/react-query";
import { creerReservation } from "@/services/reservationService";
import type { ReservationFormValues } from "@/lib/validations/reservation";

export function useCreerReservation() {
  return useMutation({
    mutationFn: (values: ReservationFormValues) => creerReservation(values),
  });
}
