import React, { useEffect } from "react";
import { useTrips } from "../../hooks/admin/useTrips";
import { Link } from "react-router-dom";

const TripsPage: React.FC = () => {
  const { trips, loading, error, loadTrips } = useTrips();

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  if (loading) return <p>جاري تحميل الرحلات...</p>;
  if (error) return <p className="text-red-500">حدث خطأ: {error}</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">قائمة الرحلات</h1>
      {trips.length === 0 ? (
        <p>لا توجد رحلات متاحة.</p>
      ) : (
        <table className="min-w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">رقم الرحلة</th>
              <th className="p-2 border">الوجهة</th>
              <th className="p-2 border">المغادرة</th>
              <th className="p-2 border">السائق</th>
              <th className="p-2 border">الحالة</th>
              <th className="p-2 border">تفاصيل</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr key={trip.id} className="text-center">
                <td className="p-2 border">{trip.id}</td>
                <td className="p-2 border">
                  {trip.originLabel} → {trip.destinationLabel}
                </td>
                <td className="p-2 border">
                  {new Date(trip.departureDt).toLocaleString()}
                </td>
                <td className="p-2 border">{trip.driverName || "-"}</td>
                <td className="p-2 border">{trip.status}</td>
                <td className="p-2 border">
                  <Link
                    className="text-blue-500 hover:underline"
                    to={`/admin/trips/${trip.id}`} // ✅ صح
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

export default TripsPage;
