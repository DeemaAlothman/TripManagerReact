import { apiRequest } from "../../utils/api";

// services/booking/seatService.ts
export interface SeatMapSeat {
  seatId: number;
  row: number;
  col: number;
  number?: number; // لو حابب تعرض رقم المقعد
  status?: "available" | "blocked" | "reserved" | "held"; // optional
  reserved: boolean; // 🟢 أضفناها
  reservationId?: string;
  passengerName?: string;
}


export interface SeatMap {
  seats: SeatMapSeat[];
  layout: {
    rows: number;
    leftSeats: number;
    rightSeats: number;
    lastRowSeats: number;
  };
}

// 🟢 خريطة المقاعد
export async function fetchSeatMap(tripId: string): Promise<SeatMap> {
  return apiRequest<SeatMap>(`/booking/trips/${tripId}/seat-map`, "GET");
}

// 🟢 المقاعد المتاحة
export async function fetchAvailableSeats(tripId: string): Promise<number[]> {
  const res = await apiRequest<{ availableSeatIds: number[] }>(
    `/booking/trips/${tripId}/seats/available`,
    "GET"
  );
  return res.availableSeatIds;
}
