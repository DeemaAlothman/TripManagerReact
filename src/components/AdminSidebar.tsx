import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  User,
  Users,
  Bus,
  MapPin,
  Shield,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext"; // 👈 استدعاء الـ Auth

interface AdminSidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth(); // 👈 جلب الدالة من context

  const menuItems = [
    { path: "/admin/me", label: "ملفي الشخصي", icon: User },
    { path: "/admin/users", label: "المستخدمون", icon: Users },
    {
      path: "/admin/bus-types",
      label: "أنواع الحافلات وخرائط المقاعد",
      icon: Bus,
    },
    { path: "/admin/trips", label: "الرحلات", icon: MapPin },
    { path: "/admin/security-logs", label: "سجلات الأمان", icon: Shield },
  ];

  const isActiveRoute = (path: string) => {
    return location.pathname === path;
  };

  const handleLogout = async () => {
    try {
      await logout(); // 👈 تنفيذ الخروج
      navigate("/login"); // 👈 إعادة التوجيه
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-16" : "w-64"
      } h-screen bg-gradient-to-b from-white to-slate-100 text-slate-800 fixed right-0 transition-all duration-300 ease-in-out shadow-md border-l border-slate-200`}
      dir="rtl"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h2 className="text-xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              لوحة الإدارة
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
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-2">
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
                    <>
                      <span
                        className={`mr-3 font-medium ${
                          isActive
                            ? "text-white"
                            : "text-slate-700 group-hover:text-emerald-600"
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <div className="absolute left-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute right-full mr-2 px-2 py-1 bg-white text-slate-800 border border-slate-200 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
                      {item.label}
                    </div>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Section */}
      <div className="absolute bottom-4 left-0 right-0 px-2">
        <div className="space-y-2">
          <button
            onClick={handleLogout} // 👈 ربط الزر
            className="w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-red-500 transition-colors group bg-slate-100"
          >
            <LogOut className="w-5 h-5 text-slate-600 group-hover:text-white" />
            {!isCollapsed && (
              <span className="mr-3 text-slate-700 group-hover:text-white">
                تسجيل الخروج
              </span>
            )}
            {isCollapsed && (
              <div className="absolute right-full mr-2 px-2 py-1 bg-white text-slate-800 border border-slate-200 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                تسجيل الخروج
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
