import { useState, useCallback, useEffect } from "react";
import type { Trip } from "../../type/types";
import {
  createTripService,
  updateTripService,
  deleteTripService,
  getAllTripsService,
  getTripService,
} from "../../services/ops/OpstripService";

interface ApiResponse<T> {
  data?: T;
  loading: boolean;
  error: string | null;
}
import { fetchTripReservations } from "../../services/ops/OpstripService";
import type { Reservation } from "../../type/types";

export const useTripReservations = (tripId: string) => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReservations = useCallback(async () => {
    if (!tripId) return;
    setLoading(true);
    try {
      const data = await fetchTripReservations(tripId);
      setReservations(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  useEffect(() => {
    loadReservations();
  }, [loadReservations]);

  return { reservations, loading, error, loadReservations };
};

export const useCreateTrip = () => {
  const [response, setResponse] = useState<ApiResponse<Trip>>({
    loading: false,
    error: null,
  });

  const createTrip = useCallback(
    async (data: Parameters<typeof createTripService>[0]) => {
      setResponse({ loading: true, error: null });
      try {
        const trip = await createTripService(data);
        setResponse({ data: trip, loading: false, error: null });
        return trip;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, createTrip };
};

export const useUpdateTrip = () => {
  const [response, setResponse] = useState<ApiResponse<Trip>>({
    loading: false,
    error: null,
  });

  const updateTrip = useCallback(
    async (tripId: string, data: Parameters<typeof updateTripService>[1]) => {
      setResponse({ loading: true, error: null });
      try {
        const trip = await updateTripService(tripId, data);
        setResponse({ data: trip, loading: false, error: null });
        return trip;
      } catch (error: any) {
        setResponse({ loading: false, error: error.message });
        throw error;
      }
    },
    []
  );

  return { ...response, updateTrip };
};

export const useDeleteTrip = () => {
  const [response, setResponse] = useState<ApiResponse<string>>({
    loading: false,
    error: null,
  });

  const deleteTrip = useCallback(async (tripId: string) => {
    setResponse({ loading: true, error: null });
    try {
      const message = await deleteTripService(tripId);
      setResponse({ data: message, loading: false, error: null });
      return message;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, deleteTrip };
};
// 🟢 جلب رحلة واحدة
export const useGetTrip = () => {
  const [response, setResponse] = useState<ApiResponse<Trip>>({
    loading: false,
    error: null,
  });

  const fetchTrip = useCallback(async (tripId: string) => {
    setResponse({ loading: true, error: null });
    try {
      const trip = await getTripService(tripId);
      setResponse({ data: trip, loading: false, error: null });
      return trip;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  return { ...response, fetchTrip };
};

// 🟢 جلب كل الرحلات
export const useGetTrips = () => {
  const [response, setResponse] = useState<ApiResponse<Trip[]>>({
    loading: false,
    error: null,
  });

  const fetchTrips = useCallback(async () => {
    setResponse({ loading: true, error: null });
    try {
      const trips = await getAllTripsService();
      setResponse({ data: trips, loading: false, error: null });
      return trips;
    } catch (error: any) {
      setResponse({ loading: false, error: error.message });
      throw error;
    }
  }, []);

  // استدعاء تلقائي أول ما يشتغل hook
  useEffect(() => {
    fetchTrips();
  }, [fetchTrips]);

  return { ...response, fetchTrips };
};
