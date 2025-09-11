import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookingTrip } from "../../hooks/booking/useBookingTrips";
import { useSeatMap } from "../../hooks/booking/useSeatMap";

const TripDetailPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"info" | "seats">("info");

  // ✅ بيانات الرحلة
  const { trip, loading, error } = useBookingTrip(tripId!);

  // ✅ خريطة المقاعد
  const { seats, loading: seatsLoading } = useSeatMap(tripId!);

  if (loading) return <p>جارٍ تحميل تفاصيل الرحلة...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!trip) return <p>لم يتم العثور على الرحلة</p>;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">تفاصيل الرحلة #{trip.id}</h1>
        <div className="space-x-3 space-x-reverse">
          <button
            onClick={() => navigate(`/booking/trips/${trip.id}/edit`)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            تعديل الرحلة
          </button>
          <button
            onClick={() =>
              navigate(`/booking/trips/${trip.id}/reservations/create`)
            }
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg shadow hover:bg-emerald-700 transition"
          >
            + إضافة حجز جديد
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b mb-4">
        <button
          className={`px-4 py-2 ${
            activeTab === "info"
              ? "border-b-2 border-emerald-500 font-semibold text-emerald-600"
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("info")}
        >
          المعلومات
        </button>
        <button
          className={`px-4 py-2 ${
            activeTab === "seats"
              ? "border-b-2 border-emerald-500 font-semibold text-emerald-600"
              : "text-gray-600"
          }`}
          onClick={() => setActiveTab("seats")}
        >
          خريطة المقاعد
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "info" && (
        <div className="space-y-3">
          <div>
            <label className="font-semibold text-slate-700">من → إلى:</label>
            <p className="ml-2 inline">
              {trip.originLabel} → {trip.destinationLabel}
            </p>
          </div>
          <div>
            <label className="font-semibold text-slate-700">
              موعد المغادرة:
            </label>
            <p className="ml-2 inline">
              {new Date(trip.departureDt).toLocaleString("ar-SY")}
            </p>
          </div>
          <div>
            <label className="font-semibold text-slate-700">السائق:</label>
            <p className="ml-2 inline">{trip.driverName || "-"}</p>
          </div>
          <div>
            <label className="font-semibold text-slate-700">الحالة:</label>
            <p className="ml-2 inline">{trip.status}</p>
          </div>
        </div>
      )}

      {activeTab === "seats" && (
        <div>
          {seatsLoading ? (
            <p>جارٍ تحميل المقاعد...</p>
          ) : (
            <div className="grid grid-cols-6 gap-2 mt-4">
              {seats.map((s) => (
                <div
                  key={s.seatId}
                  onClick={() =>
                    !s.reserved &&
                    navigate(
                      `/booking/trips/${trip.id}/reservations/create?seatId=${s.seatId}`
                    )
                  }
                  className={`p-2 border rounded text-center text-sm cursor-pointer ${
                    s.reserved
                      ? "bg-red-200 cursor-not-allowed"
                      : "bg-green-100 hover:bg-green-200"
                  }`}
                >
                  {s.row}-{s.col}
                  {s.reserved && <p className="text-xs">{s.passengerName}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TripDetailPage;
