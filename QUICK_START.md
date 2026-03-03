# Quick Start Guide

Get the Adaptive Traffic Signal System running in 5 minutes!

## Prerequisites

Make sure you have installed:
- ✅ Python 3.8+
- ✅ Node.js 16+
- ✅ MongoDB

## Option 1: Automated Start (Windows)

### Start Everything at Once
```bash
start-all.bat
```

This will open two terminal windows:
- Backend server on http://localhost:5000
- Frontend server on http://localhost:3000

### Start Individually
```bash
# Terminal 1 - Backend
start-backend.bat

# Terminal 2 - Frontend
start-frontend.bat
```

## Option 2: Automated Start (macOS/Linux)

```bash
# Make scripts executable
chmod +x start-backend.sh start-frontend.sh

# Terminal 1 - Backend
./start-backend.sh

# Terminal 2 - Frontend
./start-frontend.sh
```

## Option 3: Manual Start

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## Verify Installation

1. Open browser to http://localhost:3000
2. You should see the home page
3. Click "Start Simulation" or navigate to "Simulation"
4. Click "Run Simulation" button
5. Watch the traffic light animation!

## Troubleshooting

### MongoDB Not Running?
```bash
# Windows: Start MongoDB service
net start MongoDB

# macOS:
brew services start mongodb-community

# Linux:
sudo systemctl start mongodb
```

### Port Already in Use?
- Backend (5000): Change port in `backend/app.py`
- Frontend (3000): Vite will suggest alternative port

### Dependencies Not Installing?
```bash
# Backend
pip install --upgrade pip
pip install -r requirements.txt

# Frontend
npm cache clean --force
npm install
```

## Next Steps

1. ✅ Run your first simulation
2. ✅ Enable Auto Mode for continuous simulation
3. ✅ Check the Dashboard for analytics
4. ✅ Try different lanes (Lane-1 to Lane-4)
5. ✅ Monitor MongoDB for data persistence

## Need Help?

- Check `SETUP_GUIDE.md` for detailed instructions
- Read `README.md` for full documentation
- Review `PROJECT_OVERVIEW.md` for architecture details

---

Happy simulating! 🚦
