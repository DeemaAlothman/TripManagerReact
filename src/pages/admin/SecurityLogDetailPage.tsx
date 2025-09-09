// pages/admin/SecurityLogDetailPage.tsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSecurityLog } from "../../hooks/admin/useSecurityLogs";

const SecurityLogDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { log, loading, error } = useSecurityLog(id || "");

  if (loading) return <p>جارٍ التحميل...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!log) return <p>السجل غير موجود</p>;

  return (
    <div>
      {/* زر العودة بنفس تنسيق زر العودة من صفحة الرحلات */}
      <Link
        to="/admin/security-logs"
        className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md shadow-sm transition"
      >
        ← العودة إلى سجلات الأمان
      </Link>

      <h2 className="text-xl font-bold mb-4 mt-4 text-emerald-600">
        تفاصيل السجل الأمني #{log.id}
      </h2>

      <table className="min-w-full border border-slate-200 bg-white rounded shadow">
        <tbody>
          <tr>
            <td className="px-4 py-2 border">الاسم</td>
            <td className="px-4 py-2 border">
              {log.firstName} {log.lastName}
            </td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">رقم الهوية</td>
            <td className="px-4 py-2 border">{log.nationalId}</td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">الجنس</td>
            <td className="px-4 py-2 border">
              {log.gender === "M" ? "ذكر" : "أنثى"}
            </td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">الهاتف</td>
            <td className="px-4 py-2 border">{log.phone || "-"}</td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">طريقة المسح</td>
            <td className="px-4 py-2 border">
              {log.scanMethod === "manual"
                ? "يدوي"
                : log.scanMethod === "qr"
                ? "QR"
                : log.scanMethod === "nfc"
                ? "NFC"
                : "أخرى"}
            </td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">التاريخ</td>
            <td className="px-4 py-2 border">
              {new Date(log.recordedAt).toLocaleString("ar-SY")}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default SecurityLogDetailPage;
