import { apiRequest } from "../../utils/api";
import type { SecurityLogInput } from "../../type/types";

// 🟢 جلب جميع السجلات
export async function getSecurityLogsService(params?: {
  tripId?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}) {
  const query = new URLSearchParams(params as any).toString();
  return await apiRequest<{
    total: number;
    page: number;
    pageSize: number;
    items: SecurityLogInput[];
  }>(`/security/security-logs${query ? `?${query}` : ""}`, "GET");
}
export async function createSecurityLogService(data: SecurityLogInput) {
  return await apiRequest<SecurityLogInput>("/security/logs", "POST", data);
}

// 🟢 جلب سجل واحد
export async function getSecurityLogService(id: string) {
  return await apiRequest<SecurityLogInput>(
    `/security/security-logs/${id}`,
    "GET"
  );
}

// 🟢 إنشاء سجل جديد
// export async function createSecurityLogService(data: {
//   tripId: string;
//   reservationId?: string;
//   nationalId: string;
//   firstName: string;
//   lastName: string;
//   gender: "M" | "F";
//   fatherName?: string;
//   motherName?: string;
//   birthDate?: string;
//   issuePlace?: string;
//   phone?: string;
//   notes?: string;
// }) {
//   return await apiRequest<SecurityLog>("/security/logs", "POST", data);
// }

// 🟢 تحديث سجل
export async function updateSecurityLogService(
  id: string,
  data: Partial<SecurityLogInput>
) {
  return await apiRequest<SecurityLogInput>(
    `/security/logs/${id}`,
    "PATCH",
    data
  );
}

// 🟢 حذف سجل
export async function deleteSecurityLogService(id: string) {
  const result = await apiRequest<{ message: string }>(
    `/security/logs/${id}`,
    "DELETE"
  );
  return result.message;
}

export interface TripOption {
  id: string;
  originLabel: string;
  destinationLabel: string;
  departureDt: string;
}

// 🟢 جلب جميع الرحلات
export async function getAllTripsService() {
  return await apiRequest<TripOption[]>("/security/trips", "GET");
}
