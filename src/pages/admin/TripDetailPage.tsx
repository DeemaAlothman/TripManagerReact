// pages/admin/TripDetailPage.tsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type {
  Trip,
  Reservation,
  TripSeat,
  SecurityLog,
} from "../../type/types";
import { fetchTripById } from "../../services/admin/tripService";

const AdminTripDetailPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [tripSeats, setTripSeats] = useState<TripSeat[]>([]);
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tripId) return;

    const fetchTrip = async () => {
      try {
        const data = await fetchTripById(tripId);
        setTrip(data);
        setReservations(data.reservations || []);
        setTripSeats(data.tripSeats || []);
        setSecurityLogs(data.securityLogs || []);
      } catch (err: any) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [tripId]);

  if (loading) return <p>جارٍ التحميل...</p>;
  if (!trip) return <p>الرحلة غير موجودة.</p>;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* زر العودة */}
      <Link
        to="/admin/trips"
        className="inline-flex items-center px-4 py-2 mb-6 rounded bg-emerald-500 text-white font-medium shadow hover:bg-emerald-600 transition"
      >
        ← العودة إلى الرحلات
      </Link>

      <h1 className="text-2xl font-bold mb-6">تفاصيل الرحلة #{trip.id}</h1>

      {/* معلومات الرحلة */}
      <table className="min-w-full border border-gray-300 mb-6">
        <tbody>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 border">الخاصية</th>
            <th className="px-4 py-2 border">القيمة</th>
          </tr>
          <tr>
            <td className="px-4 py-2 border">نوع الباص</td>
            <td className="px-4 py-2 border">{trip.busType?.name || "-"}</td>
          </tr>

          <tr className="bg-gray-50">
            <td className="px-4 py-2 border">من → إلى</td>
            <td className="px-4 py-2 border">
              {trip.originLabel} → {trip.destinationLabel}
            </td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">موعد المغادرة</td>
            <td className="px-4 py-2 border">
              {trip.departureDt
                ? new Date(trip.departureDt).toLocaleString("ar-SY", {
                    dateStyle: "full",
                    timeStyle: "short",
                  })
                : "-"}
            </td>
          </tr>
          <tr className="bg-gray-50">
            <td className="px-4 py-2 border">السائق</td>
            <td className="px-4 py-2 border">{trip.driverName || "-"}</td>
          </tr>
          <tr>
            <td className="px-4 py-2 border">مدة الرحلة</td>
            <td className="px-4 py-2 border">
              {trip.durationMinutes ? `${trip.durationMinutes} دقيقة` : "-"}
            </td>
          </tr>
          <tr className="bg-gray-50">
            <td className="px-4 py-2 border">الحالة</td>
            <td className="px-4 py-2 border">{trip.status}</td>
          </tr>
        </tbody>
      </table>

      {/* الحجوزات */}
      <h2 className="text-xl font-semibold mb-2">
        الحجوزات ({reservations.length})
      </h2>
      {reservations.length === 0 ? (
        <p>لا توجد حجوزات</p>
      ) : (
        <table className="min-w-full border border-gray-300 mb-6 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">#</th>
              <th className="px-2 py-1 border">الراكب</th>
              <th className="px-2 py-1 border">رقم المقعد</th>
              <th className="px-2 py-1 border">نقطة الصعود</th>
              <th className="px-2 py-1 border">المبلغ</th>
              <th className="px-2 py-1 border">حالة الدفع</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((r, idx) => (
              <tr key={r.id} className="hover:bg-gray-50">
                <td className="px-2 py-1 border">{idx + 1}</td>
                <td className="px-2 py-1 border">{r.passengerName}</td>
                <td className="px-2 py-1 border">{r.seatId}</td>
                <td className="px-2 py-1 border">{r.boardingPoint || "-"}</td>
                <td className="px-2 py-1 border">
                  {Number(r.amount).toLocaleString()} ل.س
                </td>
                <td className="px-2 py-1 border">
                  {r.paid ? "مدفوع" : "غير مدفوع"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* سجلات الأمن */}
      <h2 className="text-xl font-semibold mb-2">
        سجلات الأمن ({securityLogs.length})
      </h2>
      {securityLogs.length === 0 ? (
        <p>لا توجد سجلات أمنية</p>
      ) : (
        <table className="min-w-full border border-gray-300 mb-6 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">#</th>
              <th className="px-2 py-1 border">الاسم الكامل</th>
              <th className="px-2 py-1 border">رقم الهوية</th>
              <th className="px-2 py-1 border">الجنس</th>
              <th className="px-2 py-1 border">رقم الهاتف</th>
              <th className="px-2 py-1 border">طريقة المسح</th>
            </tr>
          </thead>
          <tbody>
            {securityLogs.map((s, idx) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-2 py-1 border">{idx + 1}</td>
                <td className="px-2 py-1 border">
                  {s.firstName} {s.lastName}
                </td>
                <td className="px-2 py-1 border">{s.nationalId}</td>
                <td className="px-2 py-1 border">
                  {s.gender === "M" ? "ذكر" : "أنثى"}
                </td>
                <td className="px-2 py-1 border">{s.phone || "-"}</td>
                <td className="px-2 py-1 border">
                  {s.scanMethod === "manual"
                    ? "يدوي"
                    : s.scanMethod === "qr"
                    ? "QR"
                    : s.scanMethod === "nfc"
                    ? "NFC"
                    : "أخرى"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminTripDetailPage;
