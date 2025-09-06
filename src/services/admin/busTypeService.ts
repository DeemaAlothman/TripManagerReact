// services/admin/busTypeService.ts
import { apiRequest } from "../../utils/api";
import type { BusType, Seat } from "../../type/types";

// 🟢 إنشاء نوع باص جديد
export async function createBusType(data: { name: string; seatCount: number }) {
  const result = await apiRequest<{ message: string; busType: BusType }>(
    "admin/bus-types",
    "POST",
    data
  );
  return result.busType; // ✅ نوحّد الإرجاع ليكون الـ busType فقط
}

// 🟢 جلب قائمة أنواع الباصات
export async function listBusTypes() {
  const result = await apiRequest<BusType[]>("admin/bus-types", "GET");
  return result;
}

// 🟢 توليد خريطة المقاعد
export async function generateSeatMapGrid(
  busTypeId: number,
  rows: number,
  cols: number
) {
  const result = await apiRequest<{ message: string }>(
    `admin/bus-types/${busTypeId}/seat-map/grid`,
    "POST",
    { rows: Number(rows), cols: Number(cols) } // ✅ نتأكد أرقام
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
