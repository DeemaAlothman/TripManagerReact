// pages/booking/BookingTripEditPage.tsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBookingTrip } from "../../hooks/booking/useBookingTrips";
import { updateBookingTrip } from "../../services/booking/tripService";
import { apiRequest } from "../../utils/api";

interface BusType {
  id: string;
  name: string;
}

const BookingTripEditPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const { trip, loading } = useBookingTrip(tripId || "");
  const [form, setForm] = useState<any>({});
  const [busTypes, setBusTypes] = useState<BusType[]>([]);
  const navigate = useNavigate();

  // جلب بيانات الرحلة عند الفتح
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

  // جلب الحافلات من الباك
  useEffect(() => {
    const loadBuses = async () => {
      try {
        const res = await apiRequest<BusType[]>("/booking/bus", "GET");
        setBusTypes(res);
      } catch (err: any) {
        console.error("فشل جلب أنواع الحافلات:", err.message);
      }
    };
    loadBuses();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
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
        <div>
          <label className="block mb-1 text-slate-700">مكان الانطلاق</label>
          <input
            name="originLabel"
            value={form.originLabel || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-700">مكان الوصول</label>
          <input
            name="destinationLabel"
            value={form.destinationLabel || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-700">موعد المغادرة</label>
          <input
            name="departureDt"
            type="datetime-local"
            value={form.departureDt || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-700">اسم السائق</label>
          <input
            name="driverName"
            value={form.driverName || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-700">
            مدة الرحلة (بالدقائق)
          </label>
          <input
            name="durationMinutes"
            type="number"
            value={form.durationMinutes || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 text-slate-700">نوع الحافلة</label>
          <select
            name="busTypeId"
            value={form.busTypeId || ""}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          >
            <option value="">اختر نوع الحافلة</option>
            {busTypes.map((bus) => (
              <option key={bus.id} value={bus.id}>
                {bus.name || `حافلة ${bus.id}`}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          حفظ التغييرات
        </button>
      </form>
    </div>
  );
};

export default BookingTripEditPage;
