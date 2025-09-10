import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGetTrips, useDeleteTrip } from "../../hooks/ops/OpsuseTrips";

const OpsTripsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: trips, loading, error, fetchTrips } = useGetTrips();
  const { deleteTrip } = useDeleteTrip();

  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  const handleDelete = async (id: string) => {
    if (window.confirm("هل أنت متأكد من حذف الرحلة؟")) {
      await deleteTrip(id);
      await fetchTrips();
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">قائمة الرحلات</h1>
        <button
          onClick={() => navigate("/ops/trips/create")}
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          + إنشاء رحلة جديدة
        </button>
      </div>

      {loading && <p>جاري تحميل الرحلات...</p>}
      {error && <p className="text-red-500">خطأ: {error}</p>}

      {trips && trips.length > 0 ? (
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1">#</th>
              <th className="border px-2 py-1">من → إلى</th>
              <th className="border px-2 py-1">السائق</th>
              <th className="border px-2 py-1">موعد المغادرة</th>
              <th className="border px-2 py-1">الإجراءات</th>
              <th className="border px-2 py-1">التفاصيل</th>{" "}
              {/* العمود الجديد */}
            </tr>
          </thead>
          <tbody>
            {trips.map((trip, idx) => (
              <tr key={trip.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1">{idx + 1}</td>
                <td className="border px-2 py-1">
                  {trip.originLabel} → {trip.destinationLabel}
                </td>
                <td className="border px-2 py-1">{trip.driverName}</td>
                <td className="border px-2 py-1">
                  {new Date(trip.departureDt).toLocaleString("ar-SY")}
                </td>
                <td className="border px-2 py-1 space-x-2 space-x-reverse">
                  <button
                    onClick={() => navigate(`/ops/trips/${trip.id}/edit`)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                  >
                    تعديل
                  </button>
                  <button
                    onClick={() => handleDelete(trip.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    حذف
                  </button>
                </td>
                <td className="border px-2 py-1 text-center">
                  <button
                    onClick={() => navigate(`/ops/tripDetails/${trip.id}`)}
                    className="text-emerald-600 hover:underline"
                  >
                    التفاصيل
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>لا توجد رحلات</p>
      )}
    </div>
  );
};

export default OpsTripsPage;