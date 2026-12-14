import { Box, Container, Typography, Link } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import FacebookIcon from '@mui/icons-material/Facebook'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'

export default function Footer() {
  return (
    <Box
      sx={{
        background: '#1a1a1a',
        color: 'white',
        py: 4,
        mt: 6,
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr 1fr' },
            gap: 3,
            mb: 3,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              ✈️ TravelPro
            </Typography>
            <Typography color="textSecondary" sx={{ fontSize: '0.9rem' }}>
              Votre partenaire de voyage de confiance depuis 2015.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              Liens rapides
            </Typography>
            <Link
              component={RouterLink}
              to="/"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Accueil
            </Link>
            <Link
              component={RouterLink}
              to="/search"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Rechercher
            </Link>
            <Link
              component={RouterLink}
              to="/about"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              À propos
            </Link>
            <Link
              component={RouterLink}
              to="/contact"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              Contact
            </Link>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              Destinations
            </Typography>
            <Link
              component={RouterLink}
              to="/destinations/africa"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              🌍 Afrique
            </Link>
            <Link
              component={RouterLink}
              to="/destinations/europe"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              🏰 Europe
            </Link>
            <Link
              component={RouterLink}
              to="/destinations/usa"
              color="inherit"
              sx={{
                display: 'block',
                mb: 0.5,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              🗽 États-Unis
            </Link>
          </Box>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              Suivez-nous
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FacebookIcon sx={{ cursor: 'pointer', '&:hover': { color: '#3b5998' } }} />
              <TwitterIcon sx={{ cursor: 'pointer', '&:hover': { color: '#1da1f2' } }} />
              <InstagramIcon sx={{ cursor: 'pointer', '&:hover': { color: '#e1306c' } }} />
            </Box>
          </Box>
        </Box>

        <Box sx={{ borderTop: '1px solid #444', pt: 2, textAlign: 'center' }}>
          <Typography color="textSecondary" sx={{ fontSize: '0.9rem' }}>
            © 2024 TravelPro. Tous droits réservés. | Email: info@travelpro.com | Tel: +33 1 23 45 67 89
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
