import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAddPassenger } from "../../hooks/ops/useTripDetails";
import type {
  AddPassengerData,
} from "../../type/types";

const PassengerPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();

  const { addPassenger, loading, error } = useAddPassenger();

  const [form, setForm] = useState<AddPassengerData>({
    passengerName: "",
    seatId: null,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "seatId" ? (value ? Number(value) : null) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripId) return;

    try {
      await addPassenger(tripId, form);
      alert("تم إنشاء الحجز بنجاح!");
        navigate(`/ops/tripDetails/${tripId}`);
// ارجع لصفحة تفاصيل الرحلة بعد الحجز
    } catch (err) {
      // error يظهر تلقائياً من hook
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

        <div>
          <label className="block font-semibold mb-1">
            رقم المقعد (اختياري)
          </label>
          <input
            type="number"
            name="seatId"
            value={form.seatId ?? ""}
            onChange={handleChange}
            className="w-full border rounded p-2"
            min={1}
          />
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