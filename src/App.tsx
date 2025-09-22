import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";

// ===== صفحات عامة =====
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import RefreshPage from "./pages/auth/RefreshPage";
import "./index.css";

import TripDetailPage from "./pages/booking/TripDetailPage";
// ===== صفحات الأدمن =====
import AdminDashboard from "./pages/AdminDashboard";
import UsersPage from "./pages/admin/userspage";
import BusTypesPage from "./pages/admin/BusTypesPage";
import MyProfilePage from "./pages/admin/MyProfilePage";
import TripsPage from "./pages/admin/TripsPage";
import DashboardHome from "./pages/DashboardHome";
import SecurityLogsPage from "./pages/admin/SecurityLogsPage";
import SecurityLogDetailPage from "./pages/admin/SecurityLogDetailPage";

// ===== صفحات موظف الحجز =====
import BookingDashboard from "./pages/booking/BookingDashboard";
// لاحقاً رح تنشئي صفحات فرعية للحجز
import BookingTripsPage from "./pages/booking/BookingTripsPage";
import BookingHome from "./pages/BookingHome";
import BookingTripEditPage from "./pages/booking/BookingTripEditPage";
import BookingTripCreatePage from "./pages/booking/BookingTripCreatePage";
import BookingReservationCreatePage from "./pages/booking/BookingReservationCreatePage";
import BookingReservationsPage from "./pages/booking/BookingReservationsPage";
import BookingReservationEditPage from "./pages/booking/BookingReservationEditPage";
import OpsDashboard from "./pages/ops/OpsDashboard";
import OpsHome from "./pages/OpsHome";
import OpsCreateTripPage from "./pages/ops/OpsCreateTripPage";
import OpsTripsPage from "./pages/ops/OpsTripPage";
import OpsEditTripPage from "./pages/ops/OpsEditTripPage";
import SecurityHome from "./pages/SecurityHome";
import SecurityDashboard from "./pages/security/SecurityDashboard";
import SecurityCreateLogPage from "./pages/security/SecurityCreateLogPage";

import PassengerPage from "./pages/ops/PassengerPage";
import OpsTripDetailsPage from "./pages/ops/OpsTripDetailsPage";
import SecurityLogsTestPage from "./pages/security/SecurityLogsPage";
import SecurityEditLogPage from "./pages/security/SecurityEditLogPage";
import ProfilePage from "./pages/ProfilePage";
import AdminTripDetailPage from "./pages/admin/TripDetailPage";

// import BookingSeatMapPage from "./pages/booking/BookingSeatMapPage";
// import BookingCustomersPage from "./pages/booking/BookingCustomersPage";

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

      {/* ====== لوحة الأدمن ====== */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      >
        {/* الصفحة الرئيسية */}
        <Route index element={<DashboardHome />} />

        {/* الصفحات الداخلية */}
        <Route path="me" element={<MyProfilePage />} />
        <Route path="users" element={<UsersPage />} />
        <Route path="bus-types" element={<BusTypesPage />} />
        <Route path="trips" element={<TripsPage />} />
        <Route path="trips/:tripId" element={<AdminTripDetailPage />} />
        <Route path="security-logs" element={<SecurityLogsPage />} />
        <Route path="security-logs/:id" element={<SecurityLogDetailPage />} />
      </Route>

      <Route
        path="/booking"
        element={
          <ProtectedRoute>
            <BookingDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<BookingHome />} />
        <Route path="me" element={<ProfilePage />} />
        <Route path="trips" element={<BookingTripsPage />} />
        <Route path="trips/create" element={<BookingTripCreatePage />} />
        <Route path="trips/:tripId" element={<TripDetailPage />} />
        <Route path="trips/:tripId/edit" element={<BookingTripEditPage />} />
        <Route
          path="trips/:tripId/reservations/create"
          element={<BookingReservationCreatePage />}
        />

        <Route path="reservations" element={<BookingReservationsPage />} />
        <Route
          path="reservations/:id/edit"
          element={<BookingReservationEditPage />}
        />

        {/* لاحقاً */}
        {/* <Route path="seats" element={<BookingSeatMapPage />} /> */}
        {/* <Route path="passengers" element={<BookingPassengersPage />} /> */}
      </Route>

      <Route
        path="/ops"
        element={
          <ProtectedRoute>
            <OpsDashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<OpsHome />} />
        <Route path="me" element={<ProfilePage />} />
        <Route path="trips" element={<OpsTripsPage />} />
        <Route path="trips/create" element={<OpsCreateTripPage />} />
        <Route path="trips/:tripId/edit" element={<OpsEditTripPage />} />
        {/* ✅ صفحة التفاصيل الجديدة */}
        <Route path="tripDetails/:tripId" element={<OpsTripDetailsPage />} />
        <Route path="Passenger/:tripId" element={<PassengerPage />} />
      </Route>
      <Route
        path="/security"
        element={
          <ProtectedRoute>
            <SecurityDashboard />
          </ProtectedRoute>
        }
      >
        {/* الصفحة الرئيسية */}
        <Route index element={<SecurityHome />} />
        {/* السجلات */}
        <Route path="me" element={<ProfilePage />} />
        <Route path="logs" element={<SecurityLogsTestPage />} />
        <Route path="logs/create" element={<SecurityCreateLogPage />} />
        <Route path="logs/:id/edit" element={<SecurityEditLogPage />} />{" "}
        {/* ✅ جديد */}
      </Route>
      {/* ====== Default ====== */}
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
