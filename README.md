# Adaptive Traffic Signal Time Changing System

An intelligent web-based traffic management system that dynamically adjusts traffic signal timing based on simulated vehicle density using adaptive algorithms.

## 🚀 Features

- **Smart Traffic Detection**: Simulates vehicle density (0-100) and classifies into Low, Medium, and High traffic
- **Adaptive Signal Timing**: Dynamically calculates green signal duration based on traffic density
- **Live Signal Animation**: Real-time traffic light visualization with countdown timer
- **Auto Simulation Mode**: Automatic simulation every 30 seconds
- **Traffic Data Logging**: Stores all simulation data in MongoDB
- **Analytics Dashboard**: Comprehensive dashboard with charts and historical data
- **Multi-Lane Support**: Simulate traffic for 4 different lanes

## 🛠️ Tech Stack

### Frontend
- React.js 18
- Tailwind CSS (with glassmorphism design)
- Chart.js for data visualization
- Axios for API calls
- React Router for navigation
- Vite for build tooling

### Backend
- Python Flask (REST API)
- PyMongo for MongoDB integration
- Flask-CORS for cross-origin requests
- Python-dotenv for environment variables

### Database
- MongoDB (NoSQL database)

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn package manager
- pip (Python package manager)

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd adaptive-traffic-signal
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (optional but recommended)
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
# Edit the .env file with your MongoDB connection string
# Default: mongodb://localhost:27017/

# Start the Flask server
python app.py
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will run on `http://localhost:3000`

### 4. MongoDB Setup

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `backend/.env` with your connection string

## 📁 Project Structure

```
adaptive-traffic-signal/
│
├── backend/
│   ├── app.py                 # Flask application entry point
│   ├── config.py              # Configuration settings
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables
│   │
│   ├── routes/
│   │   ├── traffic_routes.py      # Traffic simulation endpoints
│   │   └── dashboard_routes.py    # Dashboard data endpoints
│   │
│   ├── services/
│   │   └── adaptive_logic.py      # Adaptive algorithm logic
│   │
│   └── models/
│       └── traffic_model.py       # MongoDB data model
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── TrafficLight.jsx      # Traffic signal animation
    │   │   ├── CountdownTimer.jsx    # Countdown timer component
    │   │   ├── DensityCard.jsx       # Traffic density display
    │   │   └── Navbar.jsx            # Navigation bar
    │   │
    │   ├── pages/
    │   │   ├── Home.jsx              # Landing page
    │   │   ├── Simulation.jsx        # Live simulation page
    │   │   └── Dashboard.jsx         # Analytics dashboard
    │   │
    │   ├── services/
    │   │   └── api.js                # API service layer
    │   │
    │   ├── App.jsx                   # Main app component
    │   ├── main.jsx                  # React entry point
    │   └── index.css                 # Global styles
    │
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## 🔌 API Endpoints

### Traffic Routes

**GET** `/api/generate-traffic?lane_id=Lane-1`
- Generates random traffic density
- Returns vehicle count, density level, and adaptive timing

**POST** `/api/log-traffic`
- Saves simulation data to MongoDB
- Body: `{ vehicle_count, density_level, green_time, lane_id }`

### Dashboard Routes

**GET** `/api/dashboard-data`
- Returns aggregated statistics
- Includes: total simulations, average density, peak traffic, history

## 🧮 Adaptive Algorithm Logic

```
1. Generate random vehicle count (0-100)

2. Classify density:
   - Low Traffic (0-30 vehicles)    → Green = 20 seconds
   - Medium Traffic (31-70 vehicles) → Green = 40 seconds
   - High Traffic (71-100 vehicles)  → Green = 60 seconds

3. Fixed yellow signal = 5 seconds

4. Calculate red signal = (green + yellow) × 3 lanes

5. Log data to MongoDB
```

## 🎨 UI Design

- **Theme**: Dark mode with glassmorphism
- **Colors**: Neon glow effects for traffic signals
- **Animations**: Smooth transitions and pulse effects
- **Responsive**: Mobile-friendly design
- **Modern**: Clean and intuitive interface

## 📊 Database Schema

**Collection**: `traffic_logs`

```javascript
{
  "_id": ObjectId,
  "vehicle_count": Number,      // 0-100
  "density_level": String,      // "Low", "Medium", "High"
  "green_time": Number,         // 20, 40, or 60 seconds
  "lane_id": String,            // "Lane-1", "Lane-2", etc.
  "created_at": ISODate         // Timestamp
}
```

## 🚦 Usage Guide

1. **Home Page**: View project overview and features
2. **Simulation Page**: 
   - Select a lane (Lane-1 to Lane-4)
   - Click "Run Simulation" for manual simulation
   - Enable "Auto Mode" for continuous simulation (every 30s)
   - Watch live traffic light animation
   - View real-time vehicle count and density
3. **Dashboard Page**:
   - View total simulations count
   - Check average traffic density
   - See peak traffic count
   - Analyze vehicle count history chart
   - Browse recent traffic logs table

## 🔐 Environment Variables

Create a `.env` file in the `backend` directory:

```env
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=traffic_system
COLLECTION_NAME=traffic_logs
```

## 🐛 Troubleshooting

**Backend not starting?**
- Ensure MongoDB is running
- Check if port 5000 is available
- Verify Python dependencies are installed

**Frontend not connecting to backend?**
- Ensure backend is running on port 5000
- Check CORS configuration in Flask
- Verify API_BASE_URL in `frontend/src/services/api.js`

**MongoDB connection error?**
- Check MongoDB service is running
- Verify connection string in `.env`
- Ensure database permissions are correct

## 🚀 Production Deployment

### Backend (Flask)
```bash
# Use gunicorn for production
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Frontend (React)
```bash
# Build for production
npm run build

# Serve the build folder using a static server
```

## 📝 Future Enhancements

- [ ] Real camera integration for actual vehicle detection
- [ ] AI/ML prediction for traffic patterns
- [ ] Multi-junction coordination
- [ ] Emergency vehicle priority system
- [ ] Weather-based timing adjustments
- [ ] Mobile app integration
- [ ] Export data as CSV/PDF
- [ ] User authentication and roles
- [ ] Real-time WebSocket updates

## 👨‍💻 Development

```bash
# Backend development
cd backend
python app.py

# Frontend development
cd frontend
npm run dev
```

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using React, Flask, and MongoDB**
