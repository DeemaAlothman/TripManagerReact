// src/services/admin/userService.ts
import { apiRequest } from "../../utils/api";
import type { User, UserRole } from "../../type/types";

interface CreateUserData {
  name: string;
  phone?: string;
  role: UserRole;
  password: string;
}

interface UpdateUserData {
  name?: string;
  phone?: string;
  role?: UserRole;
}

interface ListUsersParams {
  q?: string;
  role?: UserRole;
  page?: number;
  pageSize?: number;
}

interface ListUsersResponse {
  total: number;
  page: number;
  pageSize: number;
  items: User[];
}

// ✅ إنشاء مستخدم
export async function createUser(data: CreateUserData) {
  try {
    const result = await apiRequest<{ user: User; message: string }>(
      "admin/users",
      "POST",
      data
    );
    return result;
  } catch (error: any) {
    throw new Error(
      error.message || "فشل إنشاء المستخدم: تحقق من البيانات المدخلة"
    );
  }
}
// API function
export async function deleteUserApi(id: string) {
  try {
    const result = await apiRequest<{ message: string }>(
      `admin/users/${id}`,
      "DELETE"
    );
    return result;
  } catch (error: any) {
    if (error.response?.data?.message) {
      throw new Error(error.response.data.message); // نعرض رسالة السيرفر
    }
    throw new Error(error.message || "فشل حذف المستخدم");
  }
}

// ✅ جلب قائمة المستخدمين
export async function listUsers(params: ListUsersParams) {
  try {
    const query = new URLSearchParams();
    if (params.q) query.append("q", params.q);
    if (params.role) query.append("role", params.role);
    if (params.page) query.append("page", params.page.toString());
    if (params.pageSize) query.append("pageSize", params.pageSize.toString());

    const result = await apiRequest<ListUsersResponse>(
      `admin/users?${query.toString()}`,
      "GET"
    );
    return result;
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب قائمة المستخدمين");
  }
}

// ✅ جلب مستخدم واحد
export async function getUser(id: string) {
  try {
    const result = await apiRequest<User>(`/users/${id}`, "GET");
    return result;
  } catch (error: any) {
    throw new Error(error.message || "فشل جلب بيانات المستخدم");
  }
}

// ✅ تحديث مستخدم
export async function updateUser(id: string, data: UpdateUserData) {
  try {
    const result = await apiRequest<{ user: User; message: string }>(
      `admin/users/${id}`,
      "PATCH",
      data
    );
    return result;
  } catch (error: any) {
    throw new Error(error.message || "فشل تحديث المستخدم");
  }
}

// ✅ إعادة تعيين كلمة مرور
export async function resetPassword(id: string, newPassword: string) {
  try {
    const result = await apiRequest<{ message: string }>(
      `admin/users/${id}/reset-password`,
      "PATCH",
      { newPassword }
    );
    return result;
  } catch (error: any) {
    throw new Error(error.message || "فشل إعادة تعيين كلمة المرور");
  }
}
