import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateSecurityLog } from "../../hooks/security/useSecurityLogs";
import {
  getAllTripsService,
  type TripOption,
} from "../../services/security/securityService";

const SecurityCreateLogPage: React.FC = () => {
  const navigate = useNavigate();
  const { createLog, loading } = useCreateSecurityLog();

  const [trips, setTrips] = useState<TripOption[]>([]);
  const [form, setForm] = useState<{
    tripId: string;
    nationalId: string;
    firstName: string;
    lastName: string;
    fatherName?: string;
    motherName?: string;
    birthDate?: string;
    phone?: string;
    notes?: string;
  }>({
    tripId: "",
    nationalId: "",
    firstName: "",
    lastName: "",
    fatherName: "",
    motherName: "",
    birthDate: "",
    phone: "",
    notes: "",
  });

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
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = Object.fromEntries(
      Object.entries({
        ...form,
        birthDate: form.birthDate
          ? new Date(form.birthDate).toISOString()
          : undefined,
      }).filter(([_, v]) => v !== "" && v !== null)
    );

    try {
      await createLog(payload as any);
      navigate("/security/logs");
    } catch (err: any) {
      console.error("Backend error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">إنشاء سجل أمني جديد</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* ✅ اختيار الرحلة */}
        <div>
          <label className="block mb-1 font-medium">الرحلة</label>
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
        </div>

        <div>
          <label className="block mb-1 font-medium">الرقم الوطني</label>
          <input
            type="text"
            name="nationalId"
            value={form.nationalId}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">الاسم</label>
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">الكنية</label>
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            className="border p-2 w-full rounded"
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">اسم الأب</label>
          <input
            type="text"
            name="fatherName"
            value={form.fatherName}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">اسم الأم</label>
          <input
            type="text"
            name="motherName"
            value={form.motherName}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">تاريخ الميلاد</label>
          <input
            type="date"
            name="birthDate"
            value={form.birthDate}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">ملاحظات</label>
          <input
            type="text"
            name="notes"
            value={form.notes}
            onChange={handleChange}
            className="border p-2 w-full rounded"
          />
        </div>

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
