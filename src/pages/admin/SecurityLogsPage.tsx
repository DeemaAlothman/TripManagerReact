// pages/admin/SecurityLogsPage.tsx
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useSecurityLogs } from "../../hooks/admin/useSecurityLogs";

const SecurityLogsPage: React.FC = () => {
  const { logs, total, loading, error, loadLogs } = useSecurityLogs();

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-emerald-600">سجلات الأمان</h2>

      {loading && <p>جارٍ التحميل...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {!loading && logs.length === 0 && <p>لا توجد سجلات أمنية.</p>}

      {logs.length > 0 && (
        <table className="min-w-full border border-slate-200 text-center bg-white rounded shadow">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-2 py-1 border">#</th>
              <th className="px-2 py-1 border">الاسم الكامل</th>
              <th className="px-2 py-1 border">رقم الهوية</th>
              <th className="px-2 py-1 border">الجنس</th>
              <th className="px-2 py-1 border">الهاتف</th>
              <th className="px-2 py-1 border">التاريخ</th>
              <th className="px-2 py-1 border">إجراء</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, idx) => (
              <tr key={log.id} className="hover:bg-slate-50">
                <td className="px-2 py-1 border">{idx + 1}</td>
                <td className="px-2 py-1 border">
                  {log.firstName} {log.lastName}
                </td>
                <td className="px-2 py-1 border">{log.nationalId}</td>
                <td className="px-2 py-1 border">
                  {log.gender === "M" ? "ذكر" : "أنثى"}
                </td>
                <td className="px-2 py-1 border">{log.phone || "-"}</td>
                <td className="px-2 py-1 border">
                  {new Date(log.recordedAt).toLocaleString("ar-SY")}
                </td>
                <td className="px-2 py-1 border">
                  <Link
                    to={`/admin/security-logs/${log.id}`}
                    className="text-blue-500 hover:underline"
                  >
                    عرض
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SecurityLogsPage;
