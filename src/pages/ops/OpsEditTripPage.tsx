import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUpdateTrip, useGetTrip } from "../../hooks/ops/OpsuseTrips";
import { getAllBusesService, type BusType } from "../../services/ops/OpstripService";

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

  const [buses, setBuses] = useState<BusType[]>([]);

  // جلب بيانات الرحلة
  useEffect(() => {
    if (tripId) fetchTrip(tripId);
  }, [tripId, fetchTrip]);

  // جلب الباصات
  useEffect(() => {
    const fetchBuses = async () => {
      try {
        const data = await getAllBusesService();
        setBuses(data);
      } catch (err) {
        console.error("فشل في جلب الحافلات:", err);
      }
    };
    fetchBuses();
  }, []);

  // لما توصل بيانات الرحلة
  useEffect(() => {
    if (trip) {
      setForm({
        originLabel: trip.originLabel || "",
        destinationLabel: trip.destinationLabel || "",
        driverName: trip.driverName || "",
        departureTime: trip.departureDt?.slice(0, 16) || "",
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
        {/* مكان الانطلاق */}
        <div>
          <label className="block mb-1">مكان الانطلاق:</label>
          <input
            type="text"
            name="originLabel"
            value={form.originLabel}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        {/* مكان الوصول */}
        <div>
          <label className="block mb-1">مكان الوصول:</label>
          <input
            type="text"
            name="destinationLabel"
            value={form.destinationLabel}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        {/* اسم السائق */}
        <div>
          <label className="block mb-1">اسم السائق:</label>
          <input
            type="text"
            name="driverName"
            value={form.driverName}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        {/* وقت المغادرة */}
        <div>
          <label className="block mb-1">وقت المغادرة:</label>
          <input
            type="datetime-local"
            name="departureTime"
            value={form.departureTime}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        {/* نوع الحافلة */}
        <div>
          <label className="block mb-1">نوع الحافلة:</label>
          <select
            name="busTypeId"
            value={form.busTypeId}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          >
            <option value="">اختر نوع الحافلة</option>
            {buses.map((bus) => (
              <option key={bus.id} value={bus.id}>
                {bus.name} (مقاعد: {bus.seats.length})
              </option>
            ))}
          </select>
        </div>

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
