import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { apiRequest } from "../../utils/api";
import { useSeatMap } from "../../hooks/booking/useSeatMap";
import { MdEventSeat } from "react-icons/md";

const BookingReservationCreatePage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [passengerName, setPassengerName] = useState("");
  const [phone, setPhone] = useState("");
  const [boardingPoint, setBoardingPoint] = useState("");
  const [notes, setNotes] = useState("");
  const [seatId, setSeatId] = useState("");
  const [paid, setPaid] = useState(false);
  const [amount, setAmount] = useState<number>(0);

  // ✅ لو جاي من خريطة المقاعد (TripDetailPage)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const preSelectedSeat = params.get("seatId");
    if (preSelectedSeat) {
      setSeatId(preSelectedSeat);
    }
  }, [location]);

  // ✅ جلب خريطة المقاعد
  const {
    seats,
    loading: seatsLoading,
    error: seatsError,
  } = useSeatMap(tripId!);

  // 🎨 ألوان الحالات
  const getSeatClass = (s: any) => {
    if (s.status === "reserved")
      return "bg-gradient-to-br from-red-400 to-red-600 text-white border-red-300 cursor-not-allowed shadow-md";
    if (s.status === "blocked")
      return "bg-gradient-to-br from-gray-400 to-gray-600 text-white border-gray-300 cursor-not-allowed shadow";
    if (s.status === "held") return "bg-yellow-200 cursor-not-allowed";
    if (seatId === s.seatId.toString())
      return "bg-emerald-500 text-white border-emerald-600 shadow-lg scale-105";
    return "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white border-emerald-300 hover:from-emerald-500 hover:to-emerald-700 cursor-pointer shadow-md hover:shadow-emerald-300/40 hover:scale-105";
  };

  // ✅ ترتيب المقاعد حسب الصفوف
  const seatsByRow = seats.reduce((acc: Record<number, typeof seats>, seat) => {
    if (!acc[seat.row]) acc[seat.row] = [];
    acc[seat.row].push(seat);
    return acc;
  }, {});
  const rows = Object.keys(seatsByRow)
    .map(Number)
    .sort((a, b) => a - b);

  // ✅ إرسال الحجز
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiRequest(`/booking/reservations`, "POST", {
        tripId,
        passengerName,
        phone,
        boardingPoint,
        notes,
        seatId: Number(seatId),
        paid,
        amount,
      });
      navigate(`/booking/trips/${tripId}`);
    } catch (err: any) {
      alert("خطأ أثناء إنشاء الحجز: " + err.message);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-xl font-bold mb-4">إضافة حجز جديد</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* بيانات الراكب */}
        <div>
          <label className="block mb-1">اسم الراكب</label>
          <input
            type="text"
            value={passengerName}
            onChange={(e) => setPassengerName(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">رقم الهاتف</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1">نقطة الصعود</label>
          <input
            type="text"
            value={boardingPoint}
            onChange={(e) => setBoardingPoint(e.target.value)}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1">ملاحظات</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* ✅ خريطة المقاعد */}
        <div>
          <label className="block mb-2 font-semibold">اختر المقعد</label>
          {seatsLoading ? (
            <p>جارٍ تحميل المقاعد...</p>
          ) : seatsError ? (
            <p className="text-red-500">{seatsError}</p>
          ) : (
            <div className="space-y-4 mt-4">
              {rows.map((rowNumber) => {
                const rowSeats = seatsByRow[rowNumber].sort(
                  (a, b) => a.col - b.col
                );
                const isLastRow = rowNumber === Math.max(...rows);

                if (isLastRow) {
                  // 🟢 الصف الأخير بدون ممر
                  return (
                    <div
                      key={rowNumber}
                      className="flex items-center justify-center gap-3 bg-white/60 rounded-xl p-4 border border-gray-200 shadow-sm"
                    >
                      {rowSeats.map((s) => (
                        <div
                          key={s.seatId}
                          onClick={() =>
                            s.status === "available" &&
                            setSeatId(s.seatId.toString())
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            s
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {s.row}-{s.col}
                          </span>
                          {s.status === "reserved" && s.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {s.passengerName}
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
                      {leftSeats.map((s) => (
                        <div
                          key={s.seatId}
                          onClick={() =>
                            s.status === "available" &&
                            setSeatId(s.seatId.toString())
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            s
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {s.row}-{s.col}
                          </span>
                          {s.status === "reserved" && s.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {s.passengerName}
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
                      {rightSeats.map((s) => (
                        <div
                          key={s.seatId}
                          onClick={() =>
                            s.status === "available" &&
                            setSeatId(s.seatId.toString())
                          }
                          className={`relative group w-16 h-16 flex flex-col items-center justify-center rounded-xl font-bold transition-all duration-300 border-2 ${getSeatClass(
                            s
                          )}`}
                        >
                          <MdEventSeat className="text-2xl mb-1" />
                          <span className="text-xs font-bold">
                            {s.row}-{s.col}
                          </span>
                          {s.status === "reserved" && s.passengerName && (
                            <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              {s.passengerName}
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

        {/* ✅ إظهار المقعد المختار */}
        {seatId && (
          <p className="text-emerald-600 font-medium">
            المقعد المختار: {seatId}
          </p>
        )}

        {/* الدفع */}
        <div className="flex items-center space-x-2 space-x-reverse">
          <input
            type="checkbox"
            checked={paid}
            onChange={(e) => setPaid(e.target.checked)}
          />
          <label>مدفوع</label>
        </div>

        {paid && (
          <div>
            <label className="block mb-1">المبلغ</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full border p-2 rounded"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!seatId}
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 disabled:bg-gray-400"
        >
          إنشاء الحجز
        </button>
      </form>
    </div>
  );
};

export default BookingReservationCreatePage;
