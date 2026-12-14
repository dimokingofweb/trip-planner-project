// ...existing code...
import { useParams, Navigate } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Paper,
  Card,
  CardMedia,
  CardContent,
  Rating,
} from '@mui/material'
import { getCountryById } from '../data/countries'
import CloudIcon from '@mui/icons-material/Cloud'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
// ...existing code...

export default function CountryDetail() {
  const params = useParams()
  const id = params.id ?? ''
  const country = getCountryById(id)

  if (!country) return <Navigate to="/search" replace />

  return (
    <Box>
      <Box
        sx={{
          backgroundImage: `url(${country.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: 400,
          position: 'relative',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <Box sx={{ background: 'rgba(0,0,0,0.5)', color: 'white', width: '100%', p: 3 }}>
          <Typography variant="h3" sx={{ fontWeight: 'bold' }}>
            {country.emoji} {country.name}
          </Typography>
          <Typography variant="body1">{country.description}</Typography>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Info grid (using Box instead of MUI Grid to avoid typing overload issues) */}
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, mb: 4 }}>
          <Paper sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
            <LocationOnIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Box>
              <Typography variant="h6">Localisation</Typography>
              <Typography color="textSecondary">{country.location}</Typography>
            </Box>
          </Paper>

          <Paper sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
            <CloudIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Box>
              <Typography variant="h6">Climat</Typography>
              <Typography color="textSecondary">{country.climate}</Typography>
            </Box>
          </Paper>

          <Paper sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
            <CalendarTodayIcon sx={{ fontSize: 40, color: 'primary.main' }} />
            <Box>
              <Typography variant="h6">Meilleure période</Typography>
              <Typography color="textSecondary">{country.bestTime}</Typography>
            </Box>
          </Paper>
        </Box>

        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 2 }}>
            Attractions principales
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 1 }}>
            {country.attractions.map((attr, idx) => (
              <Typography key={idx} color="textSecondary">
                • {attr}
              </Typography>
            ))}
          </Box>
        </Paper>

        <Paper sx={{ p: 3, mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
            Meilleurs hôtels
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            {country.hotels.map(hotel => (
              <Card key={hotel.id} sx={{ boxShadow: 2 }}>
                <CardMedia component="img" height="200" image={hotel.image} alt={hotel.name} />
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {hotel.name}
                  </Typography>
                  <Rating value={hotel.rating} readOnly sx={{ mb: 1 }} />
                  <Typography color="textSecondary" sx={{ mb: 1 }}>
                    {hotel.description}
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                    {hotel.price}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Paper>

        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
            Image principale
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Card sx={{ maxWidth: 400 }}>
              <CardMedia component="img" image={country.image} alt={country.name} />
            </Card>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}
// ...existing code...