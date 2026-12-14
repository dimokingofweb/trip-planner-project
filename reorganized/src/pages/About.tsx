import { Container, Box, Typography, Paper } from '@mui/material'

export default function About() {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
        À propos de TravelPro
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Notre Mission</Typography>
        <Typography color="textSecondary" sx={{ lineHeight: 1.8 }}>
          Chez TravelPro, nous sommes passionnés par les voyages. Notre mission est de rendre
          chaque voyage accessible, abordable et inoubliable. Depuis 2015, nous avons aidé
          des milliers de clients à découvrir le monde.
        </Typography>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Pourquoi nous choisir ?</Typography>
        <Box component="ul" sx={{ pl: 2 }}>
          <li>✈️ Les meilleurs tarifs garantis</li>
          <li>🎯 Service client 24/7</li>
          <li>🔒 Paiement sécurisé 100%</li>
          <li>🌍 Destinations dans le monde entier</li>
        </Box>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Contactez-nous</Typography>
        <Typography color="textSecondary">
          Email: info@travelpro.com<br />
          Téléphone: +221 787039669<br />
          Adresse: 123 Avenue cheich anta diop, Dakar, Senegal
        </Typography>
      </Paper>
    </Container>
  )
}
