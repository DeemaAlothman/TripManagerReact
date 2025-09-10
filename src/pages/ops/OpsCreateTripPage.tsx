import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateTrip } from "../../hooks/ops/OpsuseTrips";

const OpsCreateTripPage: React.FC = () => {
  const { createTrip, loading, error } = useCreateTrip();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    مكان_الانطلاق: "",
    مكان_الوصول: "",
    اسم_السائق: "",
    وقت_الانطلاق: "",
    نوع_الحافلة: "",
  });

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
        {[
          { name: "مكان_الانطلاق", label: "مكان الانطلاق" },
          { name: "مكان_الوصول", label: "مكان الوصول" },
          { name: "اسم_السائق", label: "اسم السائق" },
          { name: "وقت_الانطلاق", label: "وقت الانطلاق" },
          { name: "نوع_الحافلة", label: "نوع الحافلة" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block mb-1">{field.label}:</label>
            <input
              type={
                field.name === "وقت_الانطلاق"
                  ? "datetime-local"
                  : field.name === "نوع_الحافلة"
                  ? "number"
                  : "text"
              }
              name={field.name}
              value={(form as any)[field.name]}
              onChange={handleChange}
              className="border p-2 w-full"
              required
            />
          </div>
        ))}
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
