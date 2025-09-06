import React from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";

const AdminLayout: React.FC = () => {
  return (
    <div className="flex">
      {/* Sidebar ثابت */}
      <AdminSidebar />

      {/* المساحة الخاصة بالمحتوى */}
      <div className="ml-64 flex-1 p-4">
        <Outlet />
      </div>
    </div>
  );
};

export default AdminLayout;
