import { useState, useCallback, useEffect } from "react";
import type { Trip } from "../../type/types";
import {
  fetchBookingTrips,
  fetchBookingTripById,
} from "../../services/booking/tripService";

import type { Reservation } from "../../type/types";

import {
  fetchTripReservations,
} from "../../services/booking/reservationService";


export const useTripReservations = (tripId: string) => {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadReservations = useCallback(async () => {
    if (!tripId) return;
    setLoading(true);
    setError(null);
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

export const useBookingTrips = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTrips = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBookingTrips();
      setTrips(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTrips();
  }, [loadTrips]);

  return { trips, loading, error, loadTrips };
};

export const useBookingTrip = (id: string) => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTrip = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBookingTripById(id);
      setTrip(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadTrip();
  }, [loadTrip]);

  return { trip, loading, error, loadTrip };
};
