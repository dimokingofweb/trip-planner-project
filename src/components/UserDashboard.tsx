import React, { useEffect, useRef, useState } from 'react'
import { Box, Paper, Typography, Button } from '@mui/material'

type Pos = { lng: number; lat: number }

export default function UserDashboard() {
  const mapContainer = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<any>(null)
  const markerRef = useRef<any>(null)
  const [connected, setConnected] = useState(false)
  const [speed, setSpeed] = useState(50) // km/h simulate
  const [eta, setEta] = useState<string>('calcul...')

  // Dakar centre -> AIBD (approx)
  const start: Pos = { lng: -17.4467, lat: 14.6928 }
  const dest: Pos = { lng: -17.4909, lat: 14.7394 }

  // add Mapbox CSS link if not present (so dev can see styles without manual import)
  useEffect(() => {
    const id = 'mapbox-gl-css'
    if (!document.getElementById(id)) {
      const link = document.createElement('link')
      link.id = id
      link.rel = 'stylesheet'
      link.href = 'https://unpkg.com/mapbox-gl/dist/mapbox-gl.css'
      document.head.appendChild(link)
    }
  }, [])

  useEffect(() => {
    let raf = 0
    let t = 0
    let socket: any = null

    async function init() {
      try {
        const mapboxgl = (await import('mapbox-gl')) as any
        const token = (import.meta as any).env.VITE_MAPBOX_TOKEN
        if (!token) {
          console.warn('VITE_MAPBOX_TOKEN non défini. Installez-le pour une carte Mapbox fonctionnelle.')
        }
        mapboxgl.accessToken = token || ''

        const map = new mapboxgl.Map({
          container: mapContainer.current!,
          style: 'https://api.maptiler.com/maps/streets/style.json?key=Get_Your_Own_Key',
          center: [(start.lng + dest.lng) / 2, (start.lat + dest.lat) / 2],
          zoom: 10
        })

        mapRef.current = map

        map.on('load', async () => {
          // add route line
          const route = {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: [
                [start.lng, start.lat],
                [dest.lng, dest.lat]
              ]
            }
          }

          map.addSource('route', { type: 'geojson', data: route })
          map.addLayer({
            id: 'route-line',
            type: 'line',
            source: 'route',
            paint: { 'line-color': '#0074D9', 'line-width': 4 }
          })

          // create marker
          const el = document.createElement('div')
          el.style.width = '32px'
          el.style.height = '32px'
          el.style.background = 'url(https://cdn-icons-png.flaticon.com/512/3135/3135715.png) no-repeat center/contain'
          el.style.transform = 'rotate(0deg)'

          const marker = new mapboxgl.Marker({ element: el }).setLngLat([start.lng, start.lat]).addTo(map)
          markerRef.current = marker
          setConnected(true)

          // try to connect to sim server (fallback to internal simulation)
          let connectedToServer = false
          try {
            const { io } = await import('socket.io-client')
            const url = (import.meta as any).env.VITE_SIM_SERVER_URL || 'http://localhost:3001'
            socket = io(url)
            socket.on('connect', () => {
              connectedToServer = true
              setConnected(true)
            })
            socket.on('position', (data: any) => {
              if (!data) return
              const { lat, lng, speed: s, heading } = data
              marker.setLngLat([lng, lat])
              setSpeed(s || 50)
              // compute ETA
              const remainingKm = haversineKm({ lat, lng }, dest)
              const etaMin = Math.max(0, Math.round((remainingKm / (s || 10)) * 60))
              setEta(`${etaMin} min`)
            })
            socket.on('disconnect', () => {
              console.log('sim server disconnected')
            })
          } catch (e) {
            // ignore - fall back to client-side simulation
          }

          if (!socket) {
            // simulate movement (linear interpolation)
            const steps = 300
            const intervalMs = 1000 / 30 // 30fps-ish

            function step() {
              t += 1
              const frac = Math.min(t / steps, 1)
              const lng = start.lng + (dest.lng - start.lng) * frac
              const lat = start.lat + (dest.lat - start.lat) * frac
              marker.setLngLat([lng, lat])
              // update ETA
              const remainingKm = haversineKm({ lat, lng }, dest)
              const etaMin = Math.max(0, Math.round((remainingKm / (speed || 10)) * 60))
              setEta(`${etaMin} min`)
              if (frac < 1) {
                raf = requestAnimationFrame(() => setTimeout(step, intervalMs))
              }
            }

            step()
          }
        })
      } catch (err) {
        console.error('Mapbox non installé. Exécutez `npm install mapbox-gl` et définissez VITE_MAPBOX_TOKEN.', err)
      }
    }

    init()

    return () => {
      cancelAnimationFrame(raf)
      if (mapRef.current) mapRef.current.remove()
      if (socket) socket.close && socket.close()
    }
  }, [speed])

  function haversineKm(a: Pos, b: Pos) {
    const R = 6371
    const toRad = (d: number) => (d * Math.PI) / 180
    const dLat = toRad(b.lat - a.lat)
    const dLon = toRad(b.lng - a.lng)
    const lat1 = toRad(a.lat)
    const lat2 = toRad(b.lat)

    const sinHalfLat = Math.sin(dLat / 2)
    const sinHalfLon = Math.sin(dLon / 2)
    const aa = sinHalfLat * sinHalfLat + sinHalfLon * sinHalfLon * Math.cos(lat1) * Math.cos(lat2)
    const c = 2 * Math.atan2(Math.sqrt(aa), Math.sqrt(1 - aa))
    return R * c
  }

  return (
    <Box sx={{ width: '100%', mt: 4 }}>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="h6">Suivi livraison — Dakar → AIBD</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Statut: {connected ? 'connecté (simulation)' : 'initialisation...'} • Vitesse: {speed} km/h • ETA: {eta}
        </Typography>
      </Paper>

      <Box sx={{ display: 'flex', gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <div ref={mapContainer} style={{ width: '100%', height: 460, borderRadius: 8, overflow: 'hidden' }} />
        </Box>

        <Paper sx={{ width: 280, p: 2, flexShrink: 0 }}>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>Détails du trajet</Typography>
          <Typography variant="body2">Origine: Dakar centre</Typography>
          <Typography variant="body2">Destination: Aéroport Blaise Diagne (DSS)</Typography>
          <Typography variant="body2">Véhicule: V-01</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
            <Button variant="contained" size="small" onClick={() => {
              if (!markerRef.current || !mapRef.current) return
              const lngLat = markerRef.current.getLngLat()
              mapRef.current.flyTo({ center: lngLat, zoom: 13 })
            }}>Centrer</Button>
            <Button variant="outlined" size="small" onClick={() => {
              setSpeed(s => Math.max(10, s - 10))
            }}>- V</Button>
            <Button variant="outlined" size="small" onClick={() => setSpeed(s => s + 10)}>+ V</Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  )
}
