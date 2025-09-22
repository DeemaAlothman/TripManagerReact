import { apiRequest } from "../../utils/api";
import type { BusType, Seat } from "../../type/types";

// 🟢 إنشاء نوع باص
export async function createBusType(data: { name: string; seatCount: number }) {
  const result = await apiRequest<BusType>("admin/bus-types", "POST", data);
  return result;
}

// 🟢 جلب قائمة الباصات
export async function listBusTypes() {
  const result = await apiRequest<BusType[]>("admin/bus-types", "GET");
  return result;
}

// 🟢 توليد المقاعد
export async function generateSeatMapGrid(
  busTypeId: number,
  rows: number,
  leftSeats: number,
  rightSeats: number,
  lastRowSeats: number
) {
  const result = await apiRequest<{ message: string }>(
    `admin/bus-types/${busTypeId}/seat-map/grid`,
    "POST",
    {
      rows: Number(rows),
      leftSeats: Number(leftSeats),
      rightSeats: Number(rightSeats),
      lastRowSeats: Number(lastRowSeats),
    }
  );
  return result;
}

// 🟢 جلب المقاعد حسب نوع الباص
export async function listSeatsByBusType(busTypeId: number) {
  const result = await apiRequest<Seat[]>(
    `admin/bus-types/${busTypeId}/seats`,
    "GET"
  );
  return result;
}

// 🟢 تبديل حالة المقعد
export async function toggleSeatStatus(
  seatId: number,
  status: "available" | "blocked" | "reserved" | "held"
) {
  const result = await apiRequest<{ seat: Seat }>(
    `admin/seats/${seatId}/status`,
    "PATCH",
    { status }
  );
  return result.seat; // ✅ رجع الـ seat نفسه
}
