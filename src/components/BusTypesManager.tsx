// components/BusTypesManager.tsx
import React, { useEffect, useState } from "react";
import {
  useListBusTypes,
  useCreateBusType,
  useGenerateSeatMapGrid,
  useListSeatsByBusType,
} from "../hooks/admin/useBusTypes";
import type { Seat } from "../type/types";

interface ExtendedBusType {
  id: number;
  name: string;
  seatCountDeclared: number;
  seatCountActual: number;
}

const BusTypesManager: React.FC = () => {
  const {
    data: busTypes,
    loading: loadingBusTypes,
    fetchBusTypes,
  } = useListBusTypes();
  const { createBusType } = useCreateBusType();
  const { generateSeatMapGrid } = useGenerateSeatMapGrid();
  const { fetchSeats } = useListSeatsByBusType();

  const [selectedBusType, setSelectedBusType] =
    useState<ExtendedBusType | null>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [newBusName, setNewBusName] = useState("");
  // const [newSeatCount, setNewSeatCount] = useState<number>(20);
  const [newSeatCount, setNewSeatCount] = useState(0);


  const [rows, setRows] = useState<number>(0);
  const [cols, setCols] = useState<number>(0);
  const [message, setMessage] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  // 🟢 رسم المقاعد
  const renderSeatsGrid = () => {
    if (!seats || seats.length === 0)
      return <p className="text-slate-500 text-right">لا توجد مقاعد بعد.</p>;

    const maxRow = Math.max(...seats.map((s) => s.row));
    const maxCol = Math.max(...seats.map((s) => s.col));

    return (
      <div
        className="grid gap-2 mt-4"
        style={{ gridTemplateColumns: `repeat(${maxCol}, 45px)` }}
      >
        {Array.from({ length: maxRow }).map((_, rowIdx) =>
          Array.from({ length: maxCol }).map((_, colIdx) => {
            const seat = seats.find(
              (s) => s.row === rowIdx + 1 && s.col === colIdx + 1
            );
            return (
              <div
                key={`${rowIdx}-${colIdx}`}
                className={`w-11 h-11 flex items-center justify-center rounded font-semibold shadow text-sm
                ${
                  seat
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {seat ? seat.id : "-"}
              </div>
            );
          })
        )}
      </div>
    );
  };

  // 🟢 تحميل قائمة الباصات
  useEffect(() => {
    fetchBusTypes();
  }, [fetchBusTypes]);

  // 🟢 إنشاء نوع باص
  const handleCreateBusType = async () => {
    if (!newBusName || !newSeatCount) return;
    try {
      const bus = await createBusType({
        name: newBusName,
        seatCount: newSeatCount,
      });
      setNewBusName("");
      setNewSeatCount(20);
      await fetchBusTypes(); // تحديث الجدول بعد الإضافة
      setMessage(`✅ تم إنشاء نوع الباص: ${bus.name}`);
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  // 🟢 فتح نافذة عرض المقاعد
  const handleShowSeats = async (bus: ExtendedBusType) => {
    setSelectedBusType(bus);
    setRows(0);
    setCols(0);
    try {
      const seatsList = await fetchSeats(bus.id);
      setSeats(seatsList ?? []);
      setShowModal(true);
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  // 🟢 زر توليد الخريطة
  const handleGenerateSeats = async () => {
    if (!selectedBusType) return;
    if (rows <= 0 || cols <= 0) {
      setMessage("⚠️ أدخل أرقام صحيحة للصفوف والأعمدة");
      return;
    }

    try {
      await generateSeatMapGrid(selectedBusType.id, rows, cols);
      const seatsList = await fetchSeats(selectedBusType.id);
      setSeats(seatsList ?? []);
      setMessage("✅ تم توليد المقاعد");
    } catch (err: any) {
      setMessage(err.response?.data?.message ||  err.message);
    }
  };

  return (
    <div className="p-6" dir="rtl">
      <h2 className="text-emerald-600 font-bold text-xl mb-4 text-right">
        إدارة أنواع الباصات
      </h2>

      {message && (
        <div className="mb-4 p-2 rounded bg-yellow-100 text-slate-800 text-right">
          {message}
        </div>
      )}
      {/* إضافة نوع باص */}
      <div className="flex gap-2 mb-6 justify-end items-center">
        {/* اسم نوع الباص */}
        <input
          type="text"
          placeholder="اسم نوع الباص"
          value={newBusName}
          onChange={(e) => setNewBusName(e.target.value)}
          className="border px-2 py-1 rounded text-right w-40"
        />

        {/* عدد المقاعد */}
        <div className="relative w-32">
          <input
            type="number"
            value={newSeatCount !== 0 ? newSeatCount : ""}
            onChange={(e) => setNewSeatCount(Number(e.target.value))}
            className="border px-2 py-1 rounded w-full text-right"
          />
          {newSeatCount === 0 && (
            <span className="absolute right-2 top-1 text-gray-400 pointer-events-none">
              عدد المقاعد
            </span>
          )}
        </div>

        {/* زر الإضافة */}
        <button
          onClick={handleCreateBusType}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded shadow"
        >
          + إنشاء نوع باص
        </button>
      </div>

      {/* جدول الباصات */}
      {loadingBusTypes ? (
        <p className="text-right">جاري تحميل أنواع الباصات...</p>
      ) : busTypes && busTypes.length > 0 ? (
        <table className="min-w-full bg-white border border-slate-200 rounded shadow-sm text-right">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-2 border">#</th>
              <th className="px-4 py-2 border">اسم الباص</th>
              <th className="px-4 py-2 border">مقاعد مصرح</th>
              <th className="px-4 py-2 border">مقاعد فعلية</th>
              <th className="px-4 py-2 border">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {busTypes.map((bus: any, idx: number) => (
              <tr key={bus.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 border">{idx + 1}</td>
                <td className="px-4 py-2 border">{bus.name}</td>
                <td className="px-4 py-2 border">{bus.seatCountDeclared}</td>
                <td className="px-4 py-2 border">{bus.seatCountActual}</td>
                <td className="px-4 py-2 border text-center">
                  <button
                    onClick={() => handleShowSeats(bus)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1 rounded"
                  >
                    عرض المقاعد
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-right">🚍 لا توجد أنواع باصات حالياً</p>
      )}

      {/* نافذة عرض المقاعد */}
      {showModal && selectedBusType && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div
            className="bg-white rounded-lg p-6 w-[600px] max-h-[90vh] overflow-y-auto"
            dir="rtl"
          >
            <h3 className="font-bold text-lg mb-4 text-right">
              خريطة المقاعد: {selectedBusType.name}
            </h3>

            {/* إدخال rows/cols */}
            <div className="flex gap-2 mb-4 justify-end">
              <div className="flex gap-2">
                {/* عدد الصفوف */}
                <div className="relative w-32">
                  <input
                    type="number"
                    value={rows !== 0 ? rows : ""}
                    onChange={(e) => setRows(Number(e.target.value))}
                    className="border px-2 py-1 rounded w-full text-right"
                  />
                  {rows === 0 && (
                    <span className="absolute right-2 top-1 text-gray-400 pointer-events-none">
                      عدد الصفوف
                    </span>
                  )}
                </div>
                {/* عدد الأعمدة */}
                <div className="relative w-32">
                  <input
                    type="number"
                    value={cols !== 0 ? cols : ""}
                    onChange={(e) => setCols(Number(e.target.value))}
                    className="border px-2 py-1 rounded w-full text-right"
                  />
                  {cols === 0 && (
                    <span className="absolute right-2 top-1 text-gray-400 pointer-events-none">
                      عدد الأعمدة
                    </span>
                  )}
                </div>
              </div>

              <button
                onClick={handleGenerateSeats}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
              >
                توليد المقاعد
              </button>
            </div>

            {/* عرض المقاعد */}
            {renderSeatsGrid()}

            <div className="mt-6 text-left">
              <button
                onClick={() => setShowModal(false)}
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusTypesManager;