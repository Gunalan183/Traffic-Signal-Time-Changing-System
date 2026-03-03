# Quick Setup Guide

Follow these steps to get the Adaptive Traffic Signal System running on your machine.

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v16+) - Check: `node --version`
- ✅ Python (v3.8+) - Check: `python --version`
- ✅ MongoDB - Check: `mongod --version`
- ✅ npm - Check: `npm --version`
- ✅ pip - Check: `pip --version`

## Step-by-Step Setup

### Step 1: Install MongoDB

**Windows:**
1. Download MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Run the installer
3. Start MongoDB service from Services or run `mongod`

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### Step 2: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install Python packages
pip install -r requirements.txt

# Verify .env file exists with correct settings
# Default settings should work for local MongoDB

# Start Flask server
python app.py
```

✅ Backend should now be running on http://localhost:5000

### Step 3: Frontend Setup

Open a NEW terminal window:

```bash
# Navigate to frontend folder
cd frontend

# Install Node packages
npm install

# Start React development server
npm start
```

✅ Frontend should now be running on http://localhost:3000

### Step 4: Verify Everything Works

1. Open browser to http://localhost:3000
2. Click "Start Simulation" button
3. Navigate to "Simulation" page
4. Click "Run Simulation"
5. Watch the traffic light animation
6. Go to "Dashboard" to see analytics

## Common Issues & Solutions

### Issue: MongoDB Connection Error

**Solution:**
- Ensure MongoDB is running: `mongod` or check Services
- Verify connection string in `backend/.env`
- Default: `mongodb://localhost:27017/`

### Issue: Port 5000 Already in Use

**Solution:**
```bash
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: Port 3000 Already in Use

**Solution:**
- Vite will automatically suggest port 3001
- Or kill the process using port 3000

### Issue: CORS Error

**Solution:**
- Ensure Flask backend is running
- Check flask-cors is installed: `pip install flask-cors`
- Verify CORS is enabled in `backend/app.py`

### Issue: Module Not Found

**Backend:**
```bash
pip install -r requirements.txt
```

**Frontend:**
```bash
npm install
```

## Testing the Application

### Test Backend API

```bash
# Test generate traffic endpoint
curl http://localhost:5000/api/generate-traffic

# Test dashboard endpoint
curl http://localhost:5000/api/dashboard-data
```

### Test Frontend

1. Home page should load with project description
2. Simulation page should show traffic light
3. Dashboard should display statistics (after running simulations)

## Production Deployment

### Backend (Flask)

```bash
# Install gunicorn
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (React)

```bash
# Build for production
npm run build

# Serve the dist folder
npm install -g serve
serve -s dist
```

## Environment Variables

### Backend (.env)

```env
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=traffic_system
COLLECTION_NAME=traffic_logs
```

### Frontend (Optional)

Create `.env` in frontend folder:
```env
VITE_API_URL=http://localhost:5000/api
```

## Database Verification

Check if data is being saved:

```bash
# Open MongoDB shell
mongosh

# Switch to database
use traffic_system

# View collections
show collections

# View traffic logs
db.traffic_logs.find().pretty()

# Count documents
db.traffic_logs.countDocuments()
```

## Next Steps

1. Run multiple simulations
2. Enable Auto Mode for continuous simulation
3. Check Dashboard for analytics
4. Experiment with different lanes
5. Monitor MongoDB for data persistence

## Support

If you encounter any issues:
1. Check the console for error messages
2. Verify all services are running
3. Check MongoDB connection
4. Ensure all dependencies are installed
5. Review the main README.md for detailed documentation

---

Happy coding! 🚦
