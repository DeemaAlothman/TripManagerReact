import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookingTrip } from "../../hooks/booking/useBookingTrips";
import { useSeatMap } from "../../hooks/booking/useSeatMap";
import { useReservations } from "../../hooks/booking/useReservations";
import { FaMapMarkerAlt, FaClock, FaUser, FaCheck } from "react-icons/fa";
import type { Reservation } from "../../type/types";

const TripDetailPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const [showSeats, setShowSeats] = useState(false);

  // ✅ بيانات الرحلة
  const { trip, loading, error } = useBookingTrip(tripId!);

  // ✅ خريطة المقاعد
  const { seats, loading: seatsLoading } = useSeatMap(tripId!);

  // ✅ الحجوزات
  const {
    reservations,
    loading: loadingReservations,
    error: reservationsError,
  } = useReservations(tripId!);

  if (loading) return <p>جارٍ تحميل تفاصيل الرحلة...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!trip) return <p>لم يتم العثور على الرحلة</p>;

  // 🎨 ألوان الحالات
  const getSeatClass = (status?: string) => {
    switch (status) {
      case "reserved":
        return "bg-red-500 text-white cursor-not-allowed";
      case "blocked":
        return "bg-gray-500 text-white cursor-not-allowed";
      case "available":
        return "bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer";
      default:
        return "bg-gray-300 text-white cursor-not-allowed";
    }
  };

  // 🟢 ترتيب المقاعد حسب الصفوف
  const seatsByRow = seats.reduce((acc: Record<number, typeof seats>, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});
  const rows = Object.keys(seatsByRow)
    .map(Number)
    .sort((a, b) => a - b);

  return (
    <div className="p-6">
      {/* أزرار علويّة */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">تفاصيل الرحلة #{trip.id}</h1>
        <div className="space-x-3 space-x-reverse">
          <button
            onClick={() => navigate(`/booking/trips/${trip.id}/edit`)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
          >
            تعديل الرحلة
          </button>
          <button
            onClick={() =>
              navigate(`/booking/trips/${trip.id}/reservations/create`)
            }
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700"
          >
            + إضافة حجز جديد
          </button>
          <button
            onClick={() => setShowSeats(true)}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg shadow hover:bg-gray-800"
          >
            🪑 عرض المقاعد
          </button>
        </div>
      </div>

      {/* 🟢 معلومات الرحلة */}
      <div className="w-full md:w-2/3 mb-6">
        <h2 className="text-lg font-bold mb-3">معلومات الرحلة</h2>
        <table className="min-w-full border border-gray-200 rounded-lg shadow-sm bg-white">
          <tbody>
            <tr className="border-b">
              <td className="px-4 py-3 font-semibold text-slate-700 flex items-center gap-2">
                <FaMapMarkerAlt className="text-emerald-600" /> من → إلى
              </td>
              <td className="px-4 py-3">
                {trip.originLabel} → {trip.destinationLabel}
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3 font-semibold text-slate-700 flex items-center gap-2">
                <FaClock className="text-emerald-600" /> موعد المغادرة
              </td>
              <td className="px-4 py-3">
                {new Date(trip.departureDt).toLocaleString("ar-SY")}
              </td>
            </tr>
            <tr className="border-b">
              <td className="px-4 py-3 font-semibold text-slate-700 flex items-center gap-2">
                <FaUser className="text-emerald-600" /> السائق
              </td>
              <td className="px-4 py-3">{trip.driverName || "-"}</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-slate-700 flex items-center gap-2">
                <FaCheck className="text-emerald-600" /> الحالة
              </td>
              <td className="px-4 py-3">{trip.status}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 🟢 جدول الحجوزات */}
      <div className="w-full md:w-2/3 mb-6">
        <h2 className="text-lg font-bold mb-3">الحجوزات</h2>
        {loadingReservations ? (
          <p>جارٍ تحميل الحجوزات...</p>
        ) : reservationsError ? (
          <p className="text-red-500">{reservationsError}</p>
        ) : reservations.length === 0 ? (
          <p className="text-gray-500">لا توجد حجوزات لهذه الرحلة</p>
        ) : (
          <table className="min-w-full border border-gray-200 rounded-lg shadow-sm bg-white">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">#</th>
                <th className="px-4 py-2 border">المقعد</th>
                <th className="px-4 py-2 border">الاسم</th>
                <th className="px-4 py-2 border">الهاتف</th>
                <th className="px-4 py-2 border">نقطة الصعود</th>
                <th className="px-4 py-2 border">ملاحظات</th>
                <th className="px-4 py-2 border">مدفوع</th>
                <th className="px-4 py-2 border">المبلغ</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r, idx) => (
                <tr key={r.id} className="border-t">
                  <td className="px-4 py-2 border">{idx + 1}</td>
                  <td className="px-4 py-2 border">
                    {r.seat ? `صف ${r.seat.row} - كرسي ${r.seat.col}` : "—"}
                  </td>

                  <td className="px-4 py-2 border">{r.passengerName}</td>
                  <td className="px-4 py-2 border">{r.phone || "-"}</td>
                  <td className="px-4 py-2 border">{r.boardingPoint || "-"}</td>
                  <td className="px-4 py-2 border">{r.notes || "-"}</td>
                  <td className="px-4 py-2 border">{r.paid ? "✔️" : "❌"}</td>
                  <td className="px-4 py-2 border">{r.amount} ل.س</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* 🔵 Sidebar المقاعد */}
      {showSeats && (
        <div className="fixed top-0 left-0 w-96 h-full bg-white shadow-2xl border-r p-6 z-50 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold">خريطة المقاعد</h2>
            <button
              onClick={() => setShowSeats(false)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              إغلاق ✖
            </button>
          </div>
          {seatsLoading ? (
            <p>جارٍ تحميل المقاعد...</p>
          ) : (
            <div className="space-y-4 overflow-y-auto flex-1">
              {rows.map((rowNumber) => {
                const rowSeats = seatsByRow[rowNumber].sort(
                  (a, b) => a.col - b.col
                );
                const leftSeats = rowSeats.filter((s) => s.col <= 2);
                const rightSeats = rowSeats.filter((s) => s.col > 2);
                const isLastRow = rowNumber === Math.max(...rows);

                return (
                  <div
                    key={rowNumber}
                    className="flex justify-center gap-6 py-1"
                  >
                    {/* يسار */}
                    <div className="flex gap-2">
                      {leftSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          onClick={() =>
                            seat.status === "available" &&
                            navigate(
                              `/booking/trips/${trip.id}/reservations/create?seatId=${seat.seatId}`
                            )
                          }
                          className={`w-12 h-12 flex items-center justify-center rounded-md border-2 text-xs font-bold ${getSeatClass(
                            seat.status
                          )}`}
                        >
                          {seat.row}-{seat.col}
                        </div>
                      ))}
                    </div>

                    {/* الممر يظهر إلا إذا كان آخر صف */}
                    {!isLastRow && (
                      <div className="w-8 flex items-center justify-center text-xs text-blue-600">
                        ممر
                      </div>
                    )}

                    {/* يمين */}
                    <div className="flex gap-2">
                      {rightSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          onClick={() =>
                            seat.status === "available" &&
                            navigate(
                              `/booking/trips/${trip.id}/reservations/create?seatId=${seat.seatId}`
                            )
                          }
                          className={`w-12 h-12 flex items-center justify-center rounded-md border-2 text-xs font-bold ${getSeatClass(
                            seat.status
                          )}`}
                        >
                          {seat.row}-{seat.col}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TripDetailPage;
