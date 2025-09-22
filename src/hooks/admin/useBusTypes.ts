// hooks/admin/useBusTypes.ts
import { useState, useCallback } from "react";
import {
  createBusType,
  listBusTypes,
  generateSeatMapGrid,
  listSeatsByBusType,
  toggleSeatStatus, // 🟢 استدعاء الخدمة الجديدة
} from "../../services/admin/busTypeService";
import type { BusType, Seat } from "../../type/types";

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}

// 🟢 إنشاء نوع باص
export const useCreateBusType = () => {
  const [response, setResponse] = useState<ApiResponse<BusType>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (data: { name: string; seatCount: number }) => {
      setResponse({ loading: true, error: null });
      try {
        const busType = await createBusType(data);
        setResponse({ data: busType, loading: false, error: null });
        return busType;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, createBusType: execute };
};

// 🟢 جلب قائمة الباصات
export const useListBusTypes = () => {
  const [response, setResponse] = useState<ApiResponse<BusType[]>>({
    loading: false,
    error: null,
  });

  const fetch = useCallback(async () => {
    setResponse({ loading: true, error: null });
    try {
      const busTypes = await listBusTypes();
      setResponse({ data: busTypes, loading: false, error: null });
      return busTypes;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, fetchBusTypes: fetch };
};

// 🟢 توليد المقاعد (باستخدام left/right/lastRowSeats)
export const useGenerateSeatMapGrid = () => {
  const [response, setResponse] = useState<ApiResponse<any>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (
      id: number,
      rows: number,
      leftSeats: number,
      rightSeats: number,
      lastRowSeats: number
    ) => {
      setResponse({ loading: true, error: null });
      try {
        const result = await generateSeatMapGrid(
          id,
          rows,
          leftSeats,
          rightSeats,
          lastRowSeats
        );
        setResponse({ data: result, loading: false, error: null });
        return result;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, generateSeatMapGrid: execute };
};

// 🟢 جلب المقاعد
export const useListSeatsByBusType = () => {
  const [response, setResponse] = useState<ApiResponse<Seat[]>>({
    loading: false,
    error: null,
  });

  const fetch = useCallback(async (busTypeId: number) => {
    setResponse({ loading: true, error: null });
    try {
      const seats = await listSeatsByBusType(busTypeId);
      setResponse({ data: seats, loading: false, error: null });
      return seats;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, fetchSeats: fetch };
};

// 🟢 تبديل حالة المقعد (available / blocked)
export const useToggleSeatStatus = () => {
  const [response, setResponse] = useState<ApiResponse<Seat>>({
    loading: false,
    error: null,
  });

  const execute = useCallback(
    async (seatId: number, status: "available" | "blocked") => {
      setResponse({ loading: true, error: null });
      try {
        const updatedSeat = await toggleSeatStatus(seatId, status);
        setResponse({ data: updatedSeat, loading: false, error: null });
        return updatedSeat;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, toggleSeat: execute };
};
