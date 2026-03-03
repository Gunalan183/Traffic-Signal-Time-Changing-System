import random
from datetime import datetime

def generate_traffic_data(lane_id="Lane-1"):
    """
    Generate traffic density and calculate adaptive signal timing
    
    Logic:
    - Vehicle count: Random 0-100
    - Low (0-30): Green = 20s
    - Medium (31-70): Green = 40s
    - High (71-100): Green = 60s
    """
    # Generate random vehicle count
    vehicle_count = random.randint(0, 100)
    
    # Determine density level and green time
    if vehicle_count <= 30:
        density_level = "Low"
        green_time = 20
    elif vehicle_count <= 70:
        density_level = "Medium"
        green_time = 40
    else:
        density_level = "High"
        green_time = 60
    
    # Fixed yellow time
    yellow_time = 5
    
    # Calculate red time (assuming 4-way junction)
    # Red time = sum of other lanes' (green + yellow)
    red_time = (green_time + yellow_time) * 3
    
    return {
        "vehicle_count": vehicle_count,
        "density_level": density_level,
        "green_time": green_time,
        "yellow_time": yellow_time,
        "red_time": red_time,
        "lane_id": lane_id,
        "timestamp": datetime.utcnow().isoformat()
    }

def classify_density(vehicle_count):
    """Classify traffic density based on vehicle count"""
    if vehicle_count <= 30:
        return "Low"
    elif vehicle_count <= 70:
        return "Medium"
    else:
        return "High"

def calculate_green_time(density_level):
    """Calculate green signal time based on density"""
    timing_map = {
        "Low": 20,
        "Medium": 40,
        "High": 60
    }
    return timing_map.get(density_level, 20)
