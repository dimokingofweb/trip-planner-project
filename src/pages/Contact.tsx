import { FormEvent, ChangeEvent, useState } from 'react'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationOnIcon from '@mui/icons-material/LocationOn'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import UserDashboard from '../components/UserDashboard'

type ContactForm = {
  name: string
  email: string
  phone: string
  ext: string
  country: string
  city: string
  billingAddress1: string
  billingAddress2: string
  billingCity: string
  billingState: string
  billingZip: string
  shippingAddress1: string
  shippingAddress2: string
  shippingCity: string
  shippingState: string
  shippingZip: string
  message: string
}

const initialForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  ext: '',
  country: '',
  city: '',
  billingAddress1: '',
  billingAddress2: '',
  billingCity: '',
  billingState: '',
  billingZip: '',
  shippingAddress1: '',
  shippingAddress2: '',
  shippingCity: '',
  shippingState: '',
  shippingZip: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm)
  const [expanded, setExpanded] = useState<string | false>('personal')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleAccordionChange = (panel: string) => (_event: unknown, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    console.log('Message envoyé:', form)
    setSubmitted(true)
    setForm(initialForm)
    setExpanded(false)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3, gap: 2, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 1.5 }}>
            Concierge Trip Planner Sénégal
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, color: '#173f5f' }}>
            Contactez notre équipe voyage
          </Typography>
        </Box>
        <Chip
          icon={<AccessTimeIcon />}
          label="Ouvert 24/7 • Lun–Dim"
          color="primary"
          variant="outlined"
          sx={{ borderRadius: 2, px: 1, py: 0.5 }}
        />
      </Box>

      {submitted && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Message envoyé avec succès !
        </Alert>
      )}

      <Grid container spacing={4} alignItems="stretch">
        <Grid size={{ xs: 12, lg: 4 }}>
          <Paper elevation={0} sx={{ p: 4, height: '100%', borderRadius: 4, border: '1px solid rgba(0,0,0,0.08)', background: 'linear-gradient(135deg, #173f5f 0%, #2e7d89 100%)', color: 'white' }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                  Préparez votre prochaine escapade
                </Typography>
                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.86)' }}>
                  Dites-nous où vous voulez aller et nos spécialistes créeront un itinéraire personnalisé.
                </Typography>
              </Box>

              <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <PhoneIcon />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.74)' }}>Téléphone</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700 }}>+221 787039669</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <EmailIcon />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.74)' }}>Email</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700 }}>info@travelpro.com</Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <LocationOnIcon />
                  <Box>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.74)' }}>Adresse</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700 }}>123 Avenue cheich anta diop, Dakar, Sénégal</Typography>
                  </Box>
                </Box>
              </Stack>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.38)' }} />

              <Box>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.88)' }}>
                  Temps moyen de réponse
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>15 min</Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Paper elevation={0} sx={{ p: 3, borderRadius: 4, border: '1px solid rgba(0,0,0,0.08)', background: '#ffffff' }}>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, gap: 2, flexWrap: 'wrap' }}>
                <Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#173f5f' }}>
                    Partagez votre projet de voyage
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Remplissez les champs ci-dessous et nous vous recontacterons.
                  </Typography>
                </Box>
                <Chip label="Demande de voyage" color="secondary" variant="outlined" sx={{ borderRadius: 2 }} />
              </Box>

              <Box sx={{ border: '1px solid rgba(0,0,0,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                <Accordion disableGutters expanded={expanded === 'personal'} onChange={handleAccordionChange('personal')}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>Informations personnelles</AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField required fullWidth label="Nom" name="name" value={form.name} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField required fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Téléphone" name="phone" value={form.phone} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Extension" name="ext" value={form.ext} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Pays" name="country" value={form.country} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 6 }}>
                        <TextField fullWidth label="Ville / Province" name="city" value={form.city} onChange={handleChange} />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>

                <Accordion disableGutters expanded={expanded === 'billing'} onChange={handleAccordionChange('billing')}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>Adresse de facturation</AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Adresse 1" name="billingAddress1" value={form.billingAddress1} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Adresse 2" name="billingAddress2" value={form.billingAddress2} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Ville" name="billingCity" value={form.billingCity} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Région" name="billingState" value={form.billingState} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Code postal" name="billingZip" value={form.billingZip} onChange={handleChange} />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>

                <Accordion disableGutters expanded={expanded === 'shipping'} onChange={handleAccordionChange('shipping')}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>Adresse de livraison</AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Adresse 1" name="shippingAddress1" value={form.shippingAddress1} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField fullWidth label="Adresse 2" name="shippingAddress2" value={form.shippingAddress2} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Ville" name="shippingCity" value={form.shippingCity} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Région" name="shippingState" value={form.shippingState} onChange={handleChange} />
                      </Grid>
                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField fullWidth label="Code postal" name="shippingZip" value={form.shippingZip} onChange={handleChange} />
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion>
              </Box>

              <Box sx={{ mt: 3 }}>
                <TextField
                  fullWidth
                  label="Détails de la demande"
                  name="message"
                  multiline
                  minRows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre destination, vos dates, votre budget et votre style de voyage"
                />
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, gap: 2, flexWrap: 'wrap' }}>
                <Button type="button" variant="outlined" onClick={() => setForm(initialForm)}>
                  Réinitialiser
                </Button>
                <Button type="submit" variant="contained" sx={{ px: 4 }}>
                  Envoyer la demande
                </Button>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4 }}>
        <UserDashboard />
      </Box>
    </Container>
  )
}