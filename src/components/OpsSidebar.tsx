import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  MapPin,
  Users,
  UserPlus,
  FileText,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface OpsSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const OpsSidebar: React.FC<OpsSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
}) => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { path: "/ops/trips", label: "الرحلات", icon: MapPin },
    // { path: "/ops/passengers", label: "الركاب", icon: Users },
    // { path: "/ops/add-passenger", label: "إضافة راكب", icon: UserPlus },
    // { path: "/ops/reports", label: "التقارير", icon: FileText },
  ];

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
          <h2 className="text-xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
            لوحة العمليات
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
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = isActiveRoute(item.path);

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
                    isActive
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                      : "hover:bg-slate-200"
                  }`}
                >
                  <IconComponent
                    className={`w-5 h-5 ${
                      isActive
                        ? "text-white"
                        : "text-slate-600 group-hover:text-emerald-600"
                    }`}
                  />

                  {!isCollapsed && (
                    <span
                      className={`mr-3 font-medium ${
                        isActive
                          ? "text-white"
                          : "text-slate-700 group-hover:text-emerald-600"
                      }`}
                    >
                      {item.label}
                    </span>
                  )}

                  {/* Tooltip عند الطي */}
                  {isCollapsed && (
                    <div className="absolute right-full mr-2 px-2 py-1 bg-white text-slate-800 border border-slate-200 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity shadow-md whitespace-nowrap">
                      {item.label}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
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

export default OpsSidebar;
