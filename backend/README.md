# Backend - Adaptive Traffic Signal System

Flask REST API for the Adaptive Traffic Signal System.

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Configure environment variables in `.env`:
```env
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=traffic_system
COLLECTION_NAME=traffic_logs
```

4. Run the server:
```bash
python app.py
```

Server will start on `http://localhost:5000`

## API Endpoints

### Generate Traffic
```
GET /api/generate-traffic?lane_id=Lane-1
```

### Log Traffic
```
POST /api/log-traffic
Body: {
  "vehicle_count": 75,
  "density_level": "High",
  "green_time": 60,
  "lane_id": "Lane-1"
}
```

### Dashboard Data
```
GET /api/dashboard-data
```

## Project Structure

```
backend/
├── app.py                    # Flask app entry point
├── config.py                 # Configuration
├── requirements.txt          # Dependencies
├── .env                      # Environment variables
├── routes/
│   ├── traffic_routes.py    # Traffic endpoints
│   └── dashboard_routes.py  # Dashboard endpoints
├── services/
│   └── adaptive_logic.py    # Algorithm logic
└── models/
    └── traffic_model.py     # MongoDB model
```
