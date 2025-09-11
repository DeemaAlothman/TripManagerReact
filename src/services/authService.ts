// src/services/authService.ts
import { apiRequest } from "../utils/api";
import type {
  User,
  AuthResponse,
  Credentials,
  PasswordChangeData,
} from "../type/types";

export async function signup(userData: Partial<User>): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/signup", "POST", userData);
}

export async function login(credentials: Credentials): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/login", "POST", credentials);
}

export async function refresh(refreshToken: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/auth/refresh", "POST", { refreshToken });
}

export async function logout(refreshToken: string): Promise<void> {
  return apiRequest<void>("/auth/logout", "POST", { refreshToken });
}

// 🟢 بدون تمرير token كـ argument
export async function getMyProfile(): Promise<User> {
  return apiRequest<User>("/users/me", "GET");
}

export async function updateMyProfile(data: Partial<User>): Promise<User> {
  return apiRequest<User>("/users/me", "PATCH", data);
}




export async function changeMyPassword(
  passwordData: PasswordChangeData
): Promise<void> {
  return apiRequest<void>("/users/me/change-password", "POST", passwordData);
}

