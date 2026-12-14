import { useState } from 'react'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import { Container, Box, Paper, TextField, Button, Typography, Link } from '@mui/material'

export default function SignUp() {
  const [name, setName] = useState('')
  const nav = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const usersRaw = localStorage.getItem('users_v1')
    const users = usersRaw ? JSON.parse(usersRaw) as string[] : []
    users.push(name.trim())
    localStorage.setItem('users_v1', JSON.stringify(users))

    nav('/signin')
  }

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
            S'inscrire
          </Typography>
          <Box component="form" onSubmit={submit}>
            <TextField
              fullWidth
              label="Nom"
              value={name}
              onChange={e => setName(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button type="submit" variant="contained" fullWidth>
              Créer un compte
            </Button>
          </Box>
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Link component={RouterLink} to="/signin">
              Déjà inscrit ? Se connecter
            </Link>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}
