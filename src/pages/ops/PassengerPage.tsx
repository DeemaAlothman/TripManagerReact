import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAddPassenger, useSeatMap } from "../../hooks/ops/useTripDetails"; // <-- هنا
import type { AddPassengerData } from "../../type/types";

const PassengerPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const { addPassenger, loading, error } = useAddPassenger();
  const {
    data: seatMap,
    loading: seatsLoading,
    error: seatsError,
    fetchSeatMap,
  } = useSeatMap(tripId!); // <-- hook الجديد

  // جلب الخريطة عند تحميل الصفحة
  useEffect(() => {
    if (tripId) fetchSeatMap();
  }, [tripId]);

  const seatIdFromQuery = new URLSearchParams(location.search).get("seatId");

  const [form, setForm] = useState<AddPassengerData>({
    passengerName: "",
    seatId: seatIdFromQuery ? Number(seatIdFromQuery) : null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSeatSelect = (id: number) => {
    setForm((prev) => ({ ...prev, seatId: id }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripId) return;

    try {
      await addPassenger(tripId, form);
      alert("تم إنشاء الحجز بنجاح!");
      navigate(`/ops/tripDetails/${tripId}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold">إنشاء حجز</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow rounded p-6 space-y-4"
      >
        <div>
          <label className="block font-semibold mb-1">اسم الراكب</label>
          <input
            type="text"
            name="passengerName"
            value={form.passengerName}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* خريطة المقاعد */}
        <div>
          <label className="block font-semibold mb-2">اختيار المقعد</label>
          {seatsLoading ? (
            <p>جارٍ تحميل المقاعد...</p>
          ) : seatsError ? (
            <p className="text-red-500">{seatsError}</p>
          ) : (
            <div className="grid grid-cols-6 gap-2">
              {seatMap?.seats.map((s) => (
                <div
                  key={s.seatId}
                  onClick={() => !s.reserved && handleSeatSelect(s.seatId)}
                  className={`p-2 border rounded text-center text-sm cursor-pointer ${
                    s.reserved
                      ? "bg-red-200 cursor-not-allowed"
                      : form.seatId === s.seatId
                      ? "bg-green-500 text-white"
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

        {error && <p className="text-red-500">{error}</p>}

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          disabled={loading}
        >
          {loading ? "جاري إنشاء الحجز..." : "حجز"}
        </button>
      </form>
    </div>
  );
};

export default PassengerPage;