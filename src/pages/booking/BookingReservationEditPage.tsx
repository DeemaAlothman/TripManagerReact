import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  fetchReservation,
  updateReservation,
  deleteReservation,
} from "../../services/booking/reservationService";
import type { Reservation } from "../../type/types";

const BookingReservationEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [form, setForm] = useState<Partial<Reservation>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchReservation(id).then((res) => {
      setForm(res);
      setLoading(false);
    });
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    await updateReservation(id, {
      ...form,
      amount: Number(form.amount ?? 0),
      paid: !!form.paid,
    });
    alert("تم حفظ التغييرات ✅");
    navigate("/booking/reservations"); // 👈 يرجع لواجهة الحجوزات
  };

  const handleDelete = async () => {
    if (!id) return;
    if (window.confirm("هل أنت متأكد من حذف هذا الحجز؟")) {
      await deleteReservation(id);
      alert("تم حذف الحجز ✅");
      navigate("/booking/reservations"); // 👈 يرجع لواجهة الحجوزات
    }
  };

  if (loading) return <p>جارٍ تحميل بيانات الحجز...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">تعديل الحجز #{id}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="passengerName"
          placeholder="اسم الراكب"
          value={form.passengerName || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          required
        />
        <input
          name="phone"
          placeholder="الهاتف"
          value={form.phone || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="boardingPoint"
          placeholder="نقطة الصعود"
          value={form.boardingPoint || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="notes"
          placeholder="ملاحظات"
          value={form.notes || ""}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          name="amount"
          type="number"
          placeholder="المبلغ"
          value={form.amount ?? 0}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />

        <div className="flex items-center space-x-2 space-x-reverse">
          <input
            type="checkbox"
            checked={!!form.paid}
            onChange={(e) => setForm({ ...form, paid: e.target.checked })}
          />
          <label>مدفوع</label>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            حفظ التغييرات
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            حذف
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingReservationEditPage;
