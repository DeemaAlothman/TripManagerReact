// pages/booking/BookingTripEditPage.tsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookingTrip } from "../../hooks/booking/useBookingTrips";
import { updateBookingTrip } from "../../services/booking/tripService";

const BookingTripEditPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const { trip, loading } = useBookingTrip(tripId || "");
  const [form, setForm] = useState<any>({});
  const navigate = useNavigate();

  useEffect(() => {
    if (trip) {
      setForm({
        originLabel: trip.originLabel,
        destinationLabel: trip.destinationLabel,
        departureDt: trip.departureDt?.slice(0, 16),
        durationMinutes: trip.durationMinutes?.toString() || "",
        driverName: trip.driverName || "",
        busTypeId: (trip as any).busTypeId?.toString() || "",
      });
    }
  }, [trip]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateBookingTrip(tripId!, {
      ...form,
      durationMinutes: Number(form.durationMinutes),
      busTypeId: Number(form.busTypeId),
    });
    navigate("/booking/trips");
  };

  if (loading) return <p>جارٍ تحميل بيانات الرحلة...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">تعديل الرحلة</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="originLabel"
          value={form.originLabel || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="destinationLabel"
          value={form.destinationLabel || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="departureDt"
          type="datetime-local"
          value={form.departureDt || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="driverName"
          value={form.driverName || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="durationMinutes"
          value={form.durationMinutes || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="busTypeId"
          value={form.busTypeId || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          حفظ التغييرات
        </button>
      </form>
    </div>
  );
};

export default BookingTripEditPage;
