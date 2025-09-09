import { useState, useCallback, useEffect } from "react";
import type { SecurityLog } from "../../type/types";
import {
  getSecurityLogsService,
  getSecurityLogService,
  createSecurityLogService,
  updateSecurityLogService,
  deleteSecurityLogService,
} from "../../services/security/securityService";

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}

// 🟢 جلب كل السجلات
export const useSecurityLogs = (params?: {
  tripId?: string;
  date?: string;
}) => {
  const [response, setResponse] = useState<ApiResponse<SecurityLog[]>>({
    loading: false,
    error: null,
  });

  const fetchLogs = useCallback(async () => {
    setResponse({ loading: true, error: null });
    try {
      const logs = await getSecurityLogsService(params);
      setResponse({ data: logs, loading: false, error: null });
      return logs;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
    }
  }, [params]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  return { ...response, fetchLogs };
};

// 🟢 جلب سجل واحد
export const useSecurityLog = (id?: string) => {
  const [response, setResponse] = useState<ApiResponse<SecurityLog>>({
    loading: false,
    error: null,
  });

  const fetchLog = useCallback(async () => {
    if (!id) return;
    setResponse({ loading: true, error: null });
    try {
      const log = await getSecurityLogService(id);
      setResponse({ data: log, loading: false, error: null });
      return log;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
    }
  }, [id]);

  useEffect(() => {
    fetchLog();
  }, [fetchLog]);

  return { ...response, fetchLog };
};

// 🟢 إنشاء سجل
export const useCreateSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const createLog = async (
    data: Parameters<typeof createSecurityLogService>[0]
  ) => {
    setLoading(true);
    try {
      return await createSecurityLogService(data);
    } finally {
      setLoading(false);
    }
  };
  return { createLog, loading };
};

// 🟢 تحديث سجل
export const useUpdateSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const updateLog = async (id: string, data: any) => {
    setLoading(true);
    try {
      return await updateSecurityLogService(id, data);
    } finally {
      setLoading(false);
    }
  };
  return { updateLog, loading };
};

// 🟢 حذف سجل
export const useDeleteSecurityLog = () => {
  const [loading, setLoading] = useState(false);
  const deleteLog = async (id: string) => {
    setLoading(true);
    try {
      return await deleteSecurityLogService(id);
    } finally {
      setLoading(false);
    }
  };
  return { deleteLog, loading };
};
