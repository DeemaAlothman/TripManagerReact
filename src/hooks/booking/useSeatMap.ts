import { useEffect, useState, useCallback } from "react";
import {
  fetchSeatMap,
  type SeatMapSeat,
} from "../../services/booking/seatService";

export const useSeatMap = (tripId: string) => {
  const [seats, setSeats] = useState<SeatMapSeat[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadSeatMap = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchSeatMap(tripId);
      setSeats(data.seats);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  useEffect(() => {
    if (tripId) loadSeatMap();
  }, [tripId, loadSeatMap]);

  return { seats, loading, error, loadSeatMap };
};
