import express from 'express'
import http from 'http'
import { Server } from 'socket.io'
import { EventEmitter } from 'events'

const app = express()
const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
const eventEmitter = new EventEmitter() // Bus d'événements

const PORT = process.env.PORT || 3001

// Middleware pour parser JSON
app.use(express.json())

// Servir une page HTML statique pour visualiser les événements
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="fr">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Architecture Pilotée par Événements - Trip Planner</title>
      <script src="/socket.io/socket.io.js"></script>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          padding: 20px;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        header {
          text-align: center;
          color: white;
          margin-bottom: 30px;
        }
        h1 { font-size: 2.5em; margin-bottom: 10px; }
        .subtitle { font-size: 1.1em; opacity: 0.9; }
        .content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 20px;
        }
        .panel {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        .panel h2 {
          color: #667eea;
          margin-bottom: 15px;
          font-size: 1.3em;
          border-bottom: 2px solid #667eea;
          padding-bottom: 10px;
        }
        .form-group {
          margin-bottom: 15px;
        }
        label {
          display: block;
          margin-bottom: 5px;
          color: #333;
          font-weight: 500;
        }
        input, textarea {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
          font-size: 1em;
          font-family: inherit;
        }
        input:focus, textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 5px rgba(102, 126, 234, 0.5);
        }
        button {
          width: 100%;
          padding: 12px;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 5px;
          font-size: 1em;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        button:hover {
          background: #764ba2;
        }
        button:active {
          transform: scale(0.98);
        }
        .events-log {
          max-height: 400px;
          overflow-y: auto;
          background: #f9f9f9;
          border-radius: 5px;
          padding: 10px;
        }
        .event-item {
          padding: 12px;
          margin-bottom: 10px;
          background: white;
          border-left: 4px solid #667eea;
          border-radius: 4px;
          font-size: 0.9em;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
          animation: slideIn 0.3s ease-in;
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .event-item.trip_created {
          border-left-color: #4caf50;
          background: #f1f8f4;
        }
        .event-item.payment_confirmed {
          border-left-color: #ff9800;
          background: #fff7f1;
        }
        .event-item.position {
          border-left-color: #2196f3;
          background: #f0f7ff;
        }
        .event-type {
          font-weight: 600;
          color: #667eea;
          margin-bottom: 5px;
        }
        .event-time {
          font-size: 0.8em;
          color: #999;
          margin-top: 5px;
        }
        .event-data {
          color: #555;
          font-size: 0.85em;
          white-space: pre-wrap;
          word-break: break-word;
          margin-top: 5px;
        }
        .status-indicator {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #ccc;
          margin-right: 8px;
          animation: pulse 2s infinite;
        }
        .status-indicator.connected {
          background: #4caf50;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .status {
          margin-bottom: 15px;
          padding: 10px;
          background: #f0f0f0;
          border-radius: 5px;
          font-size: 0.9em;
        }
        @media (max-width: 768px) {
          .content { grid-template-columns: 1fr; }
          h1 { font-size: 1.8em; }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <h1>🚀 Architecture Pilotée par Événements</h1>
          <p class="subtitle">Trip Planner - Dashboard en Temps Réel</p>
        </header>

        <div class="content">
          <!-- Panneau de création de voyages -->
          <div class="panel">
            <h2>✈️ Créer un Voyage</h2>
            <div class="form-group">
              <label for="destination">Destination:</label>
              <input type="text" id="destination" placeholder="Ex: Paris, Tokyo...">
            </div>
            <div class="form-group">
              <label for="userId">ID Utilisateur:</label>
              <input type="text" id="userId" placeholder="Ex: user123">
            </div>
            <div class="form-group">
              <label for="date">Date:</label>
              <input type="date" id="date">
            </div>
            <button onclick="createTrip()">Créer le Voyage</button>
          </div>

          <!-- Panneau de paiement -->
          <div class="panel">
            <h2>💳 Confirmer un Paiement</h2>
            <div class="form-group">
              <label for="paymentId">ID Paiement:</label>
              <input type="text" id="paymentId" placeholder="Ex: pay123">
            </div>
            <div class="form-group">
              <label for="amount">Montant (€):</label>
              <input type="number" id="amount" placeholder="500" min="0">
            </div>
            <div class="form-group">
              <label for="tripId">ID Voyage:</label>
              <input type="text" id="tripId" placeholder="Ex: trip456">
            </div>
            <button onclick="confirmPayment()">Confirmer le Paiement</button>
          </div>
        </div>

        <!-- Panneau des événements -->
        <div class="panel">
          <h2>📡 Journal des Événements en Temps Réel</h2>
          <div class="status">
            <span class="status-indicator connected" id="statusIndicator"></span>
            <span id="statusText">Connexion établie</span>
          </div>
          <div class="events-log" id="eventsList">
            <div style="color: #999; text-align: center; padding: 20px;">En attente d'événements...</div>
          </div>
        </div>
      </div>

      <script>
        const socket = io();
        let eventCount = 0;

        // Gestion de la connexion
        socket.on('connect', () => {
          updateStatus('Connecté au serveur', true);
          console.log('Connecté au serveur EDA');
        });

        socket.on('disconnect', () => {
          updateStatus('Déconnecté du serveur', false);
          console.log('Déconnecté du serveur');
        });

        // Recevoir les événements en temps réel
        socket.on('event', (data) => {
          addEventToLog(data.type, data.payload);
        });

        // Créer un voyage
        async function createTrip() {
          const destination = document.getElementById('destination').value;
          const userId = document.getElementById('userId').value;
          const date = document.getElementById('date').value;

          if (!destination || !userId) {
            alert('Veuillez remplir tous les champs');
            return;
          }

          try {
            const response = await fetch('/api/trips', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ destination, userId, date })
            });
            const data = await response.json();
            console.log('Voyage créé:', data);
            document.getElementById('destination').value = '';
            document.getElementById('userId').value = '';
            document.getElementById('date').value = '';
          } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la création du voyage');
          }
        }

        // Confirmer un paiement
        async function confirmPayment() {
          const paymentId = document.getElementById('paymentId').value;
          const amount = document.getElementById('amount').value;
          const tripId = document.getElementById('tripId').value;

          if (!paymentId || !amount || !tripId) {
            alert('Veuillez remplir tous les champs');
            return;
          }

          try {
            const response = await fetch('/api/payments', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: paymentId, amount: parseInt(amount), tripId })
            });
            const data = await response.json();
            console.log('Paiement confirmé:', data);
            document.getElementById('paymentId').value = '';
            document.getElementById('amount').value = '';
            document.getElementById('tripId').value = '';
          } catch (error) {
            console.error('Erreur:', error);
            alert('Erreur lors de la confirmation du paiement');
          }
        }

        // Ajouter un événement au journal
        function addEventToLog(type, payload) {
          const eventsList = document.getElementById('eventsList');
          
          // Supprimer le message "En attente" si c'est le premier événement
          if (eventCount === 0) {
            eventsList.innerHTML = '';
          }
          eventCount++;

          const eventItem = document.createElement('div');
          eventItem.className = \`event-item \${type}\`;
          
          const now = new Date().toLocaleTimeString('fr-FR');
          
          eventItem.innerHTML = \`
            <div class="event-type">📍 \${type}</div>
            <div class="event-data">\${JSON.stringify(payload, null, 2)}</div>
            <div class="event-time">\${now}</div>
          \`;
          
          eventsList.insertBefore(eventItem, eventsList.firstChild);
          
          // Limiter à 50 événements affichés
          while (eventsList.children.length > 50) {
            eventsList.removeChild(eventsList.lastChild);
          }
        }

        // Mettre à jour le statut
        function updateStatus(message, connected) {
          document.getElementById('statusText').textContent = message;
          const indicator = document.getElementById('statusIndicator');
          if (connected) {
            indicator.classList.add('connected');
          } else {
            indicator.classList.remove('connected');
          }
        }
      </script>
    </body>
    </html>
  `);
});

// Route pour créer un voyage (exemple EDA)
app.post('/trips', (req, res) => {
  const trip = req.body // Supposons { destination, userId, etc. }
  console.log('Voyage créé:', trip)

  // Publier l'événement 'trip_created'
  eventEmitter.emit('trip_created', trip)

  res.status(201).json({ message: 'Voyage créé avec succès', trip })
})

// Route pour confirmer un paiement
app.post('/payments', (req, res) => {
  const payment = req.body // { id, amount, tripId }
  console.log('Paiement traité:', payment)

  // Publier l'événement 'payment_confirmed'
  eventEmitter.emit('payment_confirmed', payment)

  res.status(200).json({ message: 'Paiement confirmé', payment })
})

const start = { lat: 14.6928, lng: -17.4467 }
const dest = { lat: 14.7394, lng: -17.4909 }

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }

io.on('connection', socket => {
  console.log('client connected', socket.id)

  let step = 0
  const steps = 300
  const interval = setInterval(() => {
    step = clamp(step + 1, 0, steps)
    const frac = step / steps
    const lat = start.lat + (dest.lat - start.lat) * frac
    const lng = start.lng + (dest.lng - start.lng) * frac
    const speed = 50 + Math.round((Math.random() - 0.5) * 10)
    const heading = Math.round(Math.random() * 360)

    socket.emit('position', {
      vehicleId: 'v1',
      lat,
      lng,
      speed,
      heading,
      ts: Date.now()
    })

    if (frac >= 1) {
      clearInterval(interval)
    }
  }, 1000)

  socket.on('disconnect', () => {
    clearInterval(interval)
    console.log('client disconnected', socket.id)
  })
})

// Écouteurs d'événements (consommateurs)
eventEmitter.on('trip_created', (trip) => {
  console.log('Événement trip_created reçu:', trip)
  // Ici, on pourrait envoyer une notification, mettre à jour une DB, etc.
  // Exemple : Simuler l'envoi d'un email
  console.log(`Notification envoyée à l'utilisateur ${trip.userId} pour le voyage vers ${trip.destination}`)
  
  // Diffuser l'événement aux clients connectés
  io.emit('event', {
    type: 'trip_created',
    payload: trip,
    timestamp: new Date().toISOString()
  })
})

// Autres événements possibles (ex. pour paiements)
eventEmitter.on('payment_confirmed', (payment) => {
  console.log('Paiement confirmé:', payment)
  // Réaction : Confirmer la réservation
  console.log('Réservation confirmée pour le paiement ID:', payment.id)
  
  // Diffuser l'événement aux clients connectés
  io.emit('event', {
    type: 'payment_confirmed',
    payload: payment,
    timestamp: new Date().toISOString()
  })
})

server.listen(PORT, () => console.log(`sim-server listening on http://localhost:${PORT}`))
