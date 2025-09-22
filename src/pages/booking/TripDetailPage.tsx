import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookingTrip } from "../../hooks/booking/useBookingTrips";
import { useSeatMap } from "../../hooks/booking/useSeatMap";
import { MdEventSeat } from "react-icons/md";
import { FaInfoCircle, FaMapMarkerAlt } from "react-icons/fa";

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

  // 🎨 ألوان الحالات
  const getSeatClass = (status?: string) => {
    switch (status) {
      case "reserved":
        return "bg-gradient-to-br from-red-400 to-red-600 text-white border-red-300 cursor-not-allowed shadow-lg";
      case "blocked":
        return "bg-gradient-to-br from-gray-400 to-gray-600 text-white border-gray-300 cursor-not-allowed shadow-md";
      case "available":
        return "bg-gradient-to-br from-emerald-400 to-emerald-600 hover:from-emerald-500 hover:to-emerald-700 text-white border-emerald-300 cursor-pointer shadow-lg hover:shadow-emerald-300/40 hover:scale-105";
      default:
        return "bg-gradient-to-br from-gray-300 to-gray-500 text-white border-gray-200 cursor-not-allowed";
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
            <div className="space-y-4 mt-4">
              {rows.map((rowNumber) => {
                const rowSeats = seatsByRow[rowNumber].sort(
                  (a, b) => a.col - b.col
                );
                const isLastRow = rowNumber === Math.max(...rows);

                // 🟢 إذا آخر صف → بدون ممر
                if (isLastRow) {
                  return (
                    <div
                      key={rowNumber}
                      className="flex items-center justify-center gap-3 bg-white/60 rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                      {rowSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          onClick={() =>
                            seat.status === "available" &&
                            navigate(
                              `/booking/trips/${trip.id}/reservations/create?seatId=${seat.seatId}`
                            )
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            seat.status
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {seat.row}-{seat.col}
                          </span>
                          {seat.status === "reserved" && seat.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {seat.passengerName}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                }

                // 🔵 باقي الصفوف مع الممر
                const leftSeats = rowSeats.filter((s) => s.col <= 2);
                const rightSeats = rowSeats.filter((s) => s.col > 2);

                return (
                  <div
                    key={rowNumber}
                    className="flex items-center justify-center gap-8 bg-white/60 rounded-xl p-4 border border-gray-200 shadow-sm"
                  >
                    {/* يسار */}
                    <div className="flex gap-3">
                      {leftSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          onClick={() =>
                            seat.status === "available" &&
                            navigate(
                              `/booking/trips/${trip.id}/reservations/create?seatId=${seat.seatId}`
                            )
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            seat.status
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {seat.row}-{seat.col}
                          </span>
                          {seat.status === "reserved" && seat.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {seat.passengerName}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* ممر */}
                    <div className="flex flex-col items-center px-6">
                      <span className="text-xs text-blue-600 font-semibold">
                        ممر
                      </span>
                    </div>

                    {/* يمين */}
                    <div className="flex gap-3">
                      {rightSeats.map((seat) => (
                        <div
                          key={seat.seatId}
                          onClick={() =>
                            seat.status === "available" &&
                            navigate(
                              `/booking/trips/${trip.id}/reservations/create?seatId=${seat.seatId}`
                            )
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            seat.status
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {seat.row}-{seat.col}
                          </span>
                          {seat.status === "reserved" && seat.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {seat.passengerName}
                            </div>
                          )}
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
