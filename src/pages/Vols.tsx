import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { useLocation } from 'react-router-dom'
import { searchFlights, type Flight } from '../services/flights'

export default function Vols() {
  const location = useLocation()
  const params = useMemo(() => new URLSearchParams(location.search), [location.search])

  const [filters, setFilters] = useState({
    origin: params.get('origin') || '',
    destination: params.get('destination') || '',
    departDate: params.get('departDate') || '',
    flightNumber: '',
  })
  const [flights, setFlights] = useState<Flight[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const runSearch = async () => {
    setLoading(true)
    setError('')

    try {
      const results = await searchFlights(filters)
      setFlights(results)
    } catch (err) {
      setError('Impossible de charger les vols actuellement.')
      setFlights([])
    } finally {
      setLoading(false)
    }
  }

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

          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr 1fr' } }}>
            <FormControl fullWidth size="small">
              <InputLabel>Départ</InputLabel>
              <Select
                value={filters.origin}
                label="Départ"
                onChange={(e) => setFilters({ ...filters, origin: e.target.value })}
              >
                <MenuItem value="">Sélectionner une ville</MenuItem>
                <MenuItem value="dakar">Dakar (DSS)</MenuItem>
                <MenuItem value="paris">Paris (CDG)</MenuItem>
                <MenuItem value="london">Londres (LHR)</MenuItem>
                <MenuItem value="dubai">Dubaï (DXB)</MenuItem>
                <MenuItem value="new-york">New York (JFK)</MenuItem>
                <MenuItem value="marrakech">Marrakech (RAK)</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <InputLabel>Arrivée</InputLabel>
              <Select
                value={filters.destination}
                label="Arrivée"
                onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
              >
                <MenuItem value="">Sélectionner une ville</MenuItem>
                <MenuItem value="dakar">Dakar (DSS)</MenuItem>
                <MenuItem value="paris">Paris (CDG)</MenuItem>
                <MenuItem value="london">Londres (LHR)</MenuItem>
                <MenuItem value="dubai">Dubaï (DXB)</MenuItem>
                <MenuItem value="new-york">New York (JFK)</MenuItem>
                <MenuItem value="marrakech">Marrakech (RAK)</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              type="date"
              label="Date aller"
              size="small"
              value={filters.departDate}
              onChange={(e) => setFilters({ ...filters, departDate: e.target.value })}
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              fullWidth
              label="Numéro de vol"
              size="small"
              value={filters.flightNumber}
              onChange={(e) => setFilters({ ...filters, flightNumber: e.target.value })}
            />
          </Box>

          <Box sx={{ mt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button variant="contained" onClick={runSearch} disabled={loading}>
              {loading ? 'Chargement...' : 'Rechercher'}
            </Button>
            <Button variant="outlined" onClick={() => {
              setFilters({ origin: '', destination: '', departDate: '', flightNumber: '' })
              setFlights([])
            }}>
              Réinitialiser
            </Button>
          </Box>
        </CardContent>
      </Card>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Résultats de vols
          </Typography>

          {flights.length === 0 ? (
            <Typography color="text.secondary">Aucun vol trouvé.</Typography>
          ) : (
            <Grid container spacing={2}>
              {flights.map((flight) => (
                <Grid size={{ xs: 12, md: 6 }} key={flight.id}>
                  <Paper sx={{ p: 2, borderRadius: 2, border: '1px solid rgba(0,0,0,0.08)' }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="subtitle1" fontWeight="bold">{flight.flight}</Typography>
                      <Chip label={flight.date} color="primary" variant="outlined" />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {flight.origin || 'DSS'} → {flight.destination || 'CDG'}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Heure de départ : <b>{flight.time}</b>
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}
