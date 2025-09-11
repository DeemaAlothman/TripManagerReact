import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { apiRequest } from "../../utils/api";
import { useSeatMap } from "../../hooks/booking/useSeatMap";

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
    <div className="p-6 max-w-3xl mx-auto">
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
            <div className="grid grid-cols-6 gap-2">
              {seats.map((s) => (
                <div
                  key={s.seatId}
                  onClick={() => !s.reserved && setSeatId(s.seatId.toString())}
                  className={`p-2 border rounded text-center text-sm cursor-pointer ${
                    s.reserved
                      ? "bg-red-200 cursor-not-allowed"
                      : seatId === s.seatId.toString()
                      ? "bg-emerald-400 text-white"
                      : "bg-green-100 hover:bg-green-200"
                  }`}
                >
                  {s.row}-{s.col}
                  {s.reserved && (
                    <p className="text-xs text-gray-600">{s.passengerName}</p>
                  )}
                </div>
              ))}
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
