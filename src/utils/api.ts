import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// ✅ Interceptor لإضافة التوكين تلقائيًا مع كل طلب
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Interceptor لمعالجة أخطاء 401 وتجديد التوكن
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // إذا أخدنا 401 وما جربنا الريفريش قبل
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No refresh token found");

        // اطلب توكن جديد من الباك
        const res = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        const newAccessToken = res.data.accessToken;

        // خزنه بالـ localStorage
        localStorage.setItem("accessToken", newAccessToken);

        // حدث الهيدر تبع الطلب الأصلي
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;

        // رجع نفذ الطلب الأصلي
        return api(originalRequest);
      } catch (err) {
        // إذا فشل، اعمل logout
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        window.location.href = "/login"; // رجّع المستخدم على صفحة الدخول
      }
    }

    return Promise.reject(error);
  }
);

// ✅ دالة موحّدة للطلبات
export async function apiRequest<T>(
  url: string,
  method: "GET" | "POST" | "PATCH" | "DELETE",
  data?: any
): Promise<T> {
  const response = await api.request<T>({ url, method, data });
  return response.data;
}

export default api;
