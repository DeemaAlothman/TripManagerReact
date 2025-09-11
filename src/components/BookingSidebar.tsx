import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, MapPin, Users, ChevronDown, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface BookingSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const BookingSidebar: React.FC<BookingSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
}) => {
  const location = useLocation();
  const [isTripsOpen, setIsTripsOpen] = useState(false);

  // ✅ استدعاء hook جوة المكوّن
  const { logout } = useAuth();

  const isActiveRoute = (path: string) => location.pathname.startsWith(path);

  return (
    <div
      className={`${
        isCollapsed ? "w-16" : "w-64"
      } h-screen bg-gradient-to-b from-white to-slate-100 text-slate-800 fixed right-0 transition-all duration-300 ease-in-out shadow-md border-l border-slate-200 flex flex-col`}
      dir="rtl"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        {!isCollapsed && (
          <h2 className="text-xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
            موظف الحجز
          </h2>
        )}
        <button
          onClick={() => onToggleCollapse(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors"
        >
          <ChevronRight
            className={`w-4 h-4 text-slate-600 transition-transform ${
              isCollapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-2 flex-1">
        <ul className="space-y-2">
          <li>
            <Link
              to="/booking/me"
              className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActiveRoute("/booking/me")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <User
                className={`w-5 h-5 ${
                  isActiveRoute("/booking/me")
                    ? "text-white"
                    : "text-slate-600 group-hover:text-emerald-600"
                }`}
              />
              {!isCollapsed && (
                <span className="mr-3 font-medium">الملف الشخصي</span>
              )}
            </Link>
          </li>
          {/* الرحلات مع dropdown */}
          <li>
            <button
              onClick={() => setIsTripsOpen(!isTripsOpen)}
              className={`flex w-full items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                isActiveRoute("/booking/trips")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <MapPin
                className={`w-5 h-5 ${
                  isActiveRoute("/booking/trips")
                    ? "text-white"
                    : "text-slate-600 group-hover:text-emerald-600"
                }`}
              />
              {!isCollapsed && (
                <>
                  <span
                    className={`mr-3 font-medium ${
                      isActiveRoute("/booking/trips")
                        ? "text-white"
                        : "text-slate-700 group-hover:text-emerald-600"
                    }`}
                  >
                    الرحلات
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 ml-auto transition-transform ${
                      isTripsOpen ? "rotate-180" : ""
                    }`}
                  />
                </>
              )}
            </button>

            {/* العناصر الفرعية */}
            {isTripsOpen && !isCollapsed && (
              <ul className="mt-2 pr-6 space-y-1">
                <li>
                  <Link
                    to="/booking/trips"
                    className={`block px-3 py-2 rounded-lg text-sm ${
                      location.pathname === "/booking/trips"
                        ? "bg-emerald-100 text-emerald-700 font-medium"
                        : "hover:bg-slate-100"
                    }`}
                  >
                    قائمة الرحلات
                  </Link>
                </li>
                <li>
                  <Link
                    to="/booking/trips/create"
                    className={`block px-3 py-2 rounded-lg text-sm ${
                      location.pathname === "/booking/trips/create"
                        ? "bg-emerald-100 text-emerald-700 font-medium"
                        : "hover:bg-slate-100"
                    }`}
                  >
                    إنشاء رحلة جديدة
                  </Link>
                </li>
              </ul>
            )}
          </li>

          {/* الحجوزات */}
          <li>
            <Link
              to="/booking/reservations"
              className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActiveRoute("/booking/reservations")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <Users
                className={`w-5 h-5 ${
                  isActiveRoute("/booking/reservations")
                    ? "text-white"
                    : "text-slate-600 group-hover:text-emerald-600"
                }`}
              />
              {!isCollapsed && (
                <span className="mr-3 font-medium">الحجوزات</span>
              )}
            </Link>
          </li>
        </ul>
      </nav>

      {/* زر تسجيل الخروج */}
      <div className="p-4 border-t border-slate-200">
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          {!isCollapsed && <span className="font-medium">تسجيل الخروج</span>}
        </button>
      </div>
    </div>
  );
};

export default BookingSidebar;
