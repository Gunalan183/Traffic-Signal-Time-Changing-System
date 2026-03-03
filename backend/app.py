from flask import Flask
from flask_cors import CORS
from config import Config
from routes.traffic_routes import traffic_bp
from routes.dashboard_routes import dashboard_bp

app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS for React frontend
CORS(app)

# Register blueprints
app.register_blueprint(traffic_bp, url_prefix='/api')
app.register_blueprint(dashboard_bp, url_prefix='/api')

@app.route('/')
def home():
    return {"message": "Adaptive Traffic Signal System API", "status": "running"}

if __name__ == '__main__':
    app.run(debug=True, port=5000)
