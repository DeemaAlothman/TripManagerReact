// src/hooks/admin/useUserService.ts

import { useState, useCallback } from "react";
import type { User, UserRole } from "../../type/types";
import {
  createUser,
  listUsers,
  getUser,
  updateUser,
  resetPassword,
  deleteUserApi,
} from "../../services/admin/userService";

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

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}

// ✅ Hook لإنشاء مستخدم
export const useCreateUser = () => {
  const [response, setResponse] = useState<ApiResponse<User>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(async (data: CreateUserData) => {
    setResponse({ loading: true, error: null });
    try {
      const result = await createUser(data);
      setResponse({ data: result.user, loading: false, error: null });
      return result;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, createUser: execute };
};



// hook
export const useDeleteUser = () => {
  const [response, setResponse] = useState<ApiResponse<{ message: string }>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(async (id: string) => {
    setResponse({ loading: true, error: null });
    try {
      const result = await deleteUserApi(id);
      setResponse({ data: result, loading: false, error: null });
      return result;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, deleteUser: execute };
};

// ✅ Hook لجلب قائمة المستخدمين
export const useListUsers = () => {
  const [response, setResponse] = useState<ApiResponse<ListUsersResponse>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (params: ListUsersParams, retryCount = 0) => {
      setResponse({ loading: true, error: null });
      try {
        const result = await listUsers(params);
        setResponse({ data: result, loading: false, error: null });
        return result;
      } catch (error: any) {
        if (retryCount < 1) {
          // إعادة المحاولة مرة واحدة
          return execute(params, retryCount + 1);
        }
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, listUsers: execute };
};

// ✅ Hook لجلب مستخدم معين
export const useGetUser = () => {
  const [response, setResponse] = useState<ApiResponse<User>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(async (id: string, retryCount = 0) => {
    setResponse({ loading: true, error: null });
    try {
      const result = await getUser(id);
      setResponse({ data: result, loading: false, error: null });
      return result;
    } catch (error: any) {
      if (retryCount < 1) {
        return execute(id, retryCount + 1);
      }
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, getUser: execute };
};

// ✅ Hook لتحديث مستخدم
export const useUpdateUser = () => {
  const [response, setResponse] = useState<ApiResponse<User>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (id: string, data: UpdateUserData, retryCount = 0) => {
      setResponse({ loading: true, error: null });
      try {
        const result = await updateUser(id, data);
        setResponse({ data: result.user, loading: false, error: null });
        return result;
      } catch (error: any) {
        if (retryCount < 1) {
          return execute(id, data, retryCount + 1);
        }
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, updateUser: execute };
};

// ✅ Hook لإعادة تعيين كلمة المرور
export const useResetPassword = () => {
  const [response, setResponse] = useState<ApiResponse<null>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (id: string, newPassword: string, retryCount = 0) => {
      setResponse({ loading: true, error: null });
      try {
        const result = await resetPassword(id, newPassword);
        setResponse({ loading: false, error: null });
        return result;
      } catch (error: any) {
        if (retryCount < 1) {
          return execute(id, newPassword, retryCount + 1);
        }
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, resetPassword: execute };
};
