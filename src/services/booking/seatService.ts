import { apiRequest } from "../../utils/api";

export interface SeatMapSeat {
  seatId: number;
  row: number;
  col: number;
  reserved: boolean;
  reservationId?: string;
  passengerName?: string;
}

// خريطة المقاعد
export async function fetchSeatMap(
  tripId: string
): Promise<{ seats: SeatMapSeat[] }> {
  return apiRequest<{ seats: SeatMapSeat[] }>(
    `/booking/trips/${tripId}/seat-map`,
    "GET"
  );
}

// المقاعد المتاحة
export async function fetchAvailableSeats(tripId: string): Promise<number[]> {
  const res = await apiRequest<{ availableSeatIds: number[] }>(
    `/booking/trips/${tripId}/seats/available`,
    "GET"
  );
  return res.availableSeatIds;
}
