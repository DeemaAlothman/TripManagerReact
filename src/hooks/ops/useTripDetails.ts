import { useState, useCallback } from "react";
import type { Reservation } from "../../type/types";
import type {
  AddPassengerData,
  SeatMap,
  TripPaymentsSummary,
} from "../../services/ops/tripDetailsService";
import { generateReservationTicketService, getSeatMapService } from "../../services/ops/tripDetailsService";

import {
  getTripPassengersService,
  getTripPaymentsSummaryService,
  addPassengerService,
  generateTripReportService,
} from "../../services/ops/tripDetailsService";

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}

// ===== Hook لجلب الركاب =====
export const useTripPassengers = () => {
  const [response, setResponse] = useState<ApiResponse<Reservation[]>>({
    loading: false,
    error: null,
  });

  const fetchPassengers = useCallback(async (tripId: string) => {
    setResponse({ loading: true, error: null });
    try {
      const passengers = await getTripPassengersService(tripId);
      setResponse({ data: passengers, loading: false, error: null });
      return passengers;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, fetchPassengers };
};

// ===== Hook لملخص الدفعات =====
export const useTripPaymentsSummary = () => {
  const [response, setResponse] = useState<ApiResponse<TripPaymentsSummary>>({
    loading: false,
    error: null,
  });

  const fetchSummary = useCallback(async (tripId: string) => {
    setResponse({ loading: true, error: null });
    try {
      const summary = await getTripPaymentsSummaryService(tripId);
      setResponse({ data: summary, loading: false, error: null });
      return summary;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, fetchSummary };
};

// ===== Hook لإضافة راكب =====
export const useAddPassenger = () => {
  const [response, setResponse] = useState<ApiResponse<Reservation>>({
    loading: false,
    error: null,
  });

  const addPassenger = useCallback(
    async (tripId: string, data: AddPassengerData) => {
      setResponse({ loading: true, error: null });
      try {
        const passenger = await addPassengerService(tripId, data);
        setResponse({ data: passenger, loading: false, error: null });
        return passenger;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, addPassenger };
};

// ===== Hook لتوليد التقرير =====
export const useTripReport = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchReport = useCallback(async (tripId: string | number) => {
    setLoading(true);
    setError(null);
    try {
      const pdfBlob = await generateTripReportService(tripId);
      // إنشاء رابط تحميل للـ PDF
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `trip_${tripId}_report.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (err: any) {
      setError(err?.response?.data?.error ||  "Failed to generate report");
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, fetchReport };
};


export function useReservationTicket() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTicket = useCallback(
    async (tripId: string, reservationId: string) => {
      setLoading(true);
      setError(null);
      try {
        const pdfBlob = await generateReservationTicketService(
          tripId,
          reservationId
        );

        const url = window.URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `ticket_trip_${tripId}_res_${reservationId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      } catch (err: any) {
        setError(err.message || "فشل تحميل التذكرة");
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { fetchTicket, loading, error };
}

export const useSeatMap = (tripId: string) => {
  const [response, setResponse] = useState<ApiResponse<SeatMap>>({
    loading: false,
    error: null,
  });

  const fetchSeatMap = useCallback(async () => {
    setResponse({ loading: true, error: null });
    try {
      const seatMap = await getSeatMapService(tripId);
      setResponse({ data: seatMap, loading: false, error: null });
      return seatMap;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, [tripId]);

  return { ...response, fetchSeatMap };
};