import { Trip } from "@/types/trip"

// Mock database (replace with real API calls later)
let tripsDb: Trip[] = []

const delay = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms))

export const getTrips = async (): Promise<Trip[]> => {
  await delay(500)
  return tripsDb
}

export const addTrip = async (trip: Trip): Promise<Trip> => {
  await delay(500)
  tripsDb.push(trip)
  return trip
}

export const deleteTrip = async (id: string): Promise<void> => {
  await delay(500)
  tripsDb = tripsDb.filter(t => t.id !== id)
}

export const updateTrip = async (
  id: string,
  updates: Partial<Omit<Trip, "id">>
): Promise<Trip> => {
  await delay(500)

  const index = tripsDb.findIndex(t => t.id === id)
  if (index === -1) {
    throw new Error("Trip not found")
  }

  tripsDb[index] = { ...tripsDb[index], ...updates }
  return tripsDb[index]
}
