import React, { useEffect, useMemo, useState } from 'react'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  CircularProgress,
  Modal,
  IconButton,
  Chip,
  CardMedia,
} from '@mui/material'
// use Box for layout to avoid Grid typing issues
import CloseIcon from '@mui/icons-material/Close'
import PlayArrowIcon from '@mui/icons-material/PlayArrow'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import { useNavigate } from 'react-router-dom'
import { fetchFlightsForDestination, Flight } from '../services/flights'
import { COUNTRIES, Country } from '../data/countries'

// Use countries data
type DestinationData = Country

// Videos for each region
const REGION_VIDEOS: Record<string, string> = { 
  africa: 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf', // Africa travel videos
  europe: 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOdj5n0zM4D7c6QQhYFnVD84', // Europe travel videos
  usa: 'https://www.youtube.com/embed/videoseries?list=PLrAXtmErZgOcQCLzTlH5uJD2KPQR3yt2a', // USA travel videos
}

// Videos for specific destinations
const DESTINATION_VIDEOS: Record<string, string[]> = {
  dakar: ['https://www.youtube.com/embed/oNR5eSqR4hg'],
  'el-aaiun': ['https://www.youtube.com/embed/gCsRG4dMXP8'],
  paris: ['https://www.youtube.com/embed/X_ue-VPgI5I'],
  london: ['https://www.youtube.com/embed/NZQqhVaF1z0'],
  'new-york': ['https://www.youtube.com/embed/rwRwSCp-_kU'],
  // Add more as needed
}

export default function Destination({ regionFilter }: { regionFilter?: 'africa' | 'europe' | 'usa' } = {}) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)
  const [flights, setFlights] = useState<Record<string, Flight[]>>({})
  const [loading, setLoading] = useState(false)
  const [videoModal, setVideoModal] = useState<{ open: boolean; src: string | null; title?: string | null }>({ open: false, src: null, title: null })
  const [imageModal, setImageModal] = useState<{ open: boolean; src: string | null }>({
    open: false,
    src: null,
  })
  const navigate = useNavigate()

  const alphabet = useMemo(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), [])

  const filtered = useMemo(() => {
    let list = COUNTRIES
    if (regionFilter) {
      list = list.filter((c) => c.region === regionFilter)
    }
    if (selectedLetter) {
      list = list.filter((c) => c.name.charAt(0).toUpperCase() === selectedLetter)
    }
    if (query.trim()) {
      list = list.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    }
    return list
  }, [query, selectedLetter, regionFilter])

  useEffect(() => {
    // Preload flights for filtered destinations
    let mounted = true
    ;(async () => {
      setLoading(true)
      for (const dest of filtered) {
        if (!flights[dest.id]) {
          const data = await fetchFlightsForDestination(dest.id)
          if (!mounted) return
          setFlights((s) => ({ ...s, [dest.id]: data }))
        }
      }
      if (mounted) setLoading(false)
    })()
    return () => {
      mounted = false
    }
  }, [filtered])

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Destination
      </Typography>

      {/* Video Modal */}
      <Modal
        open={videoModal.open}
        onClose={() => setVideoModal({ open: false, src: null, title: null })}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Box
          sx={{
            position: 'relative',
            width: '90%',
            maxWidth: '1000px',
            height: '600px',
            bgcolor: 'black',
            borderRadius: 2,
          }}
        >
          <IconButton
            onClick={() => setVideoModal({ open: false, src: null, title: null })}
            sx={{
              position: 'absolute',
              right: 10,
              top: 10,
              color: 'white',
              zIndex: 10,
            }}
          >
            <CloseIcon />
          </IconButton>
          {videoModal.src && (
            <iframe
              width="100%"
              height="100%"
              src={videoModal.src}
              title={videoModal.title || 'Video'}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ borderRadius: '8px' }}
            ></iframe>
          )}
        </Box>
      </Modal>

      {/* Image Lightbox Modal */}
      <Modal
        open={imageModal.open}
        onClose={() => setImageModal({ open: false, src: null })}
        sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Box sx={{ position: 'relative', width: '95%', maxWidth: '1100px', bgcolor: 'black', p: 1, borderRadius: 2 }}>
          <IconButton
            onClick={() => setImageModal({ open: false, src: null })}
            sx={{ position: 'absolute', right: 8, top: 8, color: 'white', zIndex: 10 }}
          >
            <CloseIcon />
          </IconButton>
          {imageModal.src && (
            // eslint-disable-next-line jsx-a11y/img-redundant-alt
            <img src={imageModal.src} alt="destination image" style={{ width: '100%', height: 'auto', borderRadius: 6 }} />
          )}
        </Box>
      </Modal>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Rechercher une destination
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mt: 1, flexWrap: 'wrap' }}>
            <TextField
              label="Rechercher"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              size="small"
            />
            <Button variant="contained" onClick={() => setSelected(filtered[0]?.id || null)}>
              Sélectionner
            </Button>
            {loading && <CircularProgress size={20} />}
          </Box>

          <Box sx={{ mt: 2, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
            <Button
              size="small"
              variant={!selectedLetter ? 'contained' : 'outlined'}
              onClick={() => setSelectedLetter(null)}
            >
              Tous
            </Button>
            {alphabet.map((l) => (
              <Button
                key={l}
                size="small"
                variant={selectedLetter === l ? 'contained' : 'outlined'}
                onClick={() => setSelectedLetter(l)}
              >
                {l}
              </Button>
            ))}
          </Box>

          <Typography sx={{ mt: 2 }}>
            Cette page présente les destinations et les vols associés. Chaque destination
            possède un tableau listant les vols, l'heure et la date.
          </Typography>

          {/* Regional Video Promo Section */}
          <Box sx={{ mt: 4, mb: 2 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Découvrez nos destinations en vidéo
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mt: 2 }}>
              <Button
                variant="contained"
                color="error"
                startIcon={<PlayArrowIcon />}
                onClick={() => setVideoModal({ open: true, src: REGION_VIDEOS['africa'], title: 'Vidéos Afrique' })}
                sx={{ flex: '1 1 auto', minWidth: '120px' }}
              >
                🌍 Afrique
              </Button>
              <Button
                variant="contained"
                color="primary"
                startIcon={<PlayArrowIcon />}
                onClick={() => setVideoModal({ open: true, src: REGION_VIDEOS['europe'], title: 'Vidéos Europe' })}
                sx={{ flex: '1 1 auto', minWidth: '120px' }}
              >
                🏰 Europe
              </Button>
              <Button
                variant="contained"
                color="success"
                startIcon={<PlayArrowIcon />}
                onClick={() => setVideoModal({ open: true, src: REGION_VIDEOS['usa'], title: 'Vidéos USA' })}
                sx={{ flex: '1 1 auto', minWidth: '120px' }}
              >
                🗽 USA
              </Button>
            </Box>
          </Box>

            {/* Airport videos button (search embed) */}
            <Box sx={{ mt: 2, mb: 2 }}>
              <Button
                size="small"
                variant="outlined"
                startIcon={<PlayArrowIcon />}
                onClick={() => {
                  const query = `${dest.name} airport`
                  const src = `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(query)}`
                  setVideoModal({ open: true, src, title: `${dest.name} - Vidéos d'aéroport` })
                }}
              >
                🎥 Vidéos d'aéroport
              </Button>
            </Box>
        </CardContent>
      </Card>

      {filtered.map((dest) => (
        <Card key={dest.id} sx={{ mb: 4, overflow: 'hidden', transition: 'transform 0.3s, box-shadow 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 } }}>
          {/* Destination Header with Video */}
          <Box sx={{ position: 'relative', height: '400px', overflow: 'hidden', bgcolor: '#f5f5f5' }}>
            <iframe
              width="100%"
              height="100%"
              src={DESTINATION_VIDEOS[dest.id] || REGION_VIDEOS[dest.region]}
              title={`${dest.name} promotional video`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ display: 'block' }}
            ></iframe>
          </Box>

          <CardContent>
            {/* Destination Title and Info */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                  {dest.emoji} {dest.name}
                </Typography>
                <Typography variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <LocationOnIcon fontSize="small" color="error" />
                  {dest.location}
                </Typography>
              </Box>
            </Box>

            <Typography variant="body1" sx={{ mb: 2 }}>
              {dest.description}
            </Typography>

            {/* Photo gallery: main image + thumbnails */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                📸 Photos
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'stretch', flexWrap: 'wrap' }}>
                <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                  <Card sx={{ height: '100%' }}>
                    <CardMedia
                      component="img"
                      image={dest.image}
                      alt={`${dest.name} image`}
                      sx={{ height: { xs: 200, md: 320 }, objectFit: 'cover', cursor: 'pointer' }}
                      onClick={() => setImageModal({ open: true, src: dest.image })}
                    />
                  </Card>
                </Box>
                <Box sx={{ width: { xs: '100%', md: '50%' } }}>
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
                    {(dest.hotels || []).slice(0, 4).map((h, i) => (
                      <Box key={h.id}>
                        <Card sx={{ height: 1 }}>
                          <CardMedia
                            component="img"
                            image={h.image}
                            alt={h.name}
                            sx={{ height: 150, objectFit: 'cover', cursor: 'pointer' }}
                            onClick={() => setImageModal({ open: true, src: h.image })}
                          />
                        </Card>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Climate and Best Time */}
              <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
              <Box sx={{ width: { xs: '100%', sm: '50%' } }}>
                <Card variant="outlined" sx={{ p: 2, bgcolor: '#e3f2fd' }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    🌡️ Climat
                  </Typography>
                  <Typography variant="body2">{dest.climate}</Typography>
                </Card>
              </Box>
              <Box sx={{ width: { xs: '100%', sm: '50%' } }}>
                <Card variant="outlined" sx={{ p: 2, bgcolor: '#f3e5f5' }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    📅 Meilleure période
                  </Typography>
                  <Typography variant="body2">{dest.bestTime}</Typography>
                </Card>
              </Box>
            </Box>

            {/* Main Attractions/Arteries Section */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                🎯 Principales attractions et lieux à visiter
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
                {dest.attractions.map((attraction, idx) => (
                  <Chip
                    key={idx}
                    icon={<LocationOnIcon />}
                    label={attraction}
                    color="primary"
                    variant="outlined"
                    sx={{
                      fontSize: '0.9rem',
                      py: 2.5,
                      animation: `slideIn 0.5s ease-out ${idx * 0.1}s both`,
                      '@keyframes slideIn': {
                        from: { opacity: 0, transform: 'translateX(-10px)' },
                        to: { opacity: 1, transform: 'translateX(0)' },
                      },
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* Hotels Section */}
            {dest.hotels && dest.hotels.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  🏨 Hébergements recommandés
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3,1fr)' }, gap: 2, mt: 1 }}>
                      {dest.hotels.slice(0, 3).map((hotel) => (
                        <Box key={hotel.id}>
                      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.05)' } }}>
                        <CardMedia
                          component="img"
                          height="200"
                          image={hotel.image}
                          alt={hotel.name}
                          sx={{ objectFit: 'cover', cursor: 'pointer' }}
                          onClick={() => setImageModal({ open: true, src: hotel.image })}
                        />
                        <CardContent sx={{ flexGrow: 1 }}>
                          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            {hotel.name}
                          </Typography>
                          <Box sx={{ mb: 1 }}>
                            <Chip label={`⭐ ${hotel.rating}/5`} size="small" color="success" />
                          </Box>
                          <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                            {hotel.description}
                          </Typography>
                          <Typography variant="body1" fontWeight="bold" color="primary">
                            {hotel.price}
                          </Typography>
                        </CardContent>
                      </Card>
                      </Box>
                    ))}
                  </Box>
              </Box>
            )}

            {/* Flights Section */}
            <Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                ✈️ Vols disponibles
              </Typography>
              <TableContainer component={Paper}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f5f5f5' }}>
                      <TableCell sx={{ fontWeight: 'bold' }}>Vol</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Heure</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: 'bold' }} align="right">Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {(flights[dest.id] || []).map((f) => (
                      <TableRow key={f.id} sx={{ '&:hover': { bgcolor: '#f9f9f9' } }}>
                        <TableCell>{f.flight}</TableCell>
                        <TableCell>{f.time}</TableCell>
                        <TableCell>{f.date}</TableCell>
                        <TableCell align="right">
                          <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            onClick={() => navigate('/reservations', { state: { flight: f, destination: dest } })}
                          >
                            Réserver
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  )
}
