import React from 'react'
import { Card, CardContent, Typography, List, ListItem } from '@mui/material'

export interface Trip {
  id: string
  title: string
  destination: string
  startDate?: string
  endDate?: string
}

interface TripsListProps {
  trips?: Trip[]
}

// Liste mockée pour tester l'affichage
const mockTrips: Trip[] = [
  { id: '1', title: 'Vacances à Paris', destination: 'Paris', startDate: '2025-12-01', endDate: '2025-12-10' },
  { id: '2', title: 'Séjour à New York', destination: 'New York', startDate: '2026-01-05', endDate: '2026-01-15' },
  { id: '3', title: 'Aventure au Japon', destination: 'Tokyo', startDate: '2026-03-01', endDate: '2026-03-12' },
]

export default function TripsList({ trips = mockTrips }: TripsListProps) {
  if (trips.length === 0) {
    return <Typography>Aucun voyage disponible.</Typography>
  }

  return (
    <List>
      {trips.map((trip) => (
        <ListItem key={trip.id}>
          <Card sx={{ width: '100%' }}>
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold">
                {trip.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Destination : {trip.destination}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {trip.startDate} - {trip.endDate}
              </Typography>
            </CardContent>
          </Card>
        </ListItem>
      ))}
    </List>
  )
}