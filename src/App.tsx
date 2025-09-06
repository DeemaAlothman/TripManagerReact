import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import AdminDashboard from "./pages/AdminDashboard";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import RefreshPage from "./pages/auth/RefreshPage";
import UsersPage from "./pages/admin/userspage"; // ✅ تأكد من اسم الملف UsersPage بحرف كبير
import "./index.css";
import BusTypesPage from "./pages/admin/BusTypesPage";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* صفحات عامة */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/refresh" element={<RefreshPage />} />

      {/* صفحات الأدمن كلها تحت AdminDashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />{" "}
            {/* ✅ هذا Layout فيه Sidebar + Header + Outlet */}
          </ProtectedRoute>
        }
      >
        {/* الصفحة الرئيسية للـ Dashboard */}
        <Route index element={<div>Welcome to Admin Dashboard</div>} />

        {/* صفحة المستخدمين */}
        <Route path="users" element={<UsersPage />} />
        <Route path="bus-types" element={<BusTypesPage />} />

        {/* تقدر تضيف صفحات ثانية هون */}
        {/* <Route path="trips" element={<TripsPage />} /> */}
        {/* <Route path="security-logs" element={<SecurityLogsPage />} /> */}
      </Route>

      {/* إعادة التوجيه للـ login كـ default */}
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { accessToken } = useAuth();
  return accessToken ? <>{children}</> : <Navigate to="/login" />;
};

export default App;
