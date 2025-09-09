import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import BookingSidebar from "../../components/BookingSidebar";

const BookingDashboard: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div
      className="flex min-h-screen bg-gradient-to-br from-slate-50 to-slate-100"
      dir="rtl"
    >
      <main
        className={`${
          isSidebarCollapsed ? "mr-16" : "mr-64"
        } flex-1 transition-all duration-300 ease-in-out`}
      >
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-800">
                موظف الحجز
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                مرحبًا بك، يمكنك إدارة الحجوزات والرحلات
              </p>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[calc(100vh-12rem)] overflow-hidden">
              <div className="p-6">
                {/* 👇 هون تنعرض فقط الصفحات الداخلية */}
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </main>

      <BookingSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={setIsSidebarCollapsed}
      />
    </div>
  );
};

export default BookingDashboard;
