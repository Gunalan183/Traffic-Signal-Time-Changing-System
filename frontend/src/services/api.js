import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generate traffic data
export const generateTraffic = async (laneId = 'Lane-1') => {
  try {
    const response = await api.get(`/generate-traffic?lane_id=${laneId}`);
    return response.data;
  } catch (error) {
    console.error('Error generating traffic:', error);
    throw error;
  }
};

// Log traffic data to database
export const logTraffic = async (trafficData) => {
  try {
    const response = await api.post('/log-traffic', trafficData);
    return response.data;
  } catch (error) {
    console.error('Error logging traffic:', error);
    throw error;
  }
};

// Get dashboard data
export const getDashboardData = async () => {
  try {
    const response = await api.get('/dashboard-data');
    return response.data;
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

export default api;
