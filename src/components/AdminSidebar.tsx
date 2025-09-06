import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  User,
  Users,
  Bus,
  MapPin,
  Shield,
  ChevronRight,
  LogOut,
} from "lucide-react";

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { path: "/admin/me", label: "My Profile", icon: User },
    { path: "/admin/users", label: "Users", icon: Users },
    { path: "/admin/bus-types", label: "Bus Types & Seat Maps", icon: Bus },
    { path: "/admin/trips", label: "Trips", icon: MapPin },
    { path: "/admin/security-logs", label: "Security Logs", icon: Shield },
  ];

  const isActiveRoute = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div
      className={`${
        isCollapsed ? "w-16" : "w-64"
      } h-screen bg-gradient-to-b from-white to-slate-100 text-slate-800 fixed transition-all duration-300 ease-in-out shadow-md border-r border-slate-200`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h2 className="text-xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
              Admin Panel
            </h2>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg hover:bg-slate-200 transition-colors"
          >
            <ChevronRight
              className={`w-4 h-4 text-slate-600 transition-transform ${
                isCollapsed ? "" : "rotate-180"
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
                        className={`ml-3 font-medium ${
                          isActive
                            ? "text-white"
                            : "text-slate-700 group-hover:text-emerald-600"
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <div className="absolute right-2">
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-white text-slate-800 border border-slate-200 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-md">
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
          <button className="w-full flex items-center px-3 py-2.5 rounded-lg hover:bg-red-500 transition-colors group bg-slate-100">
            <LogOut className="w-5 h-5 text-slate-600 group-hover:text-white" />
            {!isCollapsed && (
              <span className="ml-3 text-slate-700 group-hover:text-white">
                Logout
              </span>
            )}
            {isCollapsed && (
              <div className="absolute left-full ml-2 px-2 py-1 bg-white text-slate-800 border border-slate-200 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
                Logout
              </div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
