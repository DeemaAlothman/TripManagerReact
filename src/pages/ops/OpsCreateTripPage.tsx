import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateTrip } from "../../hooks/ops/OpsuseTrips";

const OpsCreateTripPage: React.FC = () => {
  const { createTrip, loading, error } = useCreateTrip();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    originLabel: "",
    destinationLabel: "",
    driverName: "",
    departureTime: "",
    busTypeId: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createTrip({ ...form, busTypeId: Number(form.busTypeId) });
      navigate("/ops/trips"); // بعد الإنشاء يرجع لجدول الرحلات
    } catch (err) {
      console.error("فشل إنشاء الرحلة", err);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">إنشاء رحلة جديدة</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          "originLabel",
          "destinationLabel",
          "driverName",
          "departureTime",
          "busTypeId",
        ].map((field) => (
          <div key={field}>
            <label className="block mb-1">{field}:</label>
            <input
              type={
                field === "departureTime"
                  ? "datetime-local"
                  : field === "busTypeId"
                  ? "number"
                  : "text"
              }
              name={field}
              value={(form as any)[field]}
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
