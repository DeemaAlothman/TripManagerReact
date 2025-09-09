// pages/booking/BookingTripCreatePage.tsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBookingTrip } from "../../services/booking/tripService";

const BookingTripCreatePage: React.FC = () => {
  const [form, setForm] = useState({
    originLabel: "",
    destinationLabel: "",
    departureDt: "",
    durationMinutes: "",
    driverName: "",
    busTypeId: "",
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createBookingTrip({
      ...form,
      durationMinutes: Number(form.durationMinutes),
      busTypeId: Number(form.busTypeId),
    });
    navigate("/booking/trips");
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">إنشاء رحلة جديدة</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="originLabel"
          placeholder="من"
          value={form.originLabel}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="destinationLabel"
          placeholder="إلى"
          value={form.destinationLabel}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="departureDt"
          type="datetime-local"
          value={form.departureDt}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="driverName"
          placeholder="اسم السائق"
          value={form.driverName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="durationMinutes"
          placeholder="مدة الرحلة (دقائق)"
          value={form.durationMinutes}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="busTypeId"
          placeholder="ID نوع الباص"
          value={form.busTypeId}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-emerald-600 text-white px-4 py-2 rounded"
        >
          إنشاء
        </button>
      </form>
    </div>
  );
};

export default BookingTripCreatePage;
