import { Box, Container, Typography, Button, Card, CardMedia, CardContent } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import HotelIcon from '@mui/icons-material/Hotel'
import PaymentIcon from '@mui/icons-material/Payment'

export default function Home() {
  const featured = [
    {
      id: 1,
      title: 'Découvrez Paris',
      destination: 'France',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=300&fit=crop',
      price: '€899',
    },
    {
      id: 2,
      title: 'Safari en Afrique',
      destination: 'Kenya',
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=300&fit=crop',
      price: '€1299',
    },
    {
      id: 3,
      title: 'New York City',
      destination: 'USA',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=300&fit=crop',
      price: '€799',
    },
  ]

  return (
    <Box>
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
            ✈️ Bienvenue chez TravelPro
          </Typography>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Découvrez le monde avec nos meilleures offres de voyage
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              color="warning"
              size="large"
              component={RouterLink}
              to="/reservations"
            >
              Réserver un voyage
            </Button>
            <Button
              variant="outlined"
              sx={{ color: 'white', borderColor: 'white' }}
              size="large"
              component={RouterLink}
              to="/flights"
            >
              Billets d'avion
            </Button>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 4, fontWeight: 'bold' }}>
          Nos Services
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: 3,
          }}
        >
          <Box sx={{ p: 3, textAlign: 'center', boxShadow: 2, borderRadius: 1 }}>
            <FlightTakeoffIcon sx={{ fontSize: 50, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>Réservation Vols</Typography>
            <Typography color="textSecondary">
              Trouvez et réservez les meilleurs vols vers votre destination
            </Typography>
          </Box>

          <Box sx={{ p: 3, textAlign: 'center', boxShadow: 2, borderRadius: 1 }}>
            <HotelIcon sx={{ fontSize: 50, color: 'secondary.main', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>Hôtels & Séjours</Typography>
            <Typography color="textSecondary">
              Sélection d'hôtels et résidences dans les plus belles destinations
            </Typography>
          </Box>

          <Box sx={{ p: 3, textAlign: 'center', boxShadow: 2, borderRadius: 1 }}>
            <PaymentIcon sx={{ fontSize: 50, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>Paiement Sécurisé</Typography>
            <Typography color="textSecondary">
              Payez en toute sécurité avec nos méthodes de paiement fiables
            </Typography>
          </Box>
        </Box>
      </Container>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" sx={{ textAlign: 'center', mb: 4, fontWeight: 'bold' }}>
          Voyages en Vedette
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: 3,
          }}
        >
          {featured.map(trip => (
            <Card key={trip.id} sx={{ boxShadow: 2 }}>
              <CardMedia
                component="img"
                height="200"
                image={trip.image}
                alt={trip.title}
              />
              <CardContent>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {trip.title}
                </Typography>
                <Typography color="textSecondary" sx={{ mb: 1 }}>
                  {trip.destination}
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  À partir de {trip.price}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>

      <Box sx={{ background: '#f5f5f5', py: 6 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>Prêt à voyager ?</Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            component={RouterLink}
            to="/search"
          >
            Commencer la recherche
          </Button>
        </Container>
      </Box>
    </Box>
  )
}
