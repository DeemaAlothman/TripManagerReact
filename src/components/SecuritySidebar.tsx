import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Shield, PlusCircle, LogOut, ChevronRight, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface SecuritySidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (value: boolean | ((prev: boolean) => boolean)) => void;
}

const SecuritySidebar: React.FC<SecuritySidebarProps> = ({
  isCollapsed,
  onToggleCollapse,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // ✅ دوال تحديد التلوين بدقة
  const isActive = (path: string) => location.pathname === path;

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
            موظف الأمنية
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
              to="/security/me"
              className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive("/security/me")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <User className="w-5 h-5" />
              {!isCollapsed && (
                <span className="mr-3 font-medium">ملفي الشخصي</span>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/security/logs"
              className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive("/security/logs")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <Shield className="w-5 h-5" />
              {!isCollapsed && (
                <span className="mr-3 font-medium">السجلات الأمنية</span>
              )}
            </Link>
          </li>
          <li>
            <Link
              to="/security/logs/create"
              className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive("/security/logs/create")
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-md"
                  : "hover:bg-slate-200"
              }`}
            >
              <PlusCircle className="w-5 h-5" />
              {!isCollapsed && (
                <span className="mr-3 font-medium">إنشاء سجل جديد</span>
              )}
            </Link>
          </li>
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-200">
        <button
          onClick={handleLogout}
          className="flex items-center w-full px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <LogOut className="w-5 h-5 mr-3" />
          {!isCollapsed && <span className="font-medium">تسجيل الخروج</span>}
        </button>
      </div>
    </div>
  );
};

export default SecuritySidebar;
