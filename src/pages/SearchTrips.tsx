import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, Box, Typography, Paper, MenuItem } from '@mui/material'
import { getTrips } from '../services/api'
import type { Trip } from '../services/api'
import { COUNTRIES } from '../data/countries'

export default function SearchTrips() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Trip[]>([])
  const [allTrips, setAllTrips] = useState<Trip[]>([])
  const [suggestions, setSuggestions] = useState<{ name: string; id: string; region: string }[]>([])
  const allTripsRef = useRef<Trip[]>([])
  const nav = useNavigate()

  useEffect(() => {
    const load = async () => {
      try {
        const res = getTrips()
        const trips = res instanceof Promise ? await res : res
        setAllTrips(Array.isArray(trips) ? trips : [])
      } catch (err) {
        console.error('failed loading trips', err)
        setAllTrips([])
      }
    }
    load()
  }, [])

  useEffect(() => {
    allTripsRef.current = allTrips
  }, [allTrips])

  function doSearch(value: string) {
    const v = value.trim().toLowerCase()
    if (!v) {
      setResults([])
      setSuggestions([])
      return
    }

    // suggestions à partir des pays définis (COUNTRIES)
    const countrySug = COUNTRIES.filter(c => c.name.toLowerCase().includes(v)).map(c => ({
      name: c.name,
      id: c.id,
      region: c.region,
    }))
    setSuggestions(countrySug)

    // recherche dans les trips stockés (title / destination)
    const filtered = (allTripsRef.current || []).filter(
      t =>
        (t.title || '').toLowerCase().includes(v) ||
        (t.destination || '').toLowerCase().includes(v)
    )
    setResults(filtered)
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value
    setQuery(value)
    doSearch(value)
  }

  function handleSelectCountry(id: string) {
    // navigue vers la page de détail pays
    nav(`/country/${id}`)
  }

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Rechercher un voyage / destination
        </Typography>

        <TextField
          fullWidth
          value={query}
          onChange={handleChange}
          placeholder="Ex: Paris, Dakar, New York..."
          label="Destination ou titre"
        />

        {suggestions.length > 0 && (
          <Paper sx={{ mt: 1, maxHeight: 260, overflow: 'auto' }}>
            {suggestions.map(s => (
              <MenuItem key={s.id} onClick={() => handleSelectCountry(s.id)}>
                {s.name} — {s.region}
              </MenuItem>
            ))}
          </Paper>
        )}
      </Paper>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
        {results.length > 0 ? (
          results.map(trip => (
            <Paper key={trip.id} sx={{ p: 2 }}>
              <Typography variant="h6">{trip.title}</Typography>
              <Typography color="textSecondary">{trip.destination}</Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                {Array.isArray(trip.itinerary) ? trip.itinerary.length : 0} étapes
              </Typography>
            </Paper>
          ))
        ) : query.trim() ? (
          <Typography color="textSecondary">Aucun voyage trouvé — clique une suggestion pays pour voir ses détails.</Typography>
        ) : (
          <Typography color="textSecondary">Tape une destination pour chercher</Typography>
        )}
      </Box>
    </Box>
  )
}