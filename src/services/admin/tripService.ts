import type { Trip } from "../../type/types";
import { apiRequest } from "../../utils/api";

export async function fetchTrips(): Promise<Trip[]> {
  try {
    return await apiRequest<Trip[]>("/admin/trips", "GET");
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب الرحلات");
  }
}

export async function fetchTripById(id: string): Promise<Trip> {
  try {
    return await apiRequest<Trip>(`/admin/trips/${id}`, "GET");
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب تفاصيل الرحلة");
  }
}
