// src/hooks/useAuth.ts
import { useState } from "react";
import {
  signup,
  login,
  refresh,
  logout,
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
} from "../services/authService";
import type {
  User,
  AuthResponse,
  Credentials,
  PasswordChangeData,
} from "../type/types";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const signupUser = async (userData: Partial<User>) => {
    setLoading(true);
    try {
      const response: AuthResponse = await signup(userData);
      setUser(response.user);
      setAccessToken(response.accessToken);
      setRefreshToken(response.refreshToken);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const loginUser = async (credentials: Credentials) => {
    setLoading(true);
    try {
      const response: AuthResponse = await login(credentials);
      setUser(response.user);
      setAccessToken(response.accessToken);
      setRefreshToken(response.refreshToken);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const refreshAccessToken = async () => {
    setLoading(true);
    try {
      const response: AuthResponse = await refresh(refreshToken!);
      setAccessToken(response.accessToken);
      setRefreshToken(response.refreshToken);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    setLoading(true);
    try {
      if (refreshToken) {
        await logout(refreshToken);
      }
      setUser(null);
      setAccessToken(null);
      setRefreshToken(null);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

const fetchProfile = async () => {
  setLoading(true);
  try {
    const profile: User = await getMyProfile();
    setUser(profile);
    setLoading(false);
  } catch (err: any) {
    setError(err.message);
    setLoading(false);
  }
};

const updateProfile = async (data: Partial<User>) => {
  setLoading(true);
  try {
    const updatedProfile: User = await updateMyProfile(data);
    setUser(updatedProfile);
    setLoading(false);
    return updatedProfile;
  } catch (err: any) {
    setLoading(false);
    throw err; // 🛑 خلي الـ ProfilePage يعرف الخطأ
  }
};


const changePassword = async (passwordData: PasswordChangeData) => {
  setLoading(true);
  try {
    await changeMyPassword(passwordData);
    setLoading(false);
  } catch (err: any) {
    setError(err.message);
    setLoading(false);
    throw err;
  }
};

  return {
    user,
    accessToken,
    refreshToken,
    loading,
    error,
    signupUser,
    loginUser,
    refreshAccessToken,
    logoutUser,
    fetchProfile,
    updateProfile,
    changePassword,
  };
}
