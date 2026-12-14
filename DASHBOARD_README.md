# Dashboard Suivi Livraison en Temps Réel (UserDashboard)

## Vue d'ensemble
Un composant React `UserDashboard.tsx` intégré dans la page **Contact** pour afficher le suivi temps réel d'une livraison de Dakar à l'aéroport Blaise Diagne via une carte Mapbox animée.

**Fonctionnalités :**
- ✅ Carte Mapbox animée avec trajet Dakar → AIBD
- ✅ Marqueur véhicule animé + heading (orientation)
- ✅ ETA calculé en temps réel (distance restante / vitesse)
- ✅ Panneau info latéral (véhicule, trajet, ETA)
- ✅ Contrôles : centrer sur véhicule, modifier vitesse
- ✅ Connexion Socket.IO optionnelle (fallback simulation locale)

---

## Démarrage Rapide

### 1. Installer les dépendances
```bash
npm install
```

**Dépendances ajoutées :**
- `mapbox-gl` (3.18.1+) — carte animée
- `socket.io-client` (4.7.2+) — client temps réel
- `socket.io` (4.7.2+) — serveur simulation
- `express` (4.x) — serveur HTTP pour sim-server

### 2. Démarrer le serveur de simulation (optionnel mais recommandé)
Dans **Terminal 1** :
```bash
npm run sim-server
```
→ Le serveur démarre sur `http://localhost:3001` et émet des positions simulées.

### 3. Démarrer l'app Vite
Dans **Terminal 2** :
```bash
npm run dev
```
→ L'app démarre sur `http://localhost:5176` (ou port suivant si occupé).

### 4. Accéder au dashboard
- Ouvrez [http://localhost:5176/contact](http://localhost:5176/contact)
- Le dashboard s'affiche sous le formulaire de contact
- Si le serveur sim est actif, vous verrez le marqueur se déplacer en temps réel

---

## Configuration

### Token Mapbox
Créez un fichier `.env` à la racine :
```
VITE_MAPBOX_TOKEN=pk.your_mapbox_token_here
```
(Récupérez votre token sur [mapbox.com](https://www.mapbox.com))

Si vous ne fournissez pas de token, la carte utilisera un style MapTiler gratuit (styles limités).

### URL Serveur Custom
Par défaut : `http://localhost:3001`  
Pour utiliser une autre URL :
```
VITE_SIM_SERVER_URL=http://192.168.1.10:3001
```

---

## Architecture

### `src/components/UserDashboard.tsx`
- Import dynamique de `mapbox-gl` + CSS
- Création de la carte avec route GeoJSON
- Try/catch sur Socket.IO : connexion au serveur ou fallback simulation locale
- Calcul d'ETA via formule haversine
- Mise à jour marker + ETA à chaque position reçue

### `server/sim-server.js`
- Serveur Node.js + Express + Socket.IO (ES modules)
- Simule mouvement linéaire Dakar → AIBD en 300 steps (300 secondes)
- Émet événement `position` toutes les secondes
- Champ `speed` simulé (45-55 km/h)

### `src/pages/Contact.tsx`
- Intégration du composant `UserDashboard` sous le formulaire
- Permet aux clients de voir le suivi pendant qu'ils remplissent la demande

---

## Format Données Socket.IO

**Event `position` (serveur → client) :**
```json
{
  "vehicleId": "v1",
  "lat": 14.69,
  "lng": -17.44,
  "speed": 50,
  "heading": 120,
  "ts": 1708614000000
}
```

---

## Troubleshooting

### Erreur : "socket.io-client not found"
```bash
npm install
# ou complètement clean :
rm -rf node_modules package-lock.json
npm install
```

### Erreur : "require is not defined ES module scope"
✅ **Corrigé** — `sim-server.js` utilise maintenant `import` au lieu de `require`.

### Port déjà utilisé (5173/5174/5175)
Vite essaie automatiquement les ports suivants. Si trop occupés :
```bash
npm run dev -- --port 3000
```

### Serveur sim ne se connecte pas
- Vérifiez que `npm run sim-server` est actif dans un autre terminal
- Testez l'URL : [http://localhost:3001](http://localhost:3001) (doit afficher erreur CORS page vide, c'est normal)
- Vérifiez `VITE_SIM_SERVER_URL` dans `.env`

### Carte Mapbox vide/noire
- Assurez-vous que Mapbox GL CSS est chargé (injecté via CDN dans le composant)
- Définissez `VITE_MAPBOX_TOKEN` pour un style officiel Mapbox
- Ou laissez le style par défaut MapTiler (gratuit)

---

## Déploiement

### Backend (Serveur Sim)
1. Hostez `server/sim-server.js` sur un serveur Node.js (Heroku, Railway, AWS EC2, etc.)
2. Définissez `VITE_SIM_SERVER_URL` côté client pour pointer vers l'URL serveur
3. Assurez-vous que CORS est activé (ou servez l'app depuis le même domaine)

### Frontend (App React)
```bash
npm run build
# Puis déployez le dossier `dist/` (Vercel, Netlify, GitHub Pages, etc.)
```

---

## Intégration Futur (Suggestions)

1. **Firebase Realtime** : Remplacez Socket.IO par Firestore pour éviter serveur backend
2. **WebSocket personnalisé** : Intégrez un vrai serveur de tracking GPS (ex: Traccar, OSM)
3. **Historique** : Stockez les positions dans une base de données et rejouer le trajet
4. **Multi-véhicules** : Gérez plusieurs délais simultanément
5. **Notifications** : Alertez le client si ETA retard ou arrivée imminente

---

## Fichiers Modifiés / Créés

- ✅ `src/components/UserDashboard.tsx` (nouveau)
- ✅ `src/pages/Contact.tsx` (intégration du composant)
- ✅ `server/sim-server.js` (nouveau)
- ✅ `package.json` (ajout dépendances + script sim-server)
- ✅ `.env` (à créer avec token Mapbox)

---

**Statut :** ✅ Prêt pour tests locaux et déploiement !
