// services/admin/securityLogService.ts
import { apiRequest } from "../../utils/api";
import type { SecurityLog } from "../../type/types";

// 🟢 جلب قائمة سجلات الأمن مع فلترة + Pagination
export async function fetchSecurityLogs(params: {
  tripId?: string;
  reservationId?: string;
  nationalId?: string;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
}) {
  try {
    const query = new URLSearchParams();
    if (params.tripId) query.append("tripId", params.tripId);
    if (params.reservationId)
      query.append("reservationId", params.reservationId);
    if (params.nationalId) query.append("nationalId", params.nationalId);
    if (params.from) query.append("from", params.from);
    if (params.to) query.append("to", params.to);
    if (params.page) query.append("page", String(params.page));
    if (params.pageSize) query.append("pageSize", String(params.pageSize));

    return await apiRequest<{
      total: number;
      page: number;
      pageSize: number;
      items: SecurityLog[];
    }>(`/admin/security-logs?${query.toString()}`, "GET");
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب سجلات الأمان");
  }
}

// 🟢 جلب سجل أمني مفرد
export async function fetchSecurityLogById(id: string) {
  try {
    return await apiRequest<SecurityLog>(`/admin/security-logs/${id}`, "GET");
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب السجل الأمني");
  }
}
