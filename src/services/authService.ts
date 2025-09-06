import { apiRequest } from '../utils/api';
import type { User, AuthResponse, Credentials, PasswordChangeData } from '../type/types';

export async function signup(userData: Partial<User>): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/signup', 'POST', userData);
}

export async function login(credentials: Credentials): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/login', 'POST', credentials);
}

export async function refresh(refreshToken: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>('/auth/refresh', 'POST', { refreshToken });
}

export async function logout(refreshToken: string): Promise<void> {
  return apiRequest<void>('/auth/logout', 'POST', { refreshToken });
}

export async function getMyProfile(token: string): Promise<User> {
  return apiRequest<User>('/users/me', 'GET', null, token);
}

export async function updateMyProfile(data: Partial<User>, token: string): Promise<User> {
  return apiRequest<User>('/users/me', 'PATCH', data, token);
}

export async function changeMyPassword(passwordData: PasswordChangeData, token: string): Promise<void> {
  return apiRequest<void>('/users/me/change-password', 'POST', passwordData, token);
}