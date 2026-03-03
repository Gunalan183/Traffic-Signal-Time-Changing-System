from flask import Blueprint, jsonify, request
from services.adaptive_logic import generate_traffic_data
from models.traffic_model import TrafficModel

traffic_bp = Blueprint('traffic', __name__)
traffic_model = TrafficModel()

@traffic_bp.route('/generate-traffic', methods=['GET'])
def generate_traffic():
    """Generate traffic density and adaptive signal timing"""
    try:
        # Get lane_id from query params or default to Lane-1
        lane_id = request.args.get('lane_id', 'Lane-1')
        
        # Generate traffic data using adaptive logic
        traffic_data = generate_traffic_data(lane_id)
        
        return jsonify({
            "success": True,
            "data": traffic_data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

@traffic_bp.route('/log-traffic', methods=['POST'])
def log_traffic():
    """Save traffic simulation data to MongoDB"""
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['vehicle_count', 'density_level', 'green_time', 'lane_id']
        if not all(field in data for field in required_fields):
            return jsonify({
                "success": False,
                "error": "Missing required fields"
            }), 400
        
        # Save to database
        result = traffic_model.save_traffic_log(data)
        
        return jsonify({
            "success": True,
            "message": "Traffic data logged successfully",
            "id": str(result)
        }), 201
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
