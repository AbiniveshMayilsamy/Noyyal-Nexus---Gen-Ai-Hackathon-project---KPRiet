// API Integration Guide for Backend Connection

// 1. Create API service file
// src/services/api.js

const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:8000/api';

export const healthAPI = {
  // Fetch real-time health data
  async getHealthData() {
    const response = await fetch(`${API_BASE_URL}/health-data`);
    return response.json();
  },

  // Get ward-specific data
  async getWardData(wardId) {
    const response = await fetch(`${API_BASE_URL}/wards/${wardId}`);
    return response.json();
  },

  // Get predictions
  async getPredictions(days = 14) {
    const response = await fetch(`${API_BASE_URL}/predictions?days=${days}`);
    return response.json();
  },

  // Get alerts
  async getAlerts() {
    const response = await fetch(`${API_BASE_URL}/alerts`);
    return response.json();
  },

  // Submit water quality data
  async submitWaterQuality(data) {
    const response = await fetch(`${API_BASE_URL}/water-quality`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};

// 2. Expected Backend API Endpoints

/*
GET /api/health-data
Response: {
  lastUpdated: "ISO timestamp",
  nextPredictedOutbreak: { daysUntil, location, disease, confidence, riskLevel },
  wards: [...],
  predictedCases: [...],
  alerts: [...]
}

GET /api/wards/:id
Response: { ward details }

GET /api/predictions?days=14
Response: { predictedCases: [...] }

GET /api/alerts
Response: { alerts: [...] }

POST /api/water-quality
Body: { wardId, ph, turbidity, chlorine, timestamp }
Response: { success: true, data: {...} }
*/

// 3. Using TanStack Query for data fetching

/*
// In your component:
import { useQuery } from '@tanstack/react-query';
import { healthAPI } from '../services/api';

function Dashboard() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['healthData'],
    queryFn: healthAPI.getHealthData,
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;

  return <DashboardContent data={data} />;
}
*/

// 4. Environment Variables
// Create .env file in root:
/*
VITE_API_URL=http://your-backend-url.com/api
*/

// 5. WebSocket for Real-time Updates (Optional)
/*
const ws = new WebSocket('ws://localhost:8000/ws');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  // Update state with real-time data
};
*/
