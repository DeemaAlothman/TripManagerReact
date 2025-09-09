import React, { useState } from "react";
import { useCreateSecurityLog } from "../../hooks/security/useSecurityLogs";
import { useNavigate } from "react-router-dom";
import type { Gender } from "../../type/types"; // ✅ استدعاء الـ Gender من types

const SecurityCreateLogPage: React.FC = () => {
  const { createLog } = useCreateSecurityLog();
  const navigate = useNavigate();

  const [form, setForm] = useState<{
    tripId: string;
    nationalId: string;
    firstName: string;
    lastName: string;
    gender: Gender;
  }>({
    tripId: "",
    nationalId: "",
    firstName: "",
    lastName: "",
    gender: "M", // ✅ النوع مضبوط
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "gender" ? (value as Gender) : value,
    });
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
        <input
          type="text"
          name="tripId"
          placeholder="معرف الرحلة"
          value={form.tripId}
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

        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          إنشاء
        </button>
      </form>
    </div>
  );
};

export default SecurityCreateLogPage;
