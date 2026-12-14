import React from 'react'
import { Box, Typography, Card, CardContent, TextField, Button } from '@mui/material'

export default function Paiement() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Paiement
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Détails de paiement
          </Typography>

          <Box sx={{ display: 'grid', gap: 2, maxWidth: 480 }}>
            <TextField label="Nom sur la carte" />
            <TextField label="Numéro de carte" />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField label="MM/AA" sx={{ flex: 1 }} />
              <TextField label="CVC" sx={{ width: 120 }} />
            </Box>
            <TextField label="Montant" />
          </Box>

          <Box sx={{ mt: 2 }}>
            <Button variant="contained">Payer</Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}
