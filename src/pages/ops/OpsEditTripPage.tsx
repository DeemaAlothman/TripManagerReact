import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUpdateTrip, useGetTrip } from "../../hooks/ops/OpsuseTrips";

const OpsEditTripPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();

  const {
    data: trip,
    loading: loadingTrip,
    error: errorTrip,
    fetchTrip,
  } = useGetTrip();
  const { updateTrip, loading: updating, error: errorUpdate } = useUpdateTrip();

  const [form, setForm] = useState({
    originLabel: "",
    destinationLabel: "",
    driverName: "",
    departureTime: "",
    busTypeId: "",
  });

  // جلب بيانات الرحلة عند الدخول
  useEffect(() => {
    if (tripId) fetchTrip(tripId);
  }, [tripId, fetchTrip]);

  // لما توصل البيانات من السيرفر نحطها بالفورم
  useEffect(() => {
    if (trip) {
      setForm({
        originLabel: trip.originLabel || "",
        destinationLabel: trip.destinationLabel || "",
        driverName: trip.driverName || "",
        departureTime: trip.departureDt?.slice(0, 16) || "", // تنسيق datetime-local
        busTypeId: trip.busTypeId?.toString() || "",
      });
    }
  }, [trip]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tripId) return;
    try {
      await updateTrip(tripId, {
        ...form,
        busTypeId: Number(form.busTypeId),
      });
      navigate("/ops/trips");
    } catch (err) {
      console.error("فشل تحديث الرحلة", err);
    }
  };

  if (loadingTrip) return <p>جاري تحميل بيانات الرحلة...</p>;
  if (errorTrip) return <p className="text-red-500">خطأ: {errorTrip}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">تعديل الرحلة #{tripId}</h1>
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
              className="border p-2 w-full rounded"
              required
            />
          </div>
        ))}

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
            disabled={updating}
          >
            {updating ? "جاري الحفظ..." : "حفظ التعديلات"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/ops/trips")}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            إلغاء
          </button>
        </div>
      </form>

      {errorUpdate && <p className="text-red-500 mt-4">خطأ: {errorUpdate}</p>}
    </div>
  );
};

export default OpsEditTripPage;
