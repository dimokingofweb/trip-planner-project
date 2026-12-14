import { useState } from 'react'
import { Container, Box, TextField, Button, Typography, Paper, Alert } from '@mui/material'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    console.log('Inscrit à la newsletter:', email)
    // Sauvegarder en localStorage ou envoyer à un serveur
    const emails = JSON.parse(localStorage.getItem('newsletter_emails') || '[]') as string[]
    emails.push(email)
    localStorage.setItem('newsletter_emails', JSON.stringify(emails))
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>
        Newsletter TravelPro
      </Typography>
      <Typography color="textSecondary" sx={{ mb: 3, textAlign: 'center' }}>
        Recevez nos meilleures offres et conseils de voyage directement dans votre boîte mail
      </Typography>

      {subscribed && <Alert severity="success" sx={{ mb: 2 }}>Inscription réussie !</Alert>}

      <Paper sx={{ p: 3 }}>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Votre email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" fullWidth>
            S'inscrire
          </Button>
        </Box>
      </Paper>
    </Container>
  )
}