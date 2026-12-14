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
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { fetchFlightsForDestination, Flight } from '../services/flights'
import { COUNTRIES, Country } from '../data/countries'

type DestinationData = Country

export default function Destination() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string | null>(null)
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null)
  const [flights, setFlights] = useState<Record<string, Flight[]>>({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const alphabet = useMemo(() => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), [])

  const filtered = useMemo(() => {
    let list = COUNTRIES
    if (selectedLetter) {
      list = list.filter((c) => c.name.charAt(0).toUpperCase() === selectedLetter)
    }
    if (query.trim()) {
      list = list.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    }
    return list
  }, [query, selectedLetter])

  useEffect(() => {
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
        </CardContent>
      </Card>

      {filtered.map((dest) => (
        <Box key={dest.id} sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ mb: 1 }}>
            {dest.name}
          </Typography>

          <Typography sx={{ mb: 1 }}>{dest.description}</Typography>

          <TableContainer component={Paper}>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Vol</TableCell>
                  <TableCell>Heure</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(flights[dest.id] || []).map((f) => (
                  <TableRow key={f.id}>
                    <TableCell>{f.flight}</TableCell>
                    <TableCell>{f.time}</TableCell>
                    <TableCell>{f.date}</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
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
      ))}
    </Box>
  )
}
