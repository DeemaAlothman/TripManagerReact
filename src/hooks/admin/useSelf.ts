import { useState, useCallback } from "react";
import {
  getMyProfile,
  updateMyProfile,
  changeMyPassword,
} from "../../services/admin/selfService";
import type { User } from "../../type/types";

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}

export const useMyProfile = () => {
  const [response, setResponse] = useState<ApiResponse<User>>({
    loading: false,
    error: null,
  });

  const fetchProfile = useCallback(async () => {
    setResponse({ loading: true, error: null });
    try {
      const me = await getMyProfile();
      setResponse({ data: me, loading: false, error: null });
      return me;
    } catch (err: any) {
      setResponse({ loading: false, error: err.message });
      throw err;
    }
  }, []);

  const updateProfile = useCallback(
    async (data: { name?: string; phone?: string }) => {
      try {
        const result = await updateMyProfile(data);
        setResponse({ data: result.user, loading: false, error: null });
        return result.user;
      } catch (err: any) {
        throw err;
      }
    },
    []
  );

  const changePassword = useCallback(
    async (data: { oldPassword: string; newPassword: string }) => {
      try {
        const result = await changeMyPassword(data);
        return result.message;
      } catch (err: any) {
        throw err;
      }
    },
    []
  );

  return { ...response, fetchProfile, updateProfile, changePassword };
};
