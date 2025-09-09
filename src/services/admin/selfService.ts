import { apiRequest } from "../../utils/api";
import type { User } from "../../type/types";

// 🟢 جلب البروفايل
export async function getMyProfile() {
  return await apiRequest<User>("admin/me", "GET");
}

// 🟢 تعديل البروفايل
export async function updateMyProfile(data: { name?: string; phone?: string }) {
  return await apiRequest<{ message: string; user: User }>(
    "admin/me",
    "PATCH",
    data
  );
}

// 🟢 تغيير كلمة السر
export async function changeMyPassword(data: {
  oldPassword: string;
  newPassword: string;
}) {
  return await apiRequest<{ message: string }>(
    "admin/me/change-password",
    "POST",
    data
  );
}
