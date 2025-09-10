import { useState, useEffect, useCallback } from "react";
import type { SecurityLog } from "../../type/types";
import {
  getSecurityLogsService,
  getSecurityLogService,
  createSecurityLogService,
  updateSecurityLogService,
  deleteSecurityLogService,
} from "../../services/security/securityService";

interface LogsParams {
  tripId?: string;
  date?: string;
  page?: number;
  pageSize?: number;
}

// 🟢 جلب قائمة السجلات
export const useSecurityLogs = (params?: LogsParams) => {
  const [logs, setLogs] = useState<SecurityLog[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getSecurityLogsService(params);
      setLogs(result.items || []);
      setTotal(result.total || 0);
      setPage(result.page || 1);
    } catch (err: any) {
      setError(err.message || "فشل في جلب السجلات");
    } finally {
      setLoading(false);
    }
  }, [params?.tripId, params?.date, params?.page, params?.pageSize]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return { logs, total, page, loading, error, fetchLogs };
};

// 🟢 جلب سجل واحد
export const useSecurityLog = (id?: string) => {
  const [log, setLog] = useState<SecurityLog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLog = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const result = await getSecurityLogService(id);
      setLog(result);
    } catch (err: any) {
      setError(err.message || "فشل في جلب السجل");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) fetchLog();
  }, [id, fetchLog]);

  return { log, loading, error, fetchLog };
};

// 🟢 إنشاء سجل
export const useCreateSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createLog = async (
    data: Parameters<typeof createSecurityLogService>[0]
  ) => {
    setLoading(true);
    setError(null);
    try {
      return await createSecurityLogService(data);
    } catch (err: any) {
      setError(err.message || "فشل في إنشاء السجل");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { createLog, loading, error };
};

// 🟢 تحديث سجل
export const useUpdateSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateLog = async (id: string, data: Partial<SecurityLog>) => {
    setLoading(true);
    setError(null);
    try {
      return await updateSecurityLogService(id, data);
    } catch (err: any) {
      setError(err.message || "فشل في تحديث السجل");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { updateLog, loading, error };
};

// 🟢 حذف سجل
export const useDeleteSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteLog = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      return await deleteSecurityLogService(id);
    } catch (err: any) {
      setError(err.message || "فشل في حذف السجل");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { deleteLog, loading, error };
};
