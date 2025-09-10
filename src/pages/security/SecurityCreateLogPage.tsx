import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateSecurityLog } from "../../hooks/security/useSecurityLogs";
import {
  getAllTripsService,
  type TripOption,
} from "../../services/security/securityService";
import type { Gender } from "../../type/types";

const SecurityCreateLogPage: React.FC = () => {
  const navigate = useNavigate();
  const { createLog, loading } = useCreateSecurityLog();

  const [trips, setTrips] = useState<TripOption[]>([]);
  const [form, setForm] = useState<{
    tripId: string;
    nationalId: string;
    firstName: string;
    lastName: string;
    gender: Gender;
    phone?: string;
    notes?: string;
  }>({
    tripId: "",
    nationalId: "",
    firstName: "",
    lastName: "",
    gender: "M",
    phone: "",
    notes: "",
  });

  // ✅ جلب الرحلات من الباك
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const result = await getAllTripsService();
        setTrips(result);
      } catch (err) {
        console.error("Error fetching trips", err);
      }
    };
    fetchTrips();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "gender" ? (value as Gender) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createLog(form);
    navigate("/security/logs");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">إنشاء سجل أمني جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {/* ✅ اختيار الرحلة */}
        <select
          name="tripId"
          value={form.tripId}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        >
          <option value="">اختر الرحلة</option>
          {trips.map((trip) => (
            <option key={trip.id} value={trip.id}>
              {trip.originLabel} → {trip.destinationLabel} (
              {new Date(trip.departureDt).toLocaleString("ar-SY")})
            </option>
          ))}
        </select>

        <input
          type="text"
          name="nationalId"
          placeholder="الرقم الوطني"
          value={form.nationalId}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="text"
          name="firstName"
          placeholder="الاسم"
          value={form.firstName}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <input
          type="text"
          name="lastName"
          placeholder="الكنية"
          value={form.lastName}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />

        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        >
          <option value="M">ذكر</option>
          <option value="F">أنثى</option>
        </select>

        <input
          type="text"
          name="phone"
          placeholder="الهاتف (اختياري)"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <input
          type="text"
          name="notes"
          placeholder="ملاحظات (اختياري)"
          value={form.notes}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-500 text-white px-4 py-2 rounded w-full"
        >
          {loading ? "جارٍ الإنشاء..." : "إنشاء"}
        </button>
      </form>
    </div>
  );
};

export default SecurityCreateLogPage;
