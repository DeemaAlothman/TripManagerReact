import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetTrip } from "../../hooks/ops/OpsuseTrips";
import {
  useTripPassengers,
  useTripPaymentsSummary,
  useTripReport,
  useReservationTicket,
} from "../../hooks/ops/useTripDetails";
import { useTripReservations } from "../../hooks/ops/OpsuseTrips";
import type { Reservation } from "../../type/types";

const OpsTripDetailsPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();

  // ==== Hooks ====
  const {
    data: trip,
    loading: loadingTrip,
    error: tripError,
    fetchTrip,
  } = useGetTrip();

  const {
    data: passengers,
    loading: loadingPassengers,
    error: passengersError,
    fetchPassengers,
  } = useTripPassengers();

  const {
    data: paymentsSummary,
    loading: loadingSummary,
    error: summaryError,
    fetchSummary,
  } = useTripPaymentsSummary();

  const {
    fetchReport,
    loading: loadingReport,
    error: reportError,
  } = useTripReport();

  const {
    fetchTicket,
    loading: ticketLoading,
    error: ticketError,
  } = useReservationTicket();

  // 🆕 الحجوزات
  const {
    reservations,
    loading: loadingReservations,
    error: reservationsError,
    loadReservations,
  } = useTripReservations(tripId || "");

  // ==== Data Fetch ====
  useEffect(() => {
    if (tripId) {
      fetchTrip(tripId);
      fetchPassengers(tripId);
      fetchSummary(tripId);
      loadReservations();
    }
  }, [tripId, fetchTrip, fetchPassengers, fetchSummary, loadReservations]);

  // ==== Handlers ====
  const handleCreateReservation = () => {
    if (tripId) navigate(`/ops/Passenger/${tripId}`);
  };

  const handleDownloadReport = () => {
    if (tripId) fetchReport(tripId);
  };

  // ==== Loading & Error States ====
  if (loadingTrip || loadingPassengers || loadingSummary || loadingReservations)
    return <p className="p-6">جاري تحميل بيانات الرحلة...</p>;
  if (tripError)
    return (
      <p className="p-6 text-red-500">خطأ في بيانات الرحلة: {tripError}</p>
    );
  if (passengersError)
    return (
      <p className="p-6 text-red-500">خطأ في جلب الركاب: {passengersError}</p>
    );
  if (summaryError)
    return (
      <p className="p-6 text-red-500">
        خطأ في جلب ملخص الدفعات: {summaryError}
      </p>
    );
  if (reservationsError)
    return (
      <p className="p-6 text-red-500">
        خطأ في جلب الحجوزات: {reservationsError}
      </p>
    );
  if (!trip) return <p className="p-6">لم يتم العثور على الرحلة</p>;

  // ==== Render ====
  return (
    <div className="p-6 space-y-6">
      {/* Trip Details Table */}
      <div className="bg-white shadow rounded p-4">
        <h1 className="text-2xl font-bold mb-4">تفاصيل الرحلة</h1>
        <table className="min-w-full border border-gray-300">
          <tbody>
            <tr className="border-b">
              <td className="p-2 font-semibold">من → إلى</td>
              <td className="p-2">
                {trip.originLabel} → {trip.destinationLabel}
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-2 font-semibold">السائق</td>
              <td className="p-2">{trip.driverName}</td>
            </tr>
            <tr className="border-b">
              <td className="p-2 font-semibold">موعد المغادرة</td>
              <td className="p-2">
                {trip.departureDt
                  ? new Date(trip.departureDt).toLocaleString("ar-SY")
                  : "غير محدد"}
              </td>
            </tr>
            <tr className="border-b">
              <td className="p-2 font-semibold">الحالة</td>
              <td className="p-2">{trip.status}</td>
            </tr>
            <tr>
              <td className="p-2 font-semibold">نوع الباص</td>
              <td className="p-2">
                {trip.busType ? trip.busType.name : "غير محدد"}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4 space-x-reverse">
        <button
          onClick={handleCreateReservation}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          إنشاء حجز
        </button>
        <button
          onClick={handleDownloadReport}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          disabled={loadingReport}
        >
          {loadingReport ? "جاري توليد التقرير..." : "تحميل التقرير PDF"}
        </button>
      </div>

      {/* Passengers Table */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-bold mb-4">
          الركاب ({passengers?.length || 0})
        </h2>
        {passengers && passengers.length > 0 ? (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">الاسم</th>
                <th className="p-2 border">الهاتف</th>
                <th className="p-2 border">نقطة الصعود</th>
                <th className="p-2 border">التذكرة</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((p) => (
                <tr key={p.id} className="border-b">
                  <td className="p-2 border">{p.passengerName}</td>
                  <td className="p-2 border">{p.phone}</td>
                  <td className="p-2 border">
                    {p.boardingPoint || "غير محددة"}
                  </td>
                  <td className="p-2 border text-center">
                    <button
                      onClick={() =>
                        fetchTicket(String(p.tripId), String(p.id))
                      }
                      className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                      disabled={ticketLoading}
                    >
                      {ticketLoading ? "جارٍ التحميل..." : "طباعة تذكرة"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>لا يوجد ركاب لهذه الرحلة</p>
        )}
      </div>

      {/* Payments Summary Table */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-bold mb-4">ملخص الدفعات</h2>
        {paymentsSummary ? (
          <table className="min-w-full border border-gray-300">
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-semibold">المبلغ المدفوع</td>
                <td className="p-2">{paymentsSummary.totalPaid}</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-semibold">
                  عدد الركاب الذين قاموا بالدفع
                </td>
                <td className="p-2">{paymentsSummary.paidCount}</td>
              </tr>
              <tr>
                <td className="p-2 font-semibold">
                  عدد الركاب الذين لم يدفعوا
                </td>
                <td className="p-2">{paymentsSummary.unpaidCount}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>لا يوجد بيانات دفعات</p>
        )}
      </div>

      {/* Reservations Table */}
      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-bold mb-4">
          كل الحجوزات ({reservations?.length || 0})
        </h2>
        {reservations && reservations.length > 0 ? (
          <table className="min-w-full border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">الاسم</th>
                <th className="p-2 border">الهاتف</th>
                <th className="p-2 border">المقعد</th>
                <th className="p-2 border">المبلغ</th>
                <th className="p-2 border">الحالة</th>
                <th className="p-2 border">ملاحظات</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id} className="border-b">
                  <td className="p-2 border">{r.passengerName}</td>
                  <td className="p-2 border">{r.phone || "—"}</td>
                  <td className="p-2 border">
                    {r.seat ? `صف ${r.seat.row} - كرسي ${r.seat.col}` : "—"}
                  </td>
                  <td className="p-2 border">{r.amount ?? 0}</td>
                  <td className="p-2 border">
                    {r.paid ? "مدفوع" : "غير مدفوع"}
                  </td>
                  <td className="p-2 border">{r.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>لا يوجد حجوزات</p>
        )}
      </div>

      {/* Errors */}
      {reportError && <p className="text-red-500">{reportError}</p>}
      {ticketError && <p className="text-red-500">{ticketError}</p>}
    </div>
  );
};

export default OpsTripDetailsPage;
