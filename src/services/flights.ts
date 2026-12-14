export type Flight = {
  id: string
  flight: string
  time: string
  date: string
  origin?: string
  destination?: string
}

export type FlightSearchFilters = {
  origin?: string
  destination?: string
  departDate?: string
  flightNumber?: string
}

const mockFlights: Flight[] = [
  { id: 'f1', flight: 'AF123', time: '08:45', date: '2026-01-05', origin: 'DSS', destination: 'CDG' },
  { id: 'f2', flight: 'AF456', time: '13:20', date: '2026-01-05', origin: 'CDG', destination: 'DSS' },
  { id: 'f3', flight: 'AT789', time: '10:10', date: '2026-02-10', origin: 'DSS', destination: 'RAK' },
  { id: 'f4', flight: 'AT101', time: '18:30', date: '2026-02-10', origin: 'RAK', destination: 'DSS' },
  { id: 'f5', flight: 'MS456', time: '20:00', date: '2026-03-01', origin: 'DSS', destination: 'JFK' },
  { id: 'f6', flight: 'EK301', time: '21:10', date: '2026-03-01', origin: 'DXB', destination: 'DSS' },
]

const destinationToIata: Record<string, string> = {
  paris: 'CDG',
  marrakech: 'RAK',
  dakar: 'DSS',
  london: 'LHR',
  dubai: 'DXB',
  'new-york': 'JFK',
}

const cityToIata: Record<string, string> = {
  dakar: 'DSS',
  paris: 'CDG',
  london: 'LHR',
  dubai: 'DXB',
  'new-york': 'JFK',
  marrakech: 'RAK',
}

export async function fetchFlightsForDestination(destId: string): Promise<Flight[]> {
  const iata = destinationToIata[destId]
  return searchFlights({ destination: iata || destId })
}

export async function searchFlights(filters: FlightSearchFilters): Promise<Flight[]> {
  const key = (import.meta as any).env?.VITE_AVIATIONSTACK_KEY || null

  const originIata = filters.origin ? cityToIata[filters.origin] || filters.origin.toUpperCase() : ''
  const destIata = filters.destination ? cityToIata[filters.destination] || filters.destination.toUpperCase() : ''

  if (key && (originIata || destIata)) {
    try {
      const params = new URLSearchParams()
      params.set('access_key', key)
      if (originIata) params.set('dep_iata', originIata)
      if (destIata) params.set('arr_iata', destIata)
      if (filters.departDate) params.set('flight_date', filters.departDate)

      const url = `http://api.aviationstack.com/v1/flights?${params.toString()}`
      const res = await fetch(url)
      if (!res.ok) throw new Error('API request failed')
      const data = await res.json()

      const flights: Flight[] = (data.data || []).slice(0, 10).map((f: any, idx: number) => ({
        id: `${f.flight?.iata || f.flight?.number || 'flight'}-${idx}`,
        flight: f.flight?.iata || f.flight?.number || 'N/A',
        time: (f.departure?.scheduled || '').slice(11, 16) || '—',
        date: (f.departure?.scheduled || '').slice(0, 10) || '—',
        origin: f.departure?.iata || f.departure?.airport || originIata || '',
        destination: f.arrival?.iata || f.arrival?.airport || destIata || '',
      }))
      if (flights.length) return flights
    } catch (err) {
      console.warn('Flight API failed, falling back to mock', err)
    }
  }

  return mockFlights.filter((flight) => {
    const matchesNumber = !filters.flightNumber || flight.flight.toLowerCase().includes(filters.flightNumber.toLowerCase())
    const matchesOrigin = !originIata || flight.origin?.toLowerCase() === originIata.toLowerCase()
    const matchesDestination = !destIata || flight.destination?.toLowerCase() === destIata.toLowerCase()
    const matchesDate = !filters.departDate || flight.date === filters.departDate
    return matchesNumber && matchesOrigin && matchesDestination && matchesDate
  })
}
