// hooks/security/useSecurityLogs.ts
import { useState, useCallback, useEffect } from "react";
import {
  getSecurityLogsService,
  getSecurityLogService,
  createSecurityLogService,
  updateSecurityLogService,
  deleteSecurityLogService,
} from "../../services/security/securityService";
import type { SecurityLogInput } from "../../type/types";

// 🟢 جلب كل السجلات مع فلترة
export function useSecurityLogs(params?: {
  tripId?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}) {
  const [logs, setLogs] = useState<SecurityLogInput[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getSecurityLogsService(params);
      setLogs(res.items);
    } catch (err: any) {
      setError(err.message || "خطأ في جلب السجلات");
    } finally {
      setLoading(false);
    }
  }, [params]);

  useEffect(() => {
    loadLogs();
    // ⛔ منع الـ loop: نستدعي مرة أولى فقط
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { logs, loading, error, reload: loadLogs };
}

// 🟢 جلب سجل واحد
export function useSecurityLog(id?: string) {
  const [log, setLog] = useState<SecurityLogInput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLog = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const res = await getSecurityLogService(id);
      setLog(res);
    } catch (err: any) {
      setError(err.message || "خطأ في جلب السجل");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadLog();
    // ⛔ منع loop إضافي
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return { log, loading, error, reload: loadLog };
}

// 🟢 إنشاء سجل جديد
export function useCreateSecurityLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createLog = async (data: SecurityLogInput) => {
    setLoading(true);
    setError(null);
    try {
      return await createSecurityLogService(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "خطأ أثناء الإنشاء");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createLog, loading, error };
}

// 🟢 تحديث سجل
export function useUpdateSecurityLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateLog = async (id: string, data: Partial<SecurityLogInput>) => {
    setLoading(true);
    setError(null);
    try {
      return await updateSecurityLogService(id, data);
    } catch (err: any) {
      setError(err.response?.data?.message || "خطأ أثناء التحديث");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateLog, loading, error };
}

// 🟢 حذف سجل
export function useDeleteSecurityLog() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteLog = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      return await deleteSecurityLogService(id);
    } catch (err: any) {
      setError(err.response?.data?.message || "خطأ أثناء الحذف");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteLog, loading, error };
}
