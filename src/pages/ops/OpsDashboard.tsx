import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import OpsSidebar from "../../components/OpsSidebar";

const OpsDashboard: React.FC = () => {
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
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-800">
                لوحة العمليات
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                مرحبًا بك، يمكنك إدارة الرحلات والركاب والتقارير
              </p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">ع</span>
              </div>
            </div>
          </div>
        </header>

        {/* مكان عرض الصفحات */}
        <div className="p-6 max-w-7xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[calc(100vh-12rem)] overflow-hidden">
            <div className="p-6">
              <Outlet />
            </div>
          </div>
        </div>
      </main>

      <OpsSidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={setIsSidebarCollapsed}
      />
    </div>
  );
};

export default OpsDashboard;
