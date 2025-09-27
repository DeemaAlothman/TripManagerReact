import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Select, { type SingleValue } from "react-select";
import {
  createBookingTrip,
  getAllBusesService,
  type BusType,
} from "../../services/booking/tripService";

type BusOption = { value: number; label: string };

interface FormState {
  originLabel: string;
  destinationLabel: string;
  departureDt: string;
  durationMinutes: string; // نحتفظ فيها كنص لسهولة الإدخال ثم نحولها عند الإرسال
  driverName: string;
  busTypeId: number | null; // رقم أو null
}

const BookingTripCreatePage: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    originLabel: "",
    destinationLabel: "",
    departureDt: "",
    durationMinutes: "",
    driverName: "",
    busTypeId: null,
  });

  const [buses, setBuses] = useState<BusType[]>([]);
  const navigate = useNavigate();

  // ✅ جلب أنواع الباصات من الباك
  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const data = await getAllBusesService();
        setBuses(data);
      } catch (err) {
        console.error("Error fetching buses:", err);
      }
    };
    fetchBuses();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // نولد الخيارات مع التأكد أن value رقم
  const options: BusOption[] = buses.map((bus) => ({
    value:
      typeof (bus as any).id === "number"
        ? (bus as any).id
        : Number((bus as any).id),
    label: `${bus.name} (عدد المقاعد: ${bus.seats?.length ?? 0})`,
  }));

  // القيمة المختارة (للـ react-select)
  const selectedOption: BusOption | null =
    form.busTypeId !== null
      ? options.find((o) => o.value === form.busTypeId) || null
      : null;

  const handleBusChange = (opt: SingleValue<BusOption>) => {
    setForm({ ...form, busTypeId: opt?.value ?? null });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.busTypeId === null) {
      // react-select ما فيه required افتراضي، فنتأكد يدويًا
      alert("يرجى اختيار نوع الباص");
      return;
    }

    await createBookingTrip({
      originLabel: form.originLabel,
      destinationLabel: form.destinationLabel,
      departureDt: form.departureDt,
      durationMinutes: form.durationMinutes
        ? Number(form.durationMinutes)
        : undefined, // اختياري
      driverName: form.driverName || undefined, // اختياري
      busTypeId: form.busTypeId, // رقم مضمون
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
          required
        />
        <input
          name="destinationLabel"
          placeholder="إلى"
          value={form.destinationLabel}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="departureDt"
          type="datetime-local"
          value={form.departureDt}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />

        {/* ✅ الحقول الاختيارية */}
        <input
          name="driverName"
          placeholder="اسم السائق (اختياري)"
          value={form.driverName}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="durationMinutes"
          placeholder="مدة الرحلة (دقائق) (اختياري)"
          value={form.durationMinutes}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          inputMode="numeric"
        />

        {/* ✅ اختيار نوع الباص مع بحث مدموج */}
        <div>
          <label className="block mb-1 text-sm font-medium">نوع الباص</label>
          <Select<BusOption, false>
            options={options}
            value={selectedOption}
            onChange={handleBusChange}
            isSearchable
            placeholder="اختر نوع الباص..."
            className="w-full"
            classNamePrefix="rs"
          />
        </div>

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
