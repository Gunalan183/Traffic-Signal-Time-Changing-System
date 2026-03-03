from pymongo import MongoClient
from datetime import datetime
from config import Config

class TrafficModel:
    def __init__(self):
        self.client = MongoClient(Config.MONGO_URI)
        self.db = self.client[Config.DATABASE_NAME]
        self.collection = self.db[Config.COLLECTION_NAME]
    
    def save_traffic_log(self, data):
        """Save traffic simulation data to MongoDB"""
        document = {
            "vehicle_count": data['vehicle_count'],
            "density_level": data['density_level'],
            "green_time": data['green_time'],
            "lane_id": data['lane_id'],
            "created_at": datetime.utcnow()
        }
        result = self.collection.insert_one(document)
        return result.inserted_id
    
    def get_total_simulations(self):
        """Get total number of simulations"""
        return self.collection.count_documents({})
    
    def get_average_density(self):
        """Calculate average vehicle count"""
        pipeline = [
            {
                "$group": {
                    "_id": None,
                    "avg_count": {"$avg": "$vehicle_count"}
                }
            }
        ]
        result = list(self.collection.aggregate(pipeline))
        return result[0]['avg_count'] if result else 0
    
    def get_peak_traffic(self):
        """Get peak traffic count"""
        result = self.collection.find_one(
            sort=[("vehicle_count", -1)]
        )
        return result['vehicle_count'] if result else 0
    
    def get_traffic_history(self, limit=50):
        """Get recent traffic history"""
        cursor = self.collection.find(
            {},
            {"_id": 0, "vehicle_count": 1, "density_level": 1, 
             "green_time": 1, "lane_id": 1, "created_at": 1}
        ).sort("created_at", -1).limit(limit)
        
        history = []
        for doc in cursor:
            doc['created_at'] = doc['created_at'].isoformat()
            history.append(doc)
        
        return history
    
    def close_connection(self):
        """Close MongoDB connection"""
        self.client.close()
