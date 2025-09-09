// services/security/securityService.ts
import { apiRequest } from "../../utils/api";
import type { SecurityLog } from "../../type/types";

// 🟢 جلب جميع السجلات
export async function getSecurityLogsService(params?: {
  tripId?: string;
  date?: string;
}) {
  const query = new URLSearchParams(params as any).toString();
  const result = await apiRequest<SecurityLog[]>(
    `/security/security-logs${query ? `?${query}` : ""}`,
    "GET"
  );
  return result;
}

// 🟢 جلب سجل واحد
export async function getSecurityLogService(id: string) {
  const result = await apiRequest<SecurityLog>(
    `/security/security-logs/${id}`,
    "GET"
  );
  return result;
}

// 🟢 إنشاء سجل جديد
export async function createSecurityLogService(data: {
  tripId: string;
  reservationId?: string;
  nationalId: string;
  firstName: string;
  lastName: string;
  gender: "M" | "F";
  fatherName?: string;
  motherName?: string;
  birthDate?: string;
  issuePlace?: string;
  phone?: string;
  notes?: string;
}) {
  const result = await apiRequest<SecurityLog>("/security/logs", "POST", data);
  return result;
}

// 🟢 تحديث سجل
export async function updateSecurityLogService(
  id: string,
  data: Partial<SecurityLog>
) {
  const result = await apiRequest<SecurityLog>(
    `/security/logs/${id}`,
    "PATCH",
    data
  );
  return result;
}

// 🟢 حذف سجل
export async function deleteSecurityLogService(id: string) {
  const result = await apiRequest<{ message: string }>(
    `/security/logs/${id}`,
    "DELETE"
  );
  return result.message;
}
