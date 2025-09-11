import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import { useAuth } from "../context/AuthContext"; // 👈 استدعاء الـ Auth

const AdminDashboard: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const { user } = useAuth(); // 👈 جلب بيانات المستخدم

  // لو في اسم مستخدم ناخد أول حرف، وإذا ما في نرجع للحرف الافتراضي
  const userInitial = user?.name ? user.name.charAt(0) : "؟";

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
        {/* Top Header Bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-800">
                لوحة التحكم
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                مرحبًا بك مجددًا، {user?.name || "مستخدم"} 👋
              </p>
            </div>

            {/* Avatar */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-medium">
                    {userInitial}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="p-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[calc(100vh-12rem)] overflow-hidden">
              <div className="p-6">
                {/* 👇 هون ينعرض محتوى الصفحات الداخلية فقط */}
                <Outlet />
              </div>
            </div>
          </div>
        </div>
      </main>

      <AdminSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={setIsSidebarCollapsed}
      />
    </div>
  );
};

export default AdminDashboard;
