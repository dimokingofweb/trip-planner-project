import { create } from "zustand";
import { Trip } from "@/types/trip";

interface TripsState {
  trips: Trip[];
  addTrip: (trip: Trip) => void;
  removeTrip: (id: string) => void;
  setTrips: (trips: Trip[]) => void;
}

export const useTripsStore = create<TripsState>((set) => ({
  trips: [],
  addTrip: (trip) =>
    set((state) => ({
      trips: [...state.trips, trip],
    })),
  removeTrip: (id) =>
    set((state) => ({
      trips: state.trips.filter((t) => t.id !== id),
    })),
  setTrips: (trips) => set({ trips }),
}));
