import React from "react";
import { Link } from "react-router-dom";
import { useBookingTrips } from "../../hooks/booking/useBookingTrips";

const BookingTripsPage: React.FC = () => {
  const { trips, loading, error } = useBookingTrips();

  if (loading) return <p>جارٍ تحميل الرحلات...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">رحلات الحجز</h1>
      {trips.length === 0 ? (
        <p>لا توجد رحلات</p>
      ) : (
        <table className="min-w-full border border-gray-300 text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 py-1 border">#</th>
              <th className="px-2 py-1 border">من → إلى</th>
              <th className="px-2 py-1 border">موعد المغادرة</th>
              <th className="px-2 py-1 border">السائق</th>
              <th className="px-2 py-1 border">عدد الحجوزات</th>
              <th className="px-2 py-1 border">الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip, idx) => (
              <tr key={trip.id} className="hover:bg-gray-50">
                <td className="px-2 py-1 border">{idx + 1}</td>
                <td className="px-2 py-1 border">
                  {trip.originLabel} → {trip.destinationLabel}
                </td>
                <td className="px-2 py-1 border">
                  {new Date(trip.departureDt).toLocaleString("ar-SY")}
                </td>
                <td className="px-2 py-1 border">{trip.driverName || "-"}</td>
                <td className="px-2 py-1 border">
                  {(trip as any)._count?.reservations ?? 0}
                </td>
                <td className="px-2 py-1 border space-x-2 space-x-reverse">
                  <Link
                    to={`/booking/trips/${trip.id}`}
                    className="inline-block px-3 py-1 text-sm font-medium text-white bg-emerald-500 hover:bg-emerald-600 rounded-lg transition-colors"
                  >
                    عرض
                  </Link>
                  <Link
                    to={`/booking/trips/${trip.id}/edit`}
                    className="inline-block px-3 py-1 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-lg transition-colors"
                  >
                    تعديل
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

export default BookingTripsPage;
