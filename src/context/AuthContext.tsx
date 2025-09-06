import React, { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
import axios from "axios";

interface AuthContextType {
  user: any;
  accessToken: string | null;
  refreshToken: string | null;
  login: (phone: string, password: string) => Promise<void>;
  signup: (
    name: string,
    phone: string,
    role: string,
    password: string
  ) => Promise<void>;
  refresh: () => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [accessToken, setAccessToken] = useState<string | null>(
    localStorage.getItem("accessToken")
  );
  const [refreshToken, setRefreshToken] = useState<string | null>(
    localStorage.getItem("refreshToken")
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (phone: string, password: string) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        { phone, password }
      );
      setUser(response.data.user);
      setAccessToken(response.data.accessToken);
      setRefreshToken(response.data.refreshToken);
      localStorage.setItem("accessToken", response.data.accessToken);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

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
      setUser(response.data.user);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const refresh = async () => {
    setLoading(true);
    try {
      if (!refreshToken) throw new Error("No refresh token");
      const response = await axios.post(
        "http://localhost:3000/api/auth/refresh",
        { refreshToken }
      );
      setAccessToken(response.data.accessToken);
      localStorage.setItem("accessToken", response.data.accessToken);
      setError(null);
    } catch (err: any) {
      setError(err.response?.data?.message || "Refresh failed");
      logout();
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (refreshToken) {
        await axios.post("http://localhost:3000/api/auth/logout", {
          refreshToken,
        });
      }
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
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
        refresh,
        logout,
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
