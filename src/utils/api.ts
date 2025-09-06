// src/utils/api.ts
import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// ✅ Interceptor لإضافة التوكين تلقائيًا
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ دالة موحّدة للطلبات
export async function apiRequest<T>(
  url: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  data?: any
): Promise<T> {
  const response = await api.request<T>({
    url,
    method,
    data,
  });
  return response.data;
}

export default api;
