import { apiRequest } from "../../utils/api";
import type { Reservation } from "../../type/types";

// لستة حجوزات رحلة
export async function fetchTripReservations(
  tripId: string
): Promise<Reservation[]> {
  return apiRequest<Reservation[]>(
    `/booking/trips/${tripId}/reservations`,
    "GET"
  );
}

// جلب حجز واحد
export async function fetchReservation(id: string): Promise<Reservation> {
  return apiRequest<Reservation>(`/booking/reservations/${id}`, "GET");
}

// إنشاء حجز
export async function createReservation(
  data: Partial<Reservation>
): Promise<Reservation> {
  return apiRequest<Reservation>("/booking/reservations", "POST", data);
}

// تعديل حجز
export async function updateReservation(
  id: string,
  data: Partial<Reservation>
): Promise<Reservation> {
  return apiRequest<Reservation>(`/booking/reservations/${id}`, "PATCH", data);
}

// حذف حجز
export async function deleteReservation(
  id: string
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/booking/reservations/${id}`,
    "DELETE"
  );
}
