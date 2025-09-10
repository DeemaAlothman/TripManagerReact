import React from "react";
import {
  useSecurityLogs,
  useDeleteSecurityLog,
} from "../../hooks/security/useSecurityLogs";
import { useNavigate } from "react-router-dom";

const SecurityLogsTestPage: React.FC = () => {
  const { logs, loading, error, fetchLogs } = useSecurityLogs({
    page: 1,
    pageSize: 20,
  });
  const { deleteLog } = useDeleteSecurityLog();
  const navigate = useNavigate();

  const handleDelete = async (id: string) => {
    if (!window.confirm("هل أنت متأكد من حذف السجل؟")) return;
    await deleteLog(id);
    await fetchLogs();
  };

  const handleEdit = (id: string) => {
    navigate(`/security/logs/${id}/edit`); // ✅ رح يوديك لصفحة التعديل
  };

  if (loading) return <p>جاري تحميل السجلات...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">قائمة السجلات الأمنية</h1>

      {logs.length === 0 ? (
        <p className="text-gray-500">لا توجد سجلات أمنية.</p>
      ) : (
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
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="border px-2 py-1">{log.id}</td>
                <td className="border px-2 py-1">
                  {log.firstName} {log.lastName}
                </td>
                <td className="border px-2 py-1">
                  {log.trip?.originLabel} → {log.trip?.destinationLabel}
                </td>
                <td className="border px-2 py-1">{log.recorder?.name}</td>
                <td className="border px-2 py-1 flex space-x-2 space-x-reverse">
                  <button
                    onClick={() => navigate(`/security/logs/${log.id}/edit`)}
                    className="bg-blue-500 text-white px-2 py-1 rounded ml-2"
                  >
                    تعديل
                  </button>

                  <button
                    onClick={() => handleDelete(String(log.id))}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default SecurityLogsTestPage;
