from flask import Blueprint, jsonify
from models.traffic_model import TrafficModel

dashboard_bp = Blueprint('dashboard', __name__)
traffic_model = TrafficModel()

@dashboard_bp.route('/dashboard-data', methods=['GET'])
def get_dashboard_data():
    """Get aggregated dashboard statistics"""
    try:
        # Get all statistics
        total_simulations = traffic_model.get_total_simulations()
        average_density = traffic_model.get_average_density()
        peak_traffic = traffic_model.get_peak_traffic()
        traffic_history = traffic_model.get_traffic_history(limit=50)
        
        return jsonify({
            "success": True,
            "data": {
                "total_simulations": total_simulations,
                "average_density": round(average_density, 2) if average_density else 0,
                "peak_traffic_count": peak_traffic,
                "traffic_history": traffic_history
            }
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500
