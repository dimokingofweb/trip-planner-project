export type Flight = {
  id: string
  flight: string
  time: string
  date: string
  origin?: string
  destination?: string
}

const mockFlights: Record<string, Flight[]> = {
  paris: [
    { id: 'f1', flight: 'AF123', time: '08:45', date: '2026-01-05', origin: 'CDG', destination: 'ORY' },
    { id: 'f2', flight: 'AF456', time: '13:20', date: '2026-01-05', origin: 'ORY', destination: 'CDG' },
  ],
  marrakech: [
    { id: 'f3', flight: 'AT789', time: '10:10', date: '2026-02-10', origin: 'RAK', destination: 'CMN' },
    { id: 'f4', flight: 'AT101', time: '18:30', date: '2026-02-10', origin: 'CMN', destination: 'RAK' },
  ],
}

const destinationToIata: Record<string, string> = {
  paris: 'CDG',
  marrakech: 'RAK',
}

export async function fetchFlightsForDestination(destId: string): Promise<Flight[]> {
  const key = (import.meta as any).env?.VITE_AVIATIONSTACK_KEY || null
  const iata = destinationToIata[destId]

  if (key && iata) {
    try {
      const url = `http://api.aviationstack.com/v1/flights?access_key=${key}&arr_iata=${iata}`
      const res = await fetch(url)
      if (!res.ok) throw new Error('API request failed')
      const data = await res.json()
      const flights: Flight[] = (data.data || []).slice(0, 10).map((f: any, idx: number) => ({
        id: f.flight ? `${f.flight.iata || f.flight.number || idx}` : `a${idx}`,
        flight: f.flight?.iata || f.flight?.number || 'N/A',
        time: (f.arrival?.scheduled || f.departure?.scheduled || '').slice(11, 16) || '—',
        date: (f.arrival?.scheduled || f.departure?.scheduled || '').slice(0, 10) || '—',
        origin: f.departure?.iata || f.departure?.airport || '',
        destination: f.arrival?.iata || f.arrival?.airport || '',
      }))
      return flights
    } catch (err) {
      console.warn('Flight API failed, falling back to mock', err)
    }
  }

  return mockFlights[destId] || []
}
