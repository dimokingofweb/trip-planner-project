import { useContext, useState } from 'react'
import { AppBar, Toolbar, Button, Box, Typography, Menu, MenuItem } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { AuthContext } from '../../context/AuthContext'

export default function Navbar() {
  const ctx = useContext(AuthContext)
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          component={RouterLink}
          to="/"
          sx={{
            color: 'inherit',
            textDecoration: 'none',
            mr: 3,
            fontWeight: 'bold',
            fontSize: '1.5rem',
          }}
        >
          ✈️ TravelPro
        </Typography>

        <Box sx={{ flexGrow: 1, display: 'flex', gap: 0.5, alignItems: 'center' }}>
          <Button color="inherit" component={RouterLink} to="/">
            Accueil
          </Button>
          <Button color="inherit" component={RouterLink} to="/search">
            Rechercher
          </Button>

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

        {ctx && ctx.user ? (
          <>
            <Typography sx={{ mr: 2, fontSize: '0.9rem' }}>
              {ctx.user.name}
            </Typography>
            <Button color="inherit" size="small" onClick={() => ctx.logout()}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Button color="inherit" component={RouterLink} to="/signin">
              Sign in
            </Button>
            <Button color="inherit" component={RouterLink} to="/signup">
              Sign up
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}
