import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { useAddPassenger, useSeatMap } from "../../hooks/ops/useTripDetails";
import type { AddPassengerData, SeatMapItem } from "../../type/types";
import {
  FaBus,
  FaDoorOpen,
  FaUser,
  FaTicketAlt,
  FaMapMarkerAlt,
  FaChevronLeft,
  FaCheck,
  FaTimes,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";
import { MdEventSeat, MdPersonAdd } from "react-icons/md";
import { GiSteeringWheel } from "react-icons/gi";

// Types for better type safety
interface SeatStyle {
  bg: string;
  border: string;
  shadow: string;
  text: string;
  cursor: string;
  scale: string;
  ring: string;
}

interface ValidationErrors {
  passengerName?: string;
  seatId?: string;
}

// Constants
const SEAT_STATUS_COLORS = {
  available: {
    bg: "bg-gradient-to-b from-emerald-400 to-emerald-600 hover:from-emerald-500 hover:to-emerald-700",
    border: "border-emerald-300",
    shadow: "shadow-lg hover:shadow-emerald-300/30",
    ring: "hover:ring-2 hover:ring-emerald-300/50",
  },
  selected: {
    bg: "bg-gradient-to-b from-blue-500 to-blue-700",
    border: "border-blue-300",
    shadow: "shadow-lg shadow-blue-300/40",
    ring: "ring-2 ring-blue-300/60",
  },
  occupied: {
    bg: "bg-gradient-to-b from-red-400 to-red-600",
    border: "border-red-300",
    shadow: "shadow-md",
    ring: "",
  },
  disabled: {
    bg: "bg-gradient-to-b from-gray-300 to-gray-500",
    border: "border-gray-200",
    shadow: "shadow-sm",
    ring: "",
  },
};

const ANIMATIONS = {
  fadeIn: "animate-in fade-in duration-300",
  slideIn: "animate-in slide-in-from-bottom-4 duration-500",
  scaleIn: "animate-in zoom-in-95 duration-200",
};

const PassengerPage: React.FC = () => {
  const { tripId } = useParams<{ tripId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const { addPassenger, loading, error } = useAddPassenger();
  const {
    data: seatMap,
    loading: seatsLoading,
    error: seatsError,
    fetchSeatMap,
  } = useSeatMap(tripId!);

  // State management
 const [form, setForm] = useState<AddPassengerData>({
   passengerName: "",
   seatId: null,
   boardingPoint: "",
   amount: 0,
 });

  const [validationErrors, setValidationErrors] = useState<ValidationErrors>(
    {}
  );
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize seat from URL query
  useEffect(() => {
    const seatIdFromQuery = new URLSearchParams(location.search).get("seatId");
    if (seatIdFromQuery) {
      setForm((prev) => ({ ...prev, seatId: Number(seatIdFromQuery) }));
    }
  }, [location.search]);

  // Fetch seat map on component mount
  useEffect(() => {
    if (tripId) {
      fetchSeatMap();
    }
  }, [tripId, fetchSeatMap]);

  // Form validation
  const validateForm = useCallback((): boolean => {
    const errors: ValidationErrors = {};

    if (!form.passengerName.trim()) {
      errors.passengerName = "اسم الراكب مطلوب";
    } else if (form.passengerName.trim().length < 2) {
      errors.passengerName = "اسم الراكب يجب أن يكون حرفين على الأقل";
    }

    if (!form.seatId) {
      errors.seatId = "يرجى اختيار مقعد";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  }, [form]);

  // Handle form input changes
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));

      // Clear validation error when user starts typing
      if (validationErrors[name as keyof ValidationErrors]) {
        setValidationErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    },
    [validationErrors]
  );

  // Handle seat selection
  const handleSeatSelect = useCallback((seatId: number) => {
    setForm((prev) => ({ ...prev, seatId }));
    setValidationErrors((prev) => ({ ...prev, seatId: undefined }));
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !tripId) return;

    setShowConfirmation(true);
  };

  // Handle confirmed submission
  const handleConfirmedSubmit = async () => {
    if (!tripId) return;

    setIsSubmitting(true);
    try {
      await addPassenger(tripId, form);

      // Success feedback with better UX
      const successNotification = document.createElement("div");
      successNotification.className =
        "fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 animate-in slide-in-from-top-4";
      successNotification.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
          </svg>
          <span>تم إنشاء الحجز بنجاح!</span>
        </div>
      `;
      document.body.appendChild(successNotification);

      setTimeout(() => {
        document.body.removeChild(successNotification);
        navigate(`/ops/tripDetails/${tripId}`);
      }, 2000);
    } catch (err) {
      console.error("Booking error:", err);
    } finally {
      setIsSubmitting(false);
      setShowConfirmation(false);
    }
  };

  // Get seat styling based on status
  const getSeatStyle = useCallback(
    (seat: SeatMapItem): SeatStyle => {
      const isSelected = form.seatId === seat.seatId;
      const isOccupied =
        seat.status === "reserved" || seat.status === "blocked";
      const isAvailable = seat.status === "available";

      let config = SEAT_STATUS_COLORS.disabled;

      if (isSelected) {
        config = SEAT_STATUS_COLORS.selected;
      } else if (isOccupied) {
        config = SEAT_STATUS_COLORS.occupied;
      } else if (isAvailable) {
        config = SEAT_STATUS_COLORS.available;
      }

      return {
        bg: config.bg,
        border: `${config.border} border-2`,
        shadow: config.shadow,
        text: "text-white",
        cursor:
          isAvailable || isSelected ? "cursor-pointer" : "cursor-not-allowed",
        scale: isSelected
          ? "scale-105"
          : isAvailable
          ? "hover:scale-105"
          : "scale-100",
        ring: config.ring,
      };
    },
    [form.seatId]
  );

  // Memoized seat component
  const renderSeat = useMemo(
    () => (seat: SeatMapItem) => {
      const style = getSeatStyle(seat);
      const isClickable =
        seat.status === "available" || form.seatId === seat.seatId;
      const seatNumber = seat.number ?? `${seat.row}-${seat.col}`;

      const getStatusText = () => {
        switch (seat.status) {
          case "available":
            return "متاح";
          case "reserved":
            return "محجوز";
          case "blocked":
            return "محجوب";
          default:
            return "غير متاح";
        }
      };

      return (
        <div
          key={seat.seatId}
          onClick={() => isClickable && handleSeatSelect(seat.seatId)}
          className={`
          relative w-14 h-14 flex flex-col items-center justify-center rounded-lg 
          font-bold transition-all duration-300 group
          ${style.bg} ${style.border} ${style.shadow} ${style.text} 
          ${style.cursor} ${style.scale} ${style.ring}
          focus:outline-none focus:ring-2 focus:ring-blue-300
        `}
          tabIndex={isClickable ? 0 : -1}
          role="button"
          aria-label={`المقعد ${seatNumber} - ${getStatusText()}`}
          aria-pressed={form.seatId === seat.seatId}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && isClickable) {
              e.preventDefault();
              handleSeatSelect(seat.seatId);
            }
          }}
        >
          <MdEventSeat className="text-lg" />
          <span className="text-[10px] font-bold mt-1">{seatNumber}</span>

          {/* Passenger name tooltip for occupied seats */}
          {(seat.status === "reserved" || seat.status === "blocked") &&
            seat.passengerName && (
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
                {seat.passengerName}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full w-0 h-0 border-l-3 border-r-3 border-b-3 border-transparent border-b-gray-900"></div>
              </div>
            )}

          {/* Selection indicator */}
          {form.seatId === seat.seatId && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center shadow-lg animate-in zoom-in-95 duration-200">
              <FaCheck className="text-white text-[10px]" />
            </div>
          )}

          {/* Available seat indicator */}
          {seat.status === "available" && form.seatId !== seat.seatId && (
            <div className="absolute inset-0 rounded-lg bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          )}
        </div>
      );
    },
    [getSeatStyle, form.seatId, handleSeatSelect]
  );

  // Render bus layout
const renderBusLayout = () => {
  if (!seatMap) return null;

  const { layout, seats } = seatMap;

  return (
    <div className={`mt-4 ${ANIMATIONS.slideIn}`}>
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl p-4 shadow-xl max-w-3xl mx-auto border border-slate-700">
        {/* Bus front section */}
        <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-slate-700 to-slate-800 rounded-xl p-3 border border-slate-600">
          <div className="flex flex-col items-center">
            <FaDoorOpen className="text-xl text-yellow-400 mb-1" />
            <span className="text-[10px] text-white">الباب</span>
          </div>

          <div className="flex items-center gap-2 bg-black/40 rounded-lg px-3 py-1 border border-yellow-400/20">
            <GiSteeringWheel className="text-2xl text-yellow-400" />
            <span className="text-white font-semibold text-sm">السائق</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-6 h-4 bg-green-400 rounded border-2 border-green-300 shadow-sm"></div>
            <span className="text-[10px] text-white mt-1">لوحة</span>
          </div>
        </div>

        {/* Seating area */}
        <div className="bg-gray-50 rounded-xl p-4 min-h-[450px] border-2 border-gray-200">
          <div className="flex flex-col gap-3 items-center">
            {/* Regular rows */}
            {Array.from({ length: layout.rows }).map((_, rowIndex) => {
              const rowSeats = seats.filter((s) => s.row === rowIndex + 1);
              const left = rowSeats.slice(0, layout.leftSeats);
              const right = rowSeats.slice(layout.leftSeats);

              return (
                <div
                  key={rowIndex}
                  className={`flex items-center justify-center gap-6 bg-white/60 rounded-lg p-2 w-full border border-gray-200 shadow-sm ${ANIMATIONS.fadeIn}`}
                  style={{ animationDelay: `${rowIndex * 50}ms` }}
                >
                  <div className="flex gap-2">{left.map(renderSeat)}</div>

                  <div className="flex flex-col items-center px-3">
                    <div className="w-14 h-1 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full"></div>
                    <span className="text-[10px] text-blue-600 font-semibold mt-1 mb-1">
                      ممر
                    </span>
                    <div className="w-14 h-1 bg-gradient-to-r from-blue-300 to-blue-500 rounded-full"></div>
                  </div>

                  <div className="flex gap-2">{right.map(renderSeat)}</div>
                </div>
              );
            })}

            {/* Back row */}
            <div className="flex gap-2 justify-center bg-white/70 rounded-lg p-3 mt-2 border border-gray-200 shadow-sm">
              {seats.filter((s) => s.row === layout.rows + 1).map(renderSeat)}
            </div>
          </div>

          {/* Legend */}
          <div className="mt-6 bg-white rounded-lg p-3 border border-gray-200 shadow-sm">
            <h4 className="text-center font-bold text-gray-700 mb-3 flex items-center justify-center gap-2">
              <FaInfoCircle className="text-blue-500" />
              دليل الألوان
            </h4>
            <div className="flex justify-center gap-4 flex-wrap">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-b from-emerald-400 to-emerald-600 rounded border-2 border-emerald-300 flex items-center justify-center shadow-sm">
                  <MdEventSeat className="text-white text-xs" />
                </div>
                <span className="text-[12px] text-gray-700 font-medium">
                  متاح
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-b from-blue-500 to-blue-700 rounded border-2 border-blue-300 flex items-center justify-center shadow-sm ring-2 ring-blue-300/60">
                  <MdEventSeat className="text-white text-xs" />
                </div>
                <span className="text-[12px] text-gray-700 font-medium">
                  مختار
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-b from-red-400 to-red-600 rounded border-2 border-red-300 flex items-center justify-center shadow-sm">
                  <MdEventSeat className="text-white text-xs" />
                </div>
                <span className="text-[12px] text-gray-700 font-medium">
                  محجوز/محجوب
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bus rear */}
        <div className="mt-4 bg-gradient-to-r from-slate-700 to-slate-800 rounded-xl p-2 border border-slate-600">
          <div className="flex justify-center items-center gap-3">
            <div className="w-5 h-5 bg-red-500 rounded-full shadow-lg animate-pulse"></div>
            <span className="text-white text-[12px] font-medium">
              أضواء خلفية
            </span>
            <div className="w-5 h-5 bg-red-500 rounded-full shadow-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className={`text-center mb-8 ${ANIMATIONS.fadeIn}`}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <FaTicketAlt className="text-3xl text-blue-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              إنشاء حجز جديد
            </h1>
            <div className="p-3 bg-blue-100 rounded-full">
              <FaBus className="text-3xl text-blue-600" />
            </div>
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            اختر مقعدك المفضل واملأ بياناتك لإتمام عملية الحجز بسهولة
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Booking form */}
          <div className={`xl:col-span-1 ${ANIMATIONS.slideIn}`}>
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 sticky top-6">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MdPersonAdd className="text-2xl text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">
                  بيانات الحجز
                </h2>
              </div>
              {/* Boarding point */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-500" />
                  مكان الصعود
                </label>
                <input
                  type="text"
                  name="boardingPoint"
                  value={form.boardingPoint}
                  onChange={handleChange}
                  className="w-full border-2 rounded-lg p-3 text-right transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-200
        border-gray-300 focus:border-blue-500"
                  placeholder="أدخل مكان الصعود"
                  required
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                  <FaTicketAlt className="text-blue-500" />
                  المبلغ
                </label>
                <input
                  type="number"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  className="w-full border-2 rounded-lg p-3 text-right transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-200
        border-gray-300 focus:border-blue-500"
                  placeholder="أدخل المبلغ"
                  required
                  min={0}
                />
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Passenger name */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <FaUser className="text-blue-500" />
                    اسم الراكب
                  </label>
                  <input
                    type="text"
                    name="passengerName"
                    value={form.passengerName}
                    onChange={handleChange}
                    className={`
        w-full border-2 rounded-lg p-3 text-right transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-200
        ${
          validationErrors.passengerName
            ? "border-red-500 focus:border-red-500"
            : "border-gray-300 focus:border-blue-500"
        }
      `}
                    placeholder="أدخل اسم الراكب"
                    required
                  />
                  {validationErrors.passengerName && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <FaExclamationTriangle />
                      {validationErrors.passengerName}
                    </p>
                  )}
                </div>

                {/* Selected seat */}
                <div>
                  <label className="block font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <MdEventSeat className="text-blue-500" />
                    المقعد المختار
                  </label>
                  <div
                    className={`
                    bg-gray-50 border-2 rounded-lg p-4 text-center transition-all duration-200
                    ${
                      validationErrors.seatId
                        ? "border-red-300"
                        : "border-gray-200"
                    }
                  `}
                  >
                    {form.seatId ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="p-2 bg-blue-100 rounded-full">
                          <MdEventSeat className="text-xl text-blue-600" />
                        </div>
                        <span className="text-xl font-bold text-blue-600">
                          المقعد رقم {form.seatId}
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-500 flex items-center justify-center gap-2">
                        <FaInfoCircle />
                        لم يتم اختيار مقعد بعد
                      </span>
                    )}
                  </div>
                  {validationErrors.seatId && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <FaExclamationTriangle />
                      {validationErrors.seatId}
                    </p>
                  )}
                </div>

                {/* Error message */}
                {error && (
                  <div
                    className={`bg-red-50 border-r-4 border-red-500 p-4 rounded-lg ${ANIMATIONS.scaleIn}`}
                  >
                    <div className="flex items-center gap-2">
                      <FaTimes className="text-red-500" />
                      <p className="text-red-700 text-right">{error}</p>
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading || isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-6 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading || isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      جاري إنشاء الحجز...
                    </>
                  ) : (
                    <>
                      <FaTicketAlt />
                      تأكيد الحجز
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Seat map */}
          <div
            className={`xl:col-span-2 ${ANIMATIONS.slideIn}`}
            style={{ animationDelay: "200ms" }}
          >
            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FaMapMarkerAlt className="text-2xl text-blue-600" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-800">
                    اختر مقعدك
                  </h2>
                </div>

                {/* Back button */}
                <button
                  onClick={() => navigate(-1)}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200 rounded-lg hover:bg-gray-100"
                >
                  <span>العودة</span>
                  <FaChevronLeft />
                </button>
              </div>

              {seatsLoading ? (
                <div className="text-center py-16">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
                  <FaBus className="text-6xl text-blue-300 mx-auto mb-4 animate-pulse" />
                  <p className="text-lg text-gray-600">جارٍ تحميل المقاعد...</p>
                </div>
              ) : seatsError ? (
                <div className="text-center py-16 bg-red-50 rounded-xl border border-red-200">
                  <FaExclamationTriangle className="text-4xl text-red-500 mx-auto mb-4" />
                  <p className="text-red-500 text-lg mb-2">
                    خطأ في تحميل المقاعد
                  </p>
                  <p className="text-red-400">{seatsError}</p>
                  <button
                    onClick={() => fetchSeatMap()}
                    className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors duration-200"
                  >
                    إعادة المحاولة
                  </button>
                </div>
              ) : seatMap ? (
                renderBusLayout()
              ) : (
                <div className="text-center py-16">
                  <FaBus className="text-6xl text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">لا توجد مقاعد متاحة</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation modal */}
      {showConfirmation && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
            <div className="text-center">
              <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
                <FaTicketAlt className="text-3xl text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                تأكيد الحجز
              </h3>
              <p className="text-gray-600 mb-6">
                هل أنت متأكد من إنشاء الحجز بالبيانات التالية؟
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-right">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-gray-700">اسم الراكب:</span>
                  <span className="text-gray-900">{form.passengerName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">المقعد:</span>
                  <span className="text-blue-600 font-bold">
                    رقم {form.seatId}
                  </span>
                </div>
              </div>

              <div className="flex gap-3 justify-center">
                <button
                  onClick={() => setShowConfirmation(false)}
                  className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  disabled={isSubmitting}
                >
                  إلغاء
                </button>
                <button
                  onClick={handleConfirmedSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      جاري الحجز...
                    </>
                  ) : (
                    <>
                      <FaCheck />
                      تأكيد
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility improvements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {form.seatId && `تم اختيار المقعد رقم ${form.seatId}`}
      </div>
    </div>
  );
};

export default PassengerPage;

