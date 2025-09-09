import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../utils/api";

interface ReservationItem {
  id: string;
  tripId: string;
  route: string;
  row: number | null;
  col: number | null;
  passengerName: string;
  phone?: string;
  boardingPoint?: string;
  paid: boolean;
  amount: number;
}

const BookingReservationsPage: React.FC = () => {
  const [reservations, setReservations] = useState<ReservationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null); // 👈 للتحكم بالمودال
  const navigate = useNavigate();

  // تحميل الحجوزات
  const loadReservations = async () => {
    try {
      const res = await apiRequest<ReservationItem[]>(
        "/booking/reservations",
        "GET"
      );
      setReservations(res);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
  }, []);

  // تنفيذ الحذف
  const confirmDelete = async () => {
    if (!confirmId) return;
    try {
      await apiRequest(`/booking/reservations/${confirmId}`, "DELETE");
      await loadReservations();
      setConfirmId(null); // إغلاق المودال
    } catch (err: any) {
      alert("فشل حذف الحجز: " + err.message);
    }
  };

  if (loading) return <p>جارٍ تحميل الحجوزات...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">إدارة الحجوزات</h1>

      {reservations.length === 0 ? (
        <p>لا توجد حجوزات</p>
      ) : (
        <table className="min-w-full border border-gray-300 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">#</th>
              <th className="px-2 py-1 border">الرحلة</th>
              <th className="px-2 py-1 border">المقعد</th>
              <th className="px-2 py-1 border">الراكب</th>
              <th className="px-2 py-1 border">الهاتف</th>
              <th className="px-2 py-1 border">نقطة الصعود</th>
              <th className="px-2 py-1 border">مدفوع</th>
              <th className="px-2 py-1 border">المبلغ</th>
              <th className="px-2 py-1 border">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r, idx) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-2 py-1 border">{idx + 1}</td>
                <td className="px-2 py-1 border">{r.route}</td>
                <td className="px-2 py-1 border">
                  {r.row !== null && r.col !== null ? `${r.row}-${r.col}` : "-"}
                </td>
                <td className="px-2 py-1 border">{r.passengerName}</td>
                <td className="px-2 py-1 border">{r.phone || "-"}</td>
                <td className="px-2 py-1 border">{r.boardingPoint || "-"}</td>
                <td className="px-2 py-1 border">{r.paid ? "✅" : "❌"}</td>
                <td className="px-2 py-1 border">{r.amount}</td>
                <td className="px-2 py-1 border space-x-2 space-x-reverse">
                  <button
                    onClick={() =>
                      navigate(`/booking/reservations/${r.id}/edit`)
                    }
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => setConfirmId(r.id)} // 👈 فتح المودال
                    className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    حذف
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* مودال التأكيد */}
      {confirmId && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm text-center">
            <h2 className="text-lg font-bold mb-4 text-gray-800">
              هل أنت متأكد من حذف هذا الحجز؟
            </h2>
            <div className="flex justify-center space-x-4 space-x-reverse">
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                نعم، حذف
              </button>
              <button
                onClick={() => setConfirmId(null)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingReservationsPage;
