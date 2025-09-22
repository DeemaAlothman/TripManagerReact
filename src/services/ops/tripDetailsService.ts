import { apiRequest } from "../../utils/api";
import type { Reservation } from "../../type/types";
import axios from "axios";

// ===== جلب ركاب الرحلة =====
export async function getTripPassengersService(tripId: string) {
  return await apiRequest<Reservation[]>(
    `/ops/trips/${tripId}/passengers`,
    "GET"
  );
}

// ===== جلب ملخص الدفعات =====
export interface TripPaymentsSummary {
  tripId: string;
  totalPaid: number;
  paidCount: number;
  unpaidCount: number;
}

export async function getTripPaymentsSummaryService(tripId: string) {
  return await apiRequest<TripPaymentsSummary>(
    `/ops/trips/${tripId}/payments-summary`,
    "GET"
  );
}

// ===== إضافة راكب =====
export interface AddPassengerData {
  passengerName: string;
  seatId?: number | null;
}

export async function addPassengerService(
  tripId: string,
  data: AddPassengerData
) {
  return await apiRequest<Reservation>(
    `/ops/trips/${tripId}/passengers`,
    "POST",
    data
  );
}

// ===== توليد تقرير PDF =====
export async function generateTripReportService(
  tripId: string | number
): Promise<Blob> {
  const result = await axios.get(
    `${
      import.meta.env.VITE_API_URL || "http://localhost:3000/api"
    }/ops/trips/${tripId}/report.pdf`,
    {
      responseType: "blob", // مهم لاستقبال PDF
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken") || ""}`,
      },
    }
  );
  return result.data;
}

// تحميل تذكرة راكب كـ PDF
export async function generateReservationTicketService(
  tripId: string | number,
  reservationId: string | number
): Promise<Blob> {
  const result = await axios.get(
    `/ops/trips/${tripId}/reservations/${reservationId}/ticket.pdf`,
    {
      responseType: "blob",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("accessToken") || ""}`,
      },
    }
  );
  return result.data;
}
export interface SeatMapItem {
  seatId: number;
  row: number;
  col: number;
  number?: number; // 🟢 رقم المقعد (اختياري)
  status: "available" | "blocked" | "reserved" | "held"; // 🟢 حالة المقعد
  reservationId?: string;
  passengerName?: string;
}

export interface SeatMap {
  tripId: string;
  busTypeId: number;
  layout: {
    rows: number;
    leftSeats: number;
    rightSeats: number;
    lastRowSeats: number;
  };
  seats: SeatMapItem[];
}


// GET خريطة المقاعد
export async function getSeatMapService(tripId: string): Promise<SeatMap> {
  return await apiRequest(`/ops/trips/${tripId}/steat`, "GET");
}