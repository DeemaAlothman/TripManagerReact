import React, { useState } from "react";
import {
  useSecurityLogs,
  useDeleteSecurityLog,
} from "../../hooks/security/useSecurityLogs";

const SecurityLogsPage: React.FC = () => {
  const { data, loading, error, fetchLogs } = useSecurityLogs();
  const { deleteLog } = useDeleteSecurityLog();
  const [selectedLog, setSelectedLog] = useState<any | null>(null);

  const handleDelete = async (id: string) => {
    if (!window.confirm("هل أنت متأكد من حذف السجل؟")) return;
    await deleteLog(id);
    await fetchLogs();
  };

  if (loading) return <p>جاري تحميل السجلات...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">قائمة السجلات الأمنية</h1>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">المعرف</th>
            <th className="border px-2 py-1">الراكب</th>
            <th className="border px-2 py-1">الرحلة</th>
            <th className="border px-2 py-1">المسجل</th>
            <th className="border px-2 py-1">الإجراءات</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((log) => (
            <tr key={log.id}>
              <td className="border px-2 py-1">{log.id}</td>
              <td className="border px-2 py-1">
                {log.firstName} {log.lastName}
              </td>
              <td className="border px-2 py-1">
                {log.trip?.originLabel} → {log.trip?.destinationLabel}
              </td>
              <td className="border px-2 py-1">{log.recorder?.name}</td>
              <td className="border px-2 py-1">
                <button
                  onClick={() => handleDelete(log.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  حذف
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SecurityLogsPage;
