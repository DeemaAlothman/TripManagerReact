import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Phone, Lock } from "lucide-react";

const UserRole = {
  Admin: "admin",
  Booking: "booking",
  Security: "security",
  Ops: "ops",
} as const;

const LoginPage: React.FC = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const { login, loading, error, user } = useAuth();
  const navigate = useNavigate();

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   await login(phone, password);
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // مسح أي توكن قديم
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");

    await login(phone, password);
  };
  // استخدام useEffect لمراقبة تغير user
  useEffect(() => {
    if (user) {
      switch (user.role) {
        case UserRole.Admin:
          navigate("/admin");
          break;
        case UserRole.Ops:
          navigate("/ops");
          break;
        case UserRole.Security:
          navigate("/security");
          break;
        case UserRole.Booking:
          navigate("/booking");
          break;
        default:
          navigate("/");
      }
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-gradient-to-r from-green-500 to-teal-500 transform transition duration-300 hover:shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-emerald-700 mb-6 text-center tracking-wide">
          Login
        </h2>

        {error && (
          <p className="text-red-500 text-center mb-4 font-medium">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Phone
            </label>
            <div className="relative mt-1">
              <Phone
                className="absolute left-3 top-3 text-emerald-500"
                size={20}
              />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-12 pr-3 py-2.5 border border-emerald-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-colors"
                placeholder="Enter your phone"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <Lock
                className="absolute left-3 top-3 text-emerald-500"
                size={20}
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-3 py-2.5 border border-emerald-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-colors"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg shadow-md hover:from-green-600 hover:to-emerald-700 focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all disabled:opacity-75 disabled:cursor-not-allowed"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don’t have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            className="text-emerald-600 hover:text-emerald-700 font-medium cursor-pointer transition-colors"
          >
            Create one here
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
