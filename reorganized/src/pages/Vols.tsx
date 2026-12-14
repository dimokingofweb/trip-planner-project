import React from 'react'
import { Box, Typography, Card, CardContent, TextField, Button } from '@mui/material'

export default function Vols() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Vols
      </Typography>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Rechercher un vol
          </Typography>

          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
            <TextField label="Départ" />
            <TextField label="Arrivée" />
            <TextField label="Date aller" />
            <TextField label="Date retour (optionnel)" />
          </Box>

          <Box sx={{ mt: 2 }}>
            <Button variant="contained">Rechercher</Button>
          </Box>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Résultats (exemple)
          </Typography>

          <Typography>Les résultats de vols s'afficheront ici après une recherche.</Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
