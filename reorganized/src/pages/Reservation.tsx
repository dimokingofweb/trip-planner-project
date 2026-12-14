import React from 'react'
import { Box, Typography, Card, CardContent, TextField, Button } from '@mui/material'

export default function Reservation() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Réservation de voyage
      </Typography>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Détails de la réservation
          </Typography>

          <Box sx={{ display: 'grid', gap: 2, maxWidth: 600 }}>
            <TextField label="Destination" />
            <TextField label="Date de départ" type="date" InputLabelProps={{ shrink: true }} />
            <TextField label="Date de retour" type="date" InputLabelProps={{ shrink: true }} />
            <TextField label="Nombre de voyageurs" type="number" />
            <TextField label="Nom du passager principal" />
          </Box>

          <Box sx={{ mt: 2 }}>
            <Button variant="contained">Confirmer la réservation</Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Récapitulatif
          </Typography>
          <Typography>Après confirmation, les détails de la réservation s'afficheront ici.</Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
