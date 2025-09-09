import { useEffect, useState, useCallback } from "react";
import { fetchTripReservations } from "../../services/booking/reservationService";
import type { Reservation } from "../../type/types";

export const useReservations = (tripId: string) => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReservations = useCallback(async () => {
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
    if (tripId) loadReservations();
  }, [tripId, loadReservations]);

  return { reservations, loading, error, loadReservations };
};
