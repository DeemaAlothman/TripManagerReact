import { apiRequest } from "../../utils/api";
import type { Trip } from "../../type/types";

export async function fetchBookingTrips(): Promise<Trip[]> {
  return apiRequest<Trip[]>("/booking/trips", "GET");
}

export async function fetchBookingTripById(tripId: string): Promise<Trip> {
  return apiRequest<Trip>(`/booking/trips/${tripId}`, "GET");
}

export async function createBookingTrip(data: Partial<Trip>): Promise<Trip> {
  return apiRequest<Trip>("/booking/trips", "POST", data);
}

export async function updateBookingTrip(
  tripId: string,
  data: Partial<Trip>
): Promise<Trip> {
  return apiRequest<Trip>(`/booking/trips/${tripId}`, "PATCH", data);
}
