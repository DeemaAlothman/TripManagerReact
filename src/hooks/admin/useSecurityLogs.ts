// hooks/admin/useSecurityLogs.ts
import { useState, useCallback, useEffect } from "react";
import type { SecurityLog } from "../../type/types";
import {
  fetchSecurityLogs,
  fetchSecurityLogById,
} from "../../services/admin/securityLogService";

export const useSecurityLogs = () => {
  const [logs, setLogs] = useState<SecurityLog[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLogs = useCallback(
    async (params: { page?: number; pageSize?: number } = {}) => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchSecurityLogs({ page, pageSize: 20, ...params });
        setLogs(data.items);
        setTotal(data.total);
        setPage(data.page);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [page]
  );

  return { logs, total, page, loading, error, loadLogs };
};

export const useSecurityLog = (id: string) => {
  const [log, setLog] = useState<SecurityLog | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadLog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchSecurityLogById(id);
      setLog(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    if (id) loadLog();
  }, [id, loadLog]);

  return { log, loading, error, loadLog };
};
