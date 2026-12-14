import { useState, useContext } from 'react'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import { Container, Box, Paper, TextField, Button, Typography, Link } from '@mui/material'
import { AuthContext } from '../context/AuthContext'

export default function SignIn() {
  const [name, setName] = useState('')
  const ctx = useContext(AuthContext)!
  const nav = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    ctx.login(name.trim())
    nav('/')
  }

  return (
    <Container maxWidth="xs">
      <Box sx={{ mt: 8 }}>
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" sx={{ mb: 2, textAlign: 'center' }}>
            Se connecter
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
              Se connecter
            </Button>
          </Box>
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Link component={RouterLink} to="/signup">
              Pas de compte ? S'inscrire
            </Link>
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}
