import { apiRequest } from "../../utils/api";
import type { Trip } from "../../type/types";
import type { Reservation } from "../../type/types";

// جلب كل الحجوزات لرحلة
export async function fetchTripReservations(tripId: string) {
  return apiRequest<Reservation[]>(`/ops/trips/${tripId}/reservations`, "GET");
}

// 🟢 إنشاء رحلة جديدة
export async function createTripService(data: {
  originLabel: string;
  destinationLabel: string;
  driverName: string;
  departureTime: string; // ISO string
  busTypeId: number;
}) {
  const result = await apiRequest<{ message: string; trip: Trip }>(
    "/ops/trips",
    "POST",
    data
  );
  return result.trip;
}

// 🟢 تحديث رحلة موجودة
export async function updateTripService(
  tripId: string,
  data: Partial<{
    originLabel: string | null;
    destinationLabel: string | null;
    driverName: string | null;
    departureTime?: string;
    departureDt?: string;
    busTypeId?: number;
    durationMinutes?: number | null;
    status?: string;
  }>
) {
  const result = await apiRequest<{ trip: Trip }>(
    `/ops/trips/${tripId}`,
    "PATCH",
    data
  );
  return result.trip;
}

// 🟢 حذف رحلة
export async function deleteTripService(tripId: string) {
  const result = await apiRequest<{ message: string }>(
    `/ops/trips/${tripId}`,
    "DELETE"
  );
  return result.message;
}
// 🟢 جلب رحلة واحدة
export async function getTripService(tripId: string) {
  const result = await apiRequest<Trip>(`/ops/trips/${tripId}`, "GET");
  return result;
}

// 🟢 جلب جميع الرحلات
export async function getAllTripsService() {
  const result = await apiRequest<Trip[]>(
    "/ops/alltrips",
    "GET"
  );
  return result;
}

export interface BusType {
  id: string;
  name: string;
  seats: any[];
}

// 🟢 جلب كل أنواع الحافلات
export async function getAllBusesService() {
  return await apiRequest<BusType[]>("/ops/bus", "GET");
}
