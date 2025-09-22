// src/context/AuthContext.tsx
import React, { createContext, useState, useContext, useEffect } from "react";
import type { ReactNode } from "react";
import axios from "axios";
import { logout as logoutService } from "../services/authService"; // ✅ دالة الباك

interface User {
  id: string;
  name: string;
  role: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  login: (name: string, password: string) => Promise<void>; // ✅ صار name
  signup: (
    name: string,
    phone: string,
    role: string,
    password: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(
    localStorage.getItem("accessToken")
  );
  const [refreshToken, setRefreshToken] = useState<string | null>(
    localStorage.getItem("refreshToken")
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ✅ تحميل بيانات اليوزر من localStorage عند البداية
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (err) {
      console.error("Failed to parse user from localStorage", err);
      localStorage.removeItem("user");
    }
  }, []);

  // ===== Login =====
  const login = async (name: string, password: string) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        {
          name, // ✅ صار يرسل name بدل phone
          password,
        }
      );

      const loggedUser: User = {
        id: response.data.user.id,
        name: response.data.user.name,
        role: response.data.role,
        phone: response.data.user.phone,
      };

      setUser(loggedUser);
      setAccessToken(response.data.accessToken);
      setRefreshToken(response.data.refreshToken);

      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      localStorage.setItem("user", JSON.stringify(loggedUser));

      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
    } finally {
      setLoading(false);
    }
  };

  // ===== Signup =====
  const signup = async (
    name: string,
    phone: string,
    role: string,
    password: string
  ) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/signup",
        { name, phone, role, password }
      );
      const newUser: User = {
        id: response.data.user.id,
        name: response.data.user.name,
        role: response.data.user.role,
        phone: response.data.user.phone,
      };
      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  // ===== Logout =====
  const logoutUser = async () => {
    setLoading(true);
    try {
      if (refreshToken) {
        await logoutService(refreshToken); // ✅ استدعاء الباك
      }
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);

      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");

      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Logout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        refreshToken,
        login,
        signup,
        logout: logoutUser,
        loading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
