import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  useSecurityLog,
  useUpdateSecurityLog,
} from "../../hooks/security/useSecurityLogs";
import type { Gender } from "../../type/types";

const SecurityEditLogPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // ⬅️ جلب بيانات السجل
  const { log, loading, error, fetchLog } = useSecurityLog(id);
  // ⬅️ تحديث السجل
  const { updateLog, loading: updating } = useUpdateSecurityLog();

  const [form, setForm] = useState<{
    firstName: string;
    lastName: string;
    nationalId: string;
    gender: Gender;
    phone?: string;
    notes?: string;
  }>({
    firstName: "",
    lastName: "",
    nationalId: "",
    gender: "M",
    phone: "",
    notes: "",
  });

  // عند تحميل البيانات أول مرة
  useEffect(() => {
    if (log) {
      setForm({
        firstName: log.firstName || "",
        lastName: log.lastName || "",
        nationalId: log.nationalId || "",
        gender: log.gender as Gender,
        phone: log.phone || "",
        notes: log.notes || "",
      });
    }
  }, [log]);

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
    if (!id) return;
    await updateLog(id, form);
    navigate("/security/logs"); // ⬅️ بعد التعديل يرجع للجدول
  };

  if (loading) return <p>جاري تحميل السجل...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!log) return <p>لم يتم العثور على السجل</p>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">تعديل سجل أمني</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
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

        <input
          type="text"
          name="nationalId"
          placeholder="الرقم الوطني"
          value={form.nationalId}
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
          disabled={updating}
          className="bg-blue-500 text-white px-4 py-2 rounded w-full"
        >
          {updating ? "جارٍ التحديث..." : "حفظ التعديلات"}
        </button>
      </form>
    </div>
  );
};

export default SecurityEditLogPage;
