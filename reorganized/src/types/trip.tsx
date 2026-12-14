export interface Trip {
  id: string
  title: string
  destination: string
  startDate: string
  endDate: string
  itinerary: ItineraryItem[]
}

export interface ItineraryItem {
  id: string
  day: number
  description: string
}
