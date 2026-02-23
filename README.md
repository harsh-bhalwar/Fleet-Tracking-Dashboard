# 🚛 Fleet Tracking Dashboard

A real-time fleet monitoring dashboard built with **React** and **Tailwind CSS**, consuming a live REST API and WebSocket feed to track vehicle locations, statuses, and statistics.

---

## 📸 Preview

| Dashboard | Vehicle Detail |
|-----------|----------------|
| Vehicle list with live status, speed, ETA, and location | Click any row to open a detailed modal with battery, fuel, driver info |

---

## ✨ Features

- **Live vehicle table** — displays all fleet vehicles with status, speed, destination, ETA, last update, and GPS coordinates
- **Fleet statistics** — total fleet size, average speed, moving count, and last update time
- **Status filtering** — filter vehicles by All / Idle / En Route / Delivered with live counts
- **Vehicle detail modal** — click any row to fetch and display full vehicle info including battery level, fuel level, and driver contact
- **WebSocket integration** — receives vehicle updates pushed every ~3 minutes, merges them into state, and shows a live countdown to the next update
- **Auto-reconnect** — WebSocket automatically reconnects on disconnect with a 5-second retry
- **Connection indicator** — header shows live/reconnecting status in real time

---

## 🗂 Project Structure

```
src/
├── App.jsx                    # Entry point
├── Main.jsx                   # Root orchestrator — state, data fetching, layout composition
│
├── components/
│   ├── Header.jsx             # Top navbar with WebSocket status indicator
│   ├── Sidebar.jsx            # Status filter buttons + fleet statistics cards
│   ├── VehiclesTable.jsx      # Main data table with loading / error / empty states
│   ├── VehicleModal.jsx       # Detail modal shown on vehicle row click
│   ├── StatusBadge.jsx        # Reusable status pill (Idle / En Route / Delivered)
│   └── LevelBar.jsx           # Reusable color-coded progress bar (battery & fuel)
│
├── hooks/
│   └── useWebSocket.js        # WebSocket lifecycle — connect, reconnect, message handler
│
└── utils/
    ├── api.js                 # All REST API fetch functions
    ├── constants.js           # Base URLs, status config, filter definitions
    └── formatters.js          # Date, time, coordinate, and countdown formatters
```

---

## 🔌 API Reference

**Base URL:** `https://case-study-26cf.onrender.com`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/vehicles` | Fetch all vehicles |
| `GET` | `/api/vehicles/{id}` | Fetch a single vehicle by ID |
| `GET` | `/api/vehicles/status/{status}` | Fetch vehicles filtered by status (`idle`, `en_route`, `delivered`) |
| `GET` | `/api/statistics` | Fetch fleet-wide statistics |

**WebSocket URL:** `wss://case-study-26cf.onrender.com`
- Pushes vehicle update payloads approximately every 3 minutes
- Payload is either a single `Vehicle` object or an array of `Vehicle` objects

### Vehicle Schema

```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "vehicleNumber": "FL-001",
  "driverName": "John Smith",
  "driverPhone": "+1234567890",
  "status": "en_route",
  "destination": "Downtown Office Building",
  "currentLocation": { "lat": 37.7749, "lng": -122.4194 },
  "speed": 45,
  "lastUpdated": "2025-08-18T10:30:00.000Z",
  "estimatedArrival": "2025-08-18T11:30:00.000Z",
  "batteryLevel": 85,
  "fuelLevel": 75
}
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn
- Create React App project with Tailwind CSS configured

### Installation

```bash
# Clone or copy the project files into your CRA project's src/ directory

# Install dependencies (no additional packages needed for WebSocket)
npm install
```

### Running the App

```bash
npm start
```

The app will be available at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

---

## ⚙️ Tailwind CSS Setup

Make sure your `tailwind.config.js` includes the `src` directory:

```js
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Tailwind CSS | Utility-first styling |
| Native WebSocket API | Real-time vehicle updates (no extra library needed) |
| Fetch API | REST API calls (no extra library needed) |
| DM Sans / DM Mono | Typography (loaded via Google Fonts) |

---

## 🧠 Architecture Notes

### State Management
All state lives in `Main.jsx` and is passed down via props. No external state library (Redux, Zustand, etc.) is needed given the scope of the app.

### WebSocket Merging Strategy
When a WebSocket update arrives, incoming vehicles are merged into the existing list by `id` using a `Map`, so only updated vehicles are replaced and the rest remain untouched.

```js
setVehicles((prev) => {
  const map = new Map(prev.map((v) => [v.id, v]));
  updated.forEach((v) => map.set(v.id, v));
  return Array.from(map.values());
});
```

### Filter + API Interaction
Selecting a status filter calls the dedicated `/api/vehicles/status/{status}` endpoint rather than filtering client-side, keeping the data fresh and consistent with the server state.

---

## 📝 Notes

- The backend is hosted on Render's free tier and may take **20–30 seconds to cold start** on first load.
- If you encounter CORS issues in local development, add this to `package.json` and set `BASE_URL = ""` in `utils/constants.js`:
  ```json
  "proxy": "https://case-study-26cf.onrender.com"
  ```
  Note: the proxy only applies to HTTP requests — keep the full `wss://` URL for WebSocket.
