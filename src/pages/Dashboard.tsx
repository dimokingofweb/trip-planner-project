import React from 'react'
import { Box, Typography, Card, CardContent } from '@mui/material'
import TripForm from '../components/TripForm'
import TripsList from '../components/TripsList'

// Type local pour TripForm
interface TripFormData {
  title: string
  destination: string
}

export default function Dashboard() {
  const handleAddTrip = (data: TripFormData) => {
    console.log('Nouveau voyage ajouté :', data)
    // Ici tu peux connecter à Zustand ou backend pour stocker les trips
  }

  return (
    <Box sx={{ p: 3, minHeight: '100vh' }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1.4fr' }, gap: 3 }}>
        {/* Formulaire */}
        <Box>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Ajouter un voyage
              </Typography>
              <TripForm onSubmit={handleAddTrip} />
            </CardContent>
          </Card>
        </Box>

        {/* Liste des voyages */}
        <Box>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Mes voyages
              </Typography>
              <TripsList />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  )
}







