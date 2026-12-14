import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTrips, addTrip, deleteTrip } from '../services/api'
import type { Trip } from '../services/api'

export const useTripsQuery = () => {
  return useQuery({
    queryKey: ['trips'],
    queryFn: getTrips,
  })
}

export const useAddTripMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (trip: Trip) => addTrip(trip),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] })
    },
  })
}

export const useDeleteTripMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => deleteTrip(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trips'] })
    },
  })
}