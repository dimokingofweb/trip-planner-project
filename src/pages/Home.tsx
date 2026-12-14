import { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Button,
  TextField,
  Paper,
  Card,
  CardMedia,
  CardContent,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Menu,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import HotelIcon from '@mui/icons-material/Hotel'
import PaymentIcon from '@mui/icons-material/Payment'
import SearchIcon from '@mui/icons-material/Search'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import heroImage from '../assets/aeroport_blaise_diagne.jpg'

export default function Home() {
  const [flightForm, setFlightForm] = useState({
    flightNumber: '',
    departure: '',
    destination: '',
    departDate: '',
  })

  const [destinationAnchor, setDestinationAnchor] = useState<null | HTMLElement>(null)

  const handleFlightFormChange = (field: string, value: string) => {
    setFlightForm(prev => ({ ...prev, [field]: value }))
  }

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
      {/* Hero Section with Flight Image Background */}
      <Box
        sx={{
          background: `linear-gradient(rgba(25, 50, 120, 0.72), rgba(25, 50, 120, 0.72)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: 'white',
          pt: 4,
          pb: 8,
          minHeight: '500px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Navigation Bar */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 6, gap: 2, flexWrap: 'wrap' }}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize: '28px' }}>
            ✈️ TravelPro
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', alignItems: 'center' }}>
            <Button component={RouterLink} to="/" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Accueil
            </Button>
            <Button component={RouterLink} to="/search" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Rechercher
            </Button>
            <Button component={RouterLink} to="/event-dashboard" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              EDA Dashboard
            </Button>
            <Button component={RouterLink} to="/reservations" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Réservations
            </Button>
            <Button component={RouterLink} to="/flights" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Vols
            </Button>
            <Button component={RouterLink} to="/payment" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Paiement
            </Button>
            <Button component={RouterLink} to="/about" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              À propos
            </Button>
            <Button component={RouterLink} to="/contact" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Contact
            </Button>
            <Button component={RouterLink} to="/newsletter" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Newsletter
            </Button>
            <Button color="inherit" onClick={(event) => setDestinationAnchor(event.currentTarget)} endIcon={<ExpandMoreIcon />} sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Destinations
            </Button>
            <Menu anchorEl={destinationAnchor} open={Boolean(destinationAnchor)} onClose={() => setDestinationAnchor(null)}>
              <MenuItem component={RouterLink} to="/destinations/africa" onClick={() => setDestinationAnchor(null)}>🌍 Afrique</MenuItem>
              <MenuItem component={RouterLink} to="/destinations/europe" onClick={() => setDestinationAnchor(null)}>🏰 Europe</MenuItem>
              <MenuItem component={RouterLink} to="/destinations/usa" onClick={() => setDestinationAnchor(null)}>🗽 États-Unis</MenuItem>
            </Menu>
            <Button component={RouterLink} to="/signin" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              Se connecter
            </Button>
            <Button component={RouterLink} to="/signup" color="inherit" sx={{ minWidth: 0, px: 1, py: 0.4, fontSize: '0.95rem', textTransform: 'uppercase' }}>
              S’inscrire
            </Button>
          </Box>
        </Box>

        {/* Main Hero Title */}
      </Box>

      {/* Color Progress Bar */}
      <Box
        sx={{
          height: '12px',
          background: 'linear-gradient(90deg, #4CAF50 0%, #8BC34A 25%, #FFC107 50%, #FF9800 75%, #F44336 100%)',
          width: '100%',
        }}
      />

      {/* Flight Search Filter Section */}
      <Container maxWidth="lg" sx={{ py: 6, mt: -6, position: 'relative', zIndex: 10 }}>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            backgroundColor: '#f9f9f9',
            borderRadius: 2,
          }}
        >
          <Typography variant="h5" sx={{ mb: 4, fontWeight: 'bold', color: '#1a1a1a' }}>
            Filtre de Vol
          </Typography>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3, mb: 3 }}>
            <Box>
              <TextField
                fullWidth
                label="Numéro de Vol"
                placeholder="Ex: AF234"
                value={flightForm.flightNumber}
                onChange={e => handleFlightFormChange('flightNumber', e.target.value)}
                variant="outlined"
                size="small"
              />
            </Box>

            <Box>
              <FormControl fullWidth size="small">
                <InputLabel>Départ</InputLabel>
                <Select
                  value={flightForm.departure}
                  label="Départ"
                  onChange={e => handleFlightFormChange('departure', e.target.value)}
                >
                  <MenuItem value="">Sélectionner une ville</MenuItem>
                  <MenuItem value="dakar">Dakar (DSS)</MenuItem>
                  <MenuItem value="paris">Paris (CDG)</MenuItem>
                  <MenuItem value="london">Londres (LHR)</MenuItem>
                  <MenuItem value="dubai">Dubaï (DXB)</MenuItem>
                  <MenuItem value="new-york">New York (JFK)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box>
              <FormControl fullWidth size="small">
                <InputLabel>Arrivée</InputLabel>
                <Select
                  value={flightForm.destination}
                  label="Arrivée"
                  onChange={e => handleFlightFormChange('destination', e.target.value)}
                >
                  <MenuItem value="">Sélectionner une ville</MenuItem>
                  <MenuItem value="dakar">Dakar (DSS)</MenuItem>
                  <MenuItem value="paris">Paris (CDG)</MenuItem>
                  <MenuItem value="london">Londres (LHR)</MenuItem>
                  <MenuItem value="dubai">Dubaï (DXB)</MenuItem>
                  <MenuItem value="new-york">New York (JFK)</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box>
              <TextField
                fullWidth
                type="date"
                label="Date de départ"
                value={flightForm.departDate}
                onChange={e => handleFlightFormChange('departDate', e.target.value)}
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(135deg, #00BCD4 0%, #2196F3 100%)',
                color: 'white',
                px: 4,
                py: 1.5,
              }}
              endIcon={<SearchIcon />}
              component={RouterLink}
              to={`/flights?origin=${encodeURIComponent(flightForm.departure)}&destination=${encodeURIComponent(flightForm.destination)}&departDate=${encodeURIComponent(flightForm.departDate)}`}
            >
              FILTRER
            </Button>
          </Box>
        </Paper>
      </Container>

      {/* Services Section */}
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

      {/* Featured Trips */}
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

      {/* CTA Section */}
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