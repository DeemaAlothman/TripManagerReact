import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../../utils/api";

const BookingReservationCreatePage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();

  const [passengerName, setPassengerName] = useState("");
  const [phone, setPhone] = useState("");
  const [boardingPoint, setBoardingPoint] = useState("");
  const [notes, setNotes] = useState("");
  const [seatId, setSeatId] = useState("");
  const [paid, setPaid] = useState(false);
  const [amount, setAmount] = useState<number>(0);
  const [availableSeats, setAvailableSeats] = useState<number[]>([]);
  const [loadingSeats, setLoadingSeats] = useState(true);

  // ✅ تحميل المقاعد المتاحة
  useEffect(() => {
    if (!tripId) return;
    const loadSeats = async () => {
      try {
        const res = await apiRequest<{ availableSeatIds: number[] }>(
          `/booking/trips/${tripId}/seats/available`,
          "GET"
        );
        setAvailableSeats(res.availableSeatIds || []);
      } catch (err: any) {
        alert("خطأ أثناء جلب المقاعد: " + err.message);
      } finally {
        setLoadingSeats(false);
      }
    };
    loadSeats();
  }, [tripId]);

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
      navigate(`/booking/trips/${tripId}`); // رجوع لتفاصيل الرحلة
    } catch (err: any) {
      alert("خطأ أثناء إنشاء الحجز: " + err.message);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">إضافة حجز جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* اسم الراكب */}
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

        {/* رقم الهاتف */}
        <div>
          <label className="block mb-1">رقم الهاتف</label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* نقطة الصعود */}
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

        {/* ملاحظات */}
        <div>
          <label className="block mb-1">ملاحظات</label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border p-2 rounded"
          />
        </div>

        {/* اختيار المقعد */}
        <div>
          <label className="block mb-1">اختر المقعد</label>
          {loadingSeats ? (
            <p>جارٍ تحميل المقاعد...</p>
          ) : (
            <select
              value={seatId}
              onChange={(e) => setSeatId(e.target.value)}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">اختر مقعد</option>
              {availableSeats.map((id) => (
                <option key={id} value={id}>
                  مقعد {id}
                </option>
              ))}
            </select>
          )}
        </div>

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
          className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
        >
          إنشاء الحجز
        </button>
      </form>
    </div>
  );
};

export default BookingReservationCreatePage;
