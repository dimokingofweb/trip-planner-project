import React, { useState, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';
import './EventDashboard.css';

interface EventData {
  type: string;
  payload: any;
  timestamp: string;
}

const EventDashboard: React.FC = () => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [events, setEvents] = useState<EventData[]>([]);
  const [tripForm, setTripForm] = useState({
    destination: '',
    userId: '',
    date: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    id: '',
    amount: '',
    tripId: ''
  });

  useEffect(() => {
    // Connexion au serveur EDA avec reconnexion automatique
    const newSocket = io('http://localhost:3001', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('✅ Connecté au serveur EDA');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('❌ Déconnecté du serveur');
    });

    newSocket.on('connect_error', (error) => {
      console.error('❌ Erreur de connexion socket:', error);
    });

    // Recevoir les événements
    newSocket.on('event', (data: EventData) => {
      setEvents(prev => [data, ...prev.slice(0, 49)]); // Garder les 50 derniers
    });

    return () => {
      newSocket.close();
    };
  }, []);

  const createTrip = async () => {
    if (!tripForm.destination || !tripForm.userId) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      const response = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tripForm)
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Voyage créé:', data);
      setTripForm({ destination: '', userId: '', date: '' });
      alert('✅ Voyage créé avec succès');
    } catch (error) {
      console.error('❌ Erreur:', error);
      alert(`Erreur: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    }
  };

  const confirmPayment = async () => {
    if (!paymentForm.id || !paymentForm.amount || !paymentForm.tripId) {
      alert('Veuillez remplir tous les champs');
      return;
    }

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: paymentForm.id,
          amount: parseInt(paymentForm.amount),
          tripId: paymentForm.tripId
        })
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Paiement confirmé:', data);
      setPaymentForm({ id: '', amount: '', tripId: '' });
      alert('✅ Paiement confirmé avec succès');
    } catch (error) {
      console.error('❌ Erreur:', error);
      alert(`Erreur: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    }
  };

  return (
    <div className="eda-dashboard">
      <header className="eda-header">
        <h1>🚀 Architecture Pilotée par Événements</h1>
        <p className="eda-subtitle">Trip Planner - Dashboard en Temps Réel</p>
        <div className="connection-status">
          <span className={`status-indicator ${isConnected ? 'connected' : ''}`}></span>
          <span>{isConnected ? 'Connecté au serveur EDA' : 'Déconnecté'}</span>
        </div>
      </header>

      <div className="eda-content">
        {/* Panneau de création de voyages */}
        <div className="eda-panel">
          <h2>✈️ Créer un Voyage</h2>
          <div className="form-group">
            <label>Destination:</label>
            <input
              type="text"
              value={tripForm.destination}
              onChange={(e) => setTripForm({...tripForm, destination: e.target.value})}
              placeholder="Ex: Paris, Tokyo..."
            />
          </div>
          <div className="form-group">
            <label>ID Utilisateur:</label>
            <input
              type="text"
              value={tripForm.userId}
              onChange={(e) => setTripForm({...tripForm, userId: e.target.value})}
              placeholder="Ex: user123"
            />
          </div>
          <div className="form-group">
            <label>Date:</label>
            <input
              type="date"
              value={tripForm.date}
              onChange={(e) => setTripForm({...tripForm, date: e.target.value})}
            />
          </div>
          <button onClick={createTrip} className="eda-button">Créer le Voyage</button>
        </div>

        {/* Panneau de paiement */}
        <div className="eda-panel">
          <h2>💳 Confirmer un Paiement</h2>
          <div className="form-group">
            <label>ID Paiement:</label>
            <input
              type="text"
              value={paymentForm.id}
              onChange={(e) => setPaymentForm({...paymentForm, id: e.target.value})}
              placeholder="Ex: pay123"
            />
          </div>
          <div className="form-group">
            <label>Montant (€):</label>
            <input
              type="number"
              value={paymentForm.amount}
              onChange={(e) => setPaymentForm({...paymentForm, amount: e.target.value})}
              placeholder="500"
              min="0"
            />
          </div>
          <div className="form-group">
            <label>ID Voyage:</label>
            <input
              type="text"
              value={paymentForm.tripId}
              onChange={(e) => setPaymentForm({...paymentForm, tripId: e.target.value})}
              placeholder="Ex: trip456"
            />
          </div>
          <button onClick={confirmPayment} className="eda-button">Confirmer le Paiement</button>
        </div>
      </div>

      {/* Panneau des événements */}
      <div className="eda-panel full-width">
        <h2>📡 Journal des Événements en Temps Réel</h2>
        <div className="events-log">
          {events.length === 0 ? (
            <div className="no-events">En attente d'événements...</div>
          ) : (
            events.map((event, index) => (
              <div key={index} className={`event-item ${event.type}`}>
                <div className="event-type">📍 {event.type}</div>
                <div className="event-data">{JSON.stringify(event.payload, null, 2)}</div>
                <div className="event-time">
                  {new Date(event.timestamp).toLocaleTimeString('fr-FR')}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default EventDashboard;