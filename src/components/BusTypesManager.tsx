import React, { useEffect, useState } from "react";
import {
  useListBusTypes,
  useCreateBusType,
  useGenerateSeatMapGrid,
  useListSeatsByBusType,
  useToggleSeatStatus,
} from "../hooks/admin/useBusTypes";
import type { Seat } from "../type/types";
import {
  
 
  FaDoorOpen,
  FaWheelchair,
  FaBus,
} from "react-icons/fa";
import { FaChair } from "react-icons/fa";
import { GiSteeringWheel } from "react-icons/gi"; // 🟢 بديل FaSteeringWheel

import { MdEventSeat } from "react-icons/md";

interface ExtendedBusType {
  id: number;
  name: string;
  seatCountDeclared: number;
  seatCountActual: number;

  // 🟢 الحقول الجديدة لتخطيط الباص
  rows?: number;
  leftSeats?: number;
  rightSeats?: number;
  lastRowSeats?: number;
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
  const { toggleSeat } = useToggleSeatStatus();

  const [selectedBusType, setSelectedBusType] =
    useState<ExtendedBusType | null>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [newBusName, setNewBusName] = useState("");
  const [newSeatCount, setNewSeatCount] = useState(0);

  const [rows, setRows] = useState<number>(0);
  const [leftSeats, setLeftSeats] = useState<number>(0);
  const [rightSeats, setRightSeats] = useState<number>(0);
  const [lastRowSeats, setLastRowSeats] = useState<number>(0);

  const [message, setMessage] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  // 🎨 ألوان وأيقونات المقاعد المحسنة
  const getSeatStyle = (status: string) => {
    switch (status) {
      case "available":
        return {
          bg: "bg-gradient-to-b from-green-400 to-green-600",
          border: "border-green-300",
          shadow: "shadow-lg hover:shadow-green-300/50",
          text: "text-white",
          icon: <MdEventSeat className="text-2xl" />,
        };
      case "blocked":
        return {
          bg: "bg-gradient-to-b from-red-400 to-red-600",
          border: "border-red-300",
          shadow: "shadow-lg hover:shadow-red-300/50",
          text: "text-white",
          icon: <MdEventSeat className="text-2xl opacity-60" />,
        };
      case "reserved":
        return {
          bg: "bg-gradient-to-b from-blue-400 to-blue-600",
          border: "border-blue-300",
          shadow: "shadow-lg hover:shadow-blue-300/50",
          text: "text-white",
          icon: <MdEventSeat className="text-2xl" />,
        };
      case "held":
        return {
          bg: "bg-gradient-to-b from-orange-400 to-orange-600",
          border: "border-orange-300",
          shadow: "shadow-lg hover:shadow-orange-300/50",
          text: "text-white",
          icon: <MdEventSeat className="text-2xl" />,
        };
      default:
        return {
          bg: "bg-gradient-to-b from-gray-400 to-gray-600",
          border: "border-gray-300",
          shadow: "shadow-lg hover:shadow-gray-300/50",
          text: "text-white",
          icon: <MdEventSeat className="text-2xl" />,
        };
    }
  };

  // 🚌 تغيير حالة المقعد عند الضغط
  const handleSeatClick = async (seat: Seat) => {
    const newStatus = seat.status === "available" ? "blocked" : "available";
    try {
      const updated = await toggleSeat(seat.id, newStatus);
      setSeats((prev) =>
        prev.map((s) =>
          s.id === seat.id ? { ...s, status: updated.status } : s
        )
      );
    } catch (err: any) {
      setMessage(err.message || "خطأ في تحديث المقعد");
    }
  };

  // 🎭 رسم المقاعد بشكل باص حقيقي
  const renderSeatsGrid = () => {
    if (!seats || seats.length === 0)
      return (
        <div className="text-center py-12 text-slate-500">
          <FaBus className="text-6xl mx-auto mb-4 opacity-30" />
          <p className="text-lg">لا توجد مقاعد بعد</p>
          <p className="text-sm">قم بإدخال أبعاد الباص وتوليد المقاعد</p>
        </div>
      );

    const grouped = seats.reduce((acc: Record<number, Seat[]>, seat) => {
      if (!acc[seat.row]) acc[seat.row] = [];
      acc[seat.row].push(seat);
      return acc;
    }, {});

    return (
      <div className="mt-6">
        {/* 🚌 هيكل الباص الخارجي */}
        <div className="bg-gradient-to-b from-blue-600 to-blue-800 rounded-3xl p-6 shadow-2xl max-w-4xl mx-auto">
          {/* 🎯 مقدمة الباص مع السائق */}
          <div className="flex justify-between items-center mb-8 bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-4">
            {/* باب الدخول */}
            <div className="flex flex-col items-center">
              <FaDoorOpen className="text-2xl text-yellow-400 mb-1" />
              <span className="text-xs text-white">الباب</span>
            </div>

            {/* منطقة السائق */}
            <div className="flex items-center gap-3 bg-black/30 rounded-xl px-4 py-2">
              <GiSteeringWheel className="text-3xl text-yellow-400" />
              <span className="text-white font-semibold">السائق</span>
            </div>

            {/* لوحة التحكم */}
            <div className="flex flex-col items-center">
              <div className="w-8 h-6 bg-green-400 rounded border-2 border-green-300"></div>
              <span className="text-xs text-white mt-1">لوحة</span>
            </div>
          </div>

          {/* 💺 منطقة المقاعد */}
          <div className="bg-gray-100 rounded-2xl p-6 min-h-[400px]">
            <div className="flex flex-col gap-4 items-center">
              {Object.keys(grouped)
                .sort((a, b) => Number(a) - Number(b))
                .map((rowKey) => {
                  const rowSeats = grouped[Number(rowKey)].sort(
                    (a, b) => a.col - b.col
                  );

                  // 🎪 الصف الأخير (صف خلفي عريض)
                  if (rowSeats.length === lastRowSeats) {
                    return (
                      <div
                        key={rowKey}
                        className="flex gap-2 justify-center bg-white/50 rounded-xl p-3"
                      >
                        {rowSeats.map((seat) => {
                          const style = getSeatStyle(seat.status);
                          return (
                            <div
                              key={seat.id}
                              onClick={() => handleSeatClick(seat)}
                              className={`w-16 h-16 flex flex-col items-center justify-center rounded-xl cursor-pointer transform transition-all duration-200 hover:scale-105 border-2 ${style.bg} ${style.border} ${style.shadow} ${style.text}`}
                              title={`مقعد ${seat.number ?? seat.id} - ${
                                seat.status
                              }`}
                            >
                              {style.icon}
                              <span className="text-xs font-bold mt-1">
                                {seat.number ?? seat.id}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }

                  // 🛣️ باقي الصفوف (يسار + ممر + يمين)
                  const left = rowSeats.slice(0, leftSeats);
                  const right = rowSeats.slice(leftSeats);

                  return (
                    <div
                      key={rowKey}
                      className="flex items-center justify-center gap-8 bg-white/30 rounded-xl p-3 w-full"
                    >
                      {/* مقاعد اليسار */}
                      <div className="flex gap-3">
                        {left.map((seat) => {
                          const style = getSeatStyle(seat.status);
                          return (
                            <div
                              key={seat.id}
                              onClick={() => handleSeatClick(seat)}
                              className={`w-14 h-14 flex flex-col items-center justify-center rounded-lg cursor-pointer transform transition-all duration-200 hover:scale-105 border-2 ${style.bg} ${style.border} ${style.shadow} ${style.text}`}
                              title={`مقعد ${seat.number ?? seat.id} - ${
                                seat.status
                              }`}
                            >
                              {style.icon}
                              <span className="text-xs font-bold">
                                {seat.number ?? seat.id}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* 🛤️ الممر */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-1 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full"></div>
                        <span className="text-xs text-blue-600 font-semibold mt-1">
                          ممر
                        </span>
                        <div className="w-16 h-1 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full"></div>
                      </div>

                      {/* مقاعد اليمين */}
                      <div className="flex gap-3">
                        {right.map((seat) => {
                          const style = getSeatStyle(seat.status);
                          return (
                            <div
                              key={seat.id}
                              onClick={() => handleSeatClick(seat)}
                              className={`w-14 h-14 flex flex-col items-center justify-center rounded-lg cursor-pointer transform transition-all duration-200 hover:scale-105 border-2 ${style.bg} ${style.border} ${style.shadow} ${style.text}`}
                              title={`مقعد ${seat.number ?? seat.id} - ${
                                seat.status
                              }`}
                            >
                              {style.icon}
                              <span className="text-xs font-bold">
                                {seat.number ?? seat.id}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* 🏷️ مفتاح الألوان */}
            {/* 🏷️ مفتاح الألوان */}
            <div className="mt-8 bg-white rounded-xl p-4">
              <h4 className="text-center font-bold text-gray-700 mb-3">
                دليل الألوان
              </h4>
              <div className="flex justify-center gap-6 flex-wrap">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-b from-green-400 to-green-600 rounded border-2 border-green-300"></div>
                  <span className="text-sm text-gray-700">متاح</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-b from-red-400 to-red-600 rounded border-2 border-red-300"></div>
                  <span className="text-sm text-gray-700">محجوب</span>
                </div>
              </div>
            </div>
          </div>

          {/* 🎯 مؤخرة الباص */}
          <div className="mt-6 bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-3">
            <div className="flex justify-center items-center gap-4">
              <div className="w-6 h-6 bg-red-500 rounded-full"></div>
              <span className="text-white text-sm">أضواء خلفية</span>
              <div className="w-6 h-6 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // تحميل قائمة الباصات
  useEffect(() => {
    fetchBusTypes();
  }, [fetchBusTypes]);

  // إنشاء نوع باص
  const handleCreateBusType = async () => {
    if (!newBusName || !newSeatCount) return;
    try {
      const bus = await createBusType({
        name: newBusName,
        seatCount: newSeatCount,
      });
      setNewBusName("");
      setNewSeatCount(20);
      await fetchBusTypes();
      setMessage(`✅ تم إنشاء نوع الباص: ${bus.name}`);
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage(err.message);
    }
  };

const handleShowSeats = async (bus: ExtendedBusType) => {
  setSelectedBusType(bus);

  // 🟢 استخدم القيم المحفوظة
  setRows(bus.rows || 0);
  setLeftSeats(bus.leftSeats || 0);
  setRightSeats(bus.rightSeats || 0);
  setLastRowSeats(bus.lastRowSeats || 0);

  try {
    const seatsList = await fetchSeats(bus.id);
    setSeats(seatsList ?? []);
    setShowModal(true);
  } catch (err: any) {
    setMessage(err.message);
  }
};


  // توليد المقاعد
  const handleGenerateSeats = async () => {
    if (!selectedBusType) return;
    if (rows <= 0 || leftSeats <= 0 || rightSeats <= 0 || lastRowSeats <= 0) {
      setMessage("⚠️ أدخل كل القيم بشكل صحيح");
      setTimeout(() => setMessage(null), 3000);
      return;
    }

    try {
      await generateSeatMapGrid(
        selectedBusType.id,
        rows,
        leftSeats,
        rightSeats,
        lastRowSeats
      );
      const seatsList = await fetchSeats(selectedBusType.id);
      setSeats(seatsList ?? []);
      setMessage("✅ تم توليد المقاعد بنجاح");
      setTimeout(() => setMessage(null), 3000);
    } catch (err: any) {
      setMessage(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen" dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <FaBus className="text-3xl text-emerald-600" />
          <h2 className="text-emerald-600 font-bold text-2xl">
            إدارة أنواع الباصات
          </h2>
        </div>

        {message && (
          <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border-r-4 border-blue-500 shadow-md">
            <p className="text-slate-800 text-right font-medium">{message}</p>
          </div>
        )}

        {/* 📝 إضافة نوع باص */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 text-right flex items-center gap-2">
            <FaBus className="text-emerald-500" />
            إضافة نوع باص جديد
          </h3>
          <div className="flex gap-3 justify-end items-center flex-wrap">
            <input
              type="text"
              placeholder="اسم نوع الباص"
              value={newBusName}
              onChange={(e) => setNewBusName(e.target.value)}
              className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-4 py-2 rounded-lg text-right w-48 transition-all"
            />
            <input
              type="number"
              placeholder="عدد المقاعد"
              value={newSeatCount !== 0 ? newSeatCount : ""}
              onChange={(e) => setNewSeatCount(Number(e.target.value))}
              className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-4 py-2 rounded-lg w-36 text-right transition-all"
            />
            <button
              onClick={handleCreateBusType}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-2 rounded-lg shadow-lg transform transition-all hover:scale-105 font-semibold flex items-center gap-2"
            >
              <FaBus className="text-sm" />
              إنشاء نوع باص
            </button>
          </div>
        </div>

        {/* 📊 جدول الباصات */}
        {loadingBusTypes ? (
          <div className="text-center py-12">
            <FaBus className="text-4xl text-emerald-500 animate-bounce mx-auto mb-4" />
            <p className="text-lg text-gray-600">جاري تحميل أنواع الباصات...</p>
          </div>
        ) : busTypes && busTypes.length > 0 ? (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="min-w-full text-right">
              <thead className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
                <tr>
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">اسم الباص</th>
                  <th className="px-6 py-4">مقاعد مصرح</th>
                  <th className="px-6 py-4">مقاعد فعلية</th>
                  <th className="px-6 py-4">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {busTypes.map((bus: any, idx: number) => (
                  <tr
                    key={bus.id}
                    className="hover:bg-emerald-50 transition-colors border-b border-gray-100"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      {idx + 1}
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {bus.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {bus.seatCountDeclared}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {bus.seatCountActual}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleShowSeats(bus)}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-4 py-2 rounded-lg shadow-md transform transition-all hover:scale-105 flex items-center gap-2 mx-auto"
                      >
                        <MdEventSeat />
                        عرض المقاعد
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg">
            <FaBus className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-600">لا توجد أنواع باصات حالياً</p>
            <p className="text-gray-500 mt-2">قم بإضافة نوع باص جديد للبدء</p>
          </div>
        )}

        {/* 🎭 مودال عرض المقاعد */}
        {showModal && selectedBusType && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[95vh] overflow-y-auto">
              {/* رأس المودال */}
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-6 rounded-t-2xl">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => setShowModal(false)}
                    className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all"
                  >
                    إغلاق
                  </button>
                  <h3 className="font-bold text-2xl flex items-center gap-3">
                    <FaBus className="text-3xl" />
                    خريطة المقاعد: {selectedBusType.name}
                  </h3>
                </div>
              </div>

              {/* إعدادات توليد المقاعد */}
              <div className="p-6 bg-gray-50 border-b">
                <h4 className="font-semibold text-gray-700 mb-4 text-right">
                  إعدادات تخطيط الباص
                </h4>
                <div className="flex gap-3 justify-end flex-wrap">
                  <input
                    type="number"
                    placeholder="عدد الصفوف"
                    value={rows !== 0 ? rows : ""}
                    onChange={(e) => setRows(Number(e.target.value))}
                    className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-3 py-2 rounded-lg w-28 text-right transition-all"
                  />
                  <input
                    type="number"
                    placeholder="مقاعد يسار"
                    value={leftSeats !== 0 ? leftSeats : ""}
                    onChange={(e) => setLeftSeats(Number(e.target.value))}
                    className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-3 py-2 rounded-lg w-28 text-right transition-all"
                  />
                  <input
                    type="number"
                    placeholder="مقاعد يمين"
                    value={rightSeats !== 0 ? rightSeats : ""}
                    onChange={(e) => setRightSeats(Number(e.target.value))}
                    className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-3 py-2 rounded-lg w-28 text-right transition-all"
                  />
                  <input
                    type="number"
                    placeholder="مقاعد الصف الأخير"
                    value={lastRowSeats !== 0 ? lastRowSeats : ""}
                    onChange={(e) => setLastRowSeats(Number(e.target.value))}
                    className="border-2 border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 px-3 py-2 rounded-lg w-36 text-right transition-all"
                  />
                  <button
                    onClick={handleGenerateSeats}
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2 rounded-lg shadow-lg transform transition-all hover:scale-105 font-semibold flex items-center gap-2"
                  >
                    <MdEventSeat />
                    توليد المقاعد
                  </button>
                </div>
              </div>

              {/* منطقة عرض المقاعد */}
              <div className="p-6">{renderSeatsGrid()}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusTypesManager;
