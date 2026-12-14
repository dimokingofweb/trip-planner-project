import { Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { Box, Container, IconButton, Tooltip } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import { AuthProvider } from './context/AuthContext'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './pages/Dashboard'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import SearchTrips from './pages/SearchTrips'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Newsletter from './pages/Newsletter'
import CountryDetail from './pages/CountryDetail'
import Destination from './pages/Destination'
import Vols from './pages/Vols'
import Paiement from './pages/Paiement'
import Reservation from './pages/Reservation'
import EventDashboard from './pages/EventDashboard'



// Placeholder continent pages left as-is
const DestinationsAfrica = () => <div style={{ padding: 24 }}>🌍 Destinations Afrique (à compléter)</div>
const DestinationsEurope = () => <div style={{ padding: 24 }}>🏰 Destinations Europe (à compléter)</div>
const DestinationsUSA = () => <div style={{ padding: 24 }}>🗽 Destinations États-Unis (à compléter)</div>

export default function App() {
  const navigate = useNavigate()

  return (
    <AuthProvider>
      <Container maxWidth="lg" sx={{ mt: 4, minHeight: '80vh' }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 1, mb: 2 }}>
          <Tooltip title="Retour">
            <IconButton color="primary" aria-label="Retourner à la page précédente" onClick={() => navigate(-1)}>
              <ArrowBackIosNewIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Page suivante">
            <IconButton color="primary" aria-label="Aller à la page suivante" onClick={() => navigate(1)}>
              <ArrowForwardIosIcon />
            </IconButton>
          </Tooltip>
        </Box>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchTrips />} />
          <Route path="/country/:id" element={<CountryDetail />} />
          <Route path="/reservations" element={<Reservation />} />
          <Route path="/flights" element={<Vols />} />
          <Route path="/payment" element={<Paiement />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/destinations/africa" element={<Destination regionFilter="africa" />} />
          <Route path="/destinations/europe" element={<Destination regionFilter="europe" />} />
          <Route path="/destinations/usa" element={<Destination regionFilter="usa" />} />

          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          <Route path="/event-dashboard" element={<EventDashboard />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
      <Footer />
    </AuthProvider>
  )
}