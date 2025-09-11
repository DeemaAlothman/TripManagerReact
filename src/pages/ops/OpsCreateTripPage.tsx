import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateTrip } from "../../hooks/ops/OpsuseTrips";
import { getAllBusesService, type BusType } from "../../services/ops/OpstripService";

const OpsCreateTripPage: React.FC = () => {
  const { createTrip, loading, error } = useCreateTrip();
  const navigate = useNavigate();

  const [buses, setBuses] = useState<BusType[]>([]);
  const [form, setForm] = useState({
    مكان_الانطلاق: "",
    مكان_الوصول: "",
    اسم_السائق: "",
    وقت_الانطلاق: "",
    نوع_الحافلة: "",
  });

  // جلب أنواع الحافلات من الباك
  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const data = await getAllBusesService();
        setBuses(data);
      } catch (err) {
        console.error("فشل جلب الحافلات", err);
      }
    };
    fetchBuses();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTrip({
        originLabel: form.مكان_الانطلاق,
        destinationLabel: form.مكان_الوصول,
        driverName: form.اسم_السائق,
        departureTime: form.وقت_الانطلاق,
        busTypeId: Number(form.نوع_الحافلة),
      });
      navigate("/ops/trips");
    } catch (err) {
      console.error("فشل إنشاء الرحلة", err);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">إنشاء رحلة جديدة</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* مكان الانطلاق */}
        <div>
          <label className="block mb-1">مكان الانطلاق:</label>
          <input
            type="text"
            name="مكان_الانطلاق"
            value={form.مكان_الانطلاق}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>

        {/* مكان الوصول */}
        <div>
          <label className="block mb-1">مكان الوصول:</label>
          <input
            type="text"
            name="مكان_الوصول"
            value={form.مكان_الوصول}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>

        {/* اسم السائق */}
        <div>
          <label className="block mb-1">اسم السائق:</label>
          <input
            type="text"
            name="اسم_السائق"
            value={form.اسم_السائق}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>

        {/* وقت الانطلاق */}
        <div>
          <label className="block mb-1">وقت الانطلاق:</label>
          <input
            type="datetime-local"
            name="وقت_الانطلاق"
            value={form.وقت_الانطلاق}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
        </div>

        {/* نوع الحافلة */}
        <div>
          <label className="block mb-1">نوع الحافلة:</label>
          <select
            name="نوع_الحافلة"
            value={form.نوع_الحافلة}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          >
            <option value="">اختر نوع الحافلة</option>
            {buses.map((bus) => (
              <option key={bus.id} value={bus.id}>
                {bus.name}
              </option>
            ))}
          </select>
        </div>

        {/* الأزرار */}
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700"
            disabled={loading}
          >
            {loading ? "جاري الإنشاء..." : "إنشاء الرحلة"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/ops/trips")}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            إلغاء
          </button>
        </div>
      </form>
      {error && <p className="text-red-500 mt-4">حدث خطأ: {error}</p>}
    </div>
  );
};

export default OpsCreateTripPage;
