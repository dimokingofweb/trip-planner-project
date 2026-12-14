import { useContext, useState } from 'react'
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  Menu,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import MenuIcon from '@mui/icons-material/Menu'
import { AuthContext } from '../context/AuthContext'

export default function Navbar() {
  const ctx = useContext(AuthContext)
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const closeMobile = () => setMobileOpen(false)

  const links = [
    { label: 'Accueil', to: '/' },
    { label: 'Rechercher', to: '/search' },
    { label: '🚀 EDA Dashboard', to: '/event-dashboard' },
    { label: 'Réservations', to: '/reservations' },
    { label: 'Vols', to: '/flights' },
    { label: 'Paiement', to: '/payment' },
    { label: 'À propos', to: '/about' },
    { label: 'Contact', to: '/contact' },
    { label: 'Newsletter', to: '/newsletter' },
  ]

  const mobileDrawer = (
    <Box sx={{ width: { xs: 280, sm: 320 }, pt: 1 }} role="presentation">
      <Box sx={{ px: 2, pb: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight="bold">
          ✈️ TravelPro
        </Typography>
        <IconButton onClick={closeMobile} aria-label="Fermer le menu">
          <span aria-hidden="true">×</span>
        </IconButton>
      </Box>
      <Divider />
      <List>
        {links.map((link) => (
          <ListItemButton key={link.to} component={RouterLink} to={link.to} onClick={closeMobile}>
            <ListItemText primary={link.label} />
          </ListItemButton>
        ))}
        <ListItemButton onClick={closeMobile} component={RouterLink} to="/destinations/africa">
          <ListItemText primary="🌍 Afrique" />
        </ListItemButton>
        <ListItemButton onClick={closeMobile} component={RouterLink} to="/destinations/europe">
          <ListItemText primary="🏰 Europe" />
        </ListItemButton>
        <ListItemButton onClick={closeMobile} component={RouterLink} to="/destinations/usa">
          <ListItemText primary="🗽 États-Unis" />
        </ListItemButton>
      </List>
      <Divider />
      <List>
        {ctx?.user ? (
          <>
            <ListItemText sx={{ px: 2, py: 1 }} primary={ctx.user.name} secondary="Connecté" />
            <ListItemButton onClick={() => { ctx.logout(); closeMobile() }}>
              <ListItemText primary="Se déconnecter" />
            </ListItemButton>
          </>
        ) : (
          <>
            <ListItemButton component={RouterLink} to="/signin" onClick={closeMobile}>
              <ListItemText primary="Se connecter" />
            </ListItemButton>
            <ListItemButton component={RouterLink} to="/signup" onClick={closeMobile}>
              <ListItemText primary="Créer un compte" />
            </ListItemButton>
          </>
        )}
      </List>
    </Box>
  )

  return (
    <AppBar position="static">
      <Toolbar sx={{ minWidth: 0, gap: { xs: 1, md: 2 } }}>
        <Typography
          component={RouterLink}
          to="/"
          sx={{
            color: 'inherit',
            textDecoration: 'none',
            mr: { xs: 0, md: 1 },
            fontWeight: 'bold',
            fontSize: { xs: '1.25rem', md: '1.5rem' },
            whiteSpace: 'nowrap',
          }}
        >
          ✈️ TravelPro
        </Typography>

        {isMobile ? (
          <>
            <Box sx={{ flexGrow: 1 }} />
            <IconButton
              color="inherit"
              onClick={() => setMobileOpen(true)}
              aria-label="Ouvrir le menu"
              edge="end"
            >
              <MenuIcon />
            </IconButton>
            <Drawer anchor="right" open={mobileOpen} onClose={closeMobile}>
              {mobileDrawer}
            </Drawer>
          </>
        ) : (
          <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', gap: 0.25, alignItems: 'center', justifyContent: 'flex-end' }}>
          <Button color="inherit" component={RouterLink} to="/">
            Accueil
          </Button>
          <Button color="inherit" component={RouterLink} to="/search">
            Rechercher
          </Button>
          <Button color="inherit" component={RouterLink} to="/event-dashboard">
            🚀 EDA Dashboard
          </Button>

          {/* Destinations Menu */}
          <Button
            color="inherit"
            onClick={handleClick}
            endIcon={<ExpandMoreIcon />}
          >
            Destinations
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
          >
            <MenuItem onClick={handleClose} component={RouterLink} to="/destinations/africa">
              🌍 Afrique
            </MenuItem>
            <MenuItem onClick={handleClose} component={RouterLink} to="/destinations/europe">
              🏰 Europe
            </MenuItem>
            <MenuItem onClick={handleClose} component={RouterLink} to="/destinations/usa">
              🗽 États-Unis
            </MenuItem>
          </Menu>

          <Button color="inherit" component={RouterLink} to="/reservations">
            Réservations
          </Button>
          <Button color="inherit" component={RouterLink} to="/flights">
            Vols
          </Button>
          <Button color="inherit" component={RouterLink} to="/payment">
            Paiement
          </Button>
          <Button color="inherit" component={RouterLink} to="/about">
            À propos
          </Button>
          <Button color="inherit" component={RouterLink} to="/contact">
            Contact
          </Button>
          <Button color="inherit" component={RouterLink} to="/newsletter">
            Newsletter
          </Button>
          </Box>
        )}

        {!isMobile && ctx && ctx.user ? (
          <>
            <Typography sx={{ mr: 2, fontSize: '0.9rem' }}>
              {ctx.user.name}
            </Typography>
            <Button color="inherit" size="small" onClick={() => ctx.logout()}>
              Logout
            </Button>
          </>
        ) : !isMobile ? (
          <>
            <Button color="inherit" component={RouterLink} to="/signin">
              Sign in
            </Button>
            <Button color="inherit" component={RouterLink} to="/signup">
              Sign up
            </Button>
          </>
        ) : null}
      </Toolbar>
    </AppBar>
  )
}