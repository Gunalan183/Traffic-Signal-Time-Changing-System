# Frontend - Adaptive Traffic Signal System

React.js frontend with Tailwind CSS for the Adaptive Traffic Signal System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

Application will open at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── TrafficLight.jsx      # Traffic signal animation
│   │   ├── CountdownTimer.jsx    # Timer component
│   │   ├── DensityCard.jsx       # Density display
│   │   └── Navbar.jsx            # Navigation
│   ├── pages/
│   │   ├── Home.jsx              # Landing page
│   │   ├── Simulation.jsx        # Simulation page
│   │   └── Dashboard.jsx         # Analytics page
│   ├── services/
│   │   └── api.js                # API calls
│   ├── App.jsx                   # Main component
│   └── main.jsx                  # Entry point
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Features

- Glassmorphism UI design
- Neon glow effects
- Smooth animations
- Responsive layout
- Real-time updates
- Chart.js integration
