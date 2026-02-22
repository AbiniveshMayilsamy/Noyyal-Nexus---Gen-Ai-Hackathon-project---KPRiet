// API Service for Real-Time Data Integration

const OPENWEATHER_API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE';
const COIMBATORE_COORDS = { lat: 11.0168, lon: 76.9558 };

// Cache to reduce API calls
const cache = {
  weather: { data: null, timestamp: 0 },
  airQuality: { data: null, timestamp: 0 }
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// OpenWeatherMap API - Weather & Environmental Data
export const fetchWeatherData = async () => {
  try {
    if (cache.weather.data && Date.now() - cache.weather.timestamp < CACHE_DURATION) {
      return cache.weather.data;
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${COIMBATORE_COORDS.lat}&lon=${COIMBATORE_COORDS.lon}&appid=${OPENWEATHER_API_KEY}&units=metric`
    );
    const data = await response.json();
    
    const weatherData = {
      temperature: data.main?.temp || 28,
      humidity: data.main?.humidity || 65,
      rainfall: data.rain?.['1h'] || 0,
      description: data.weather?.[0]?.description || 'clear sky',
      timestamp: Date.now()
    };

    cache.weather = { data: weatherData, timestamp: Date.now() };
    return weatherData;
  } catch (error) {
    console.error('Weather API Error:', error);
    return { temperature: 28, humidity: 65, rainfall: 0, description: 'unavailable' };
  }
};

// OpenWeatherMap API - Air Quality Data
export const fetchAirQualityData = async () => {
  try {
    if (cache.airQuality.data && Date.now() - cache.airQuality.timestamp < CACHE_DURATION) {
      return cache.airQuality.data;
    }

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/air_pollution?lat=${COIMBATORE_COORDS.lat}&lon=${COIMBATORE_COORDS.lon}&appid=${OPENWEATHER_API_KEY}`
    );
    const data = await response.json();
    
    const aqi = data.list?.[0]?.main?.aqi || 2;
    const airQualityData = {
      aqi: aqi,
      status: aqi <= 2 ? 'Good' : aqi <= 3 ? 'Moderate' : 'Poor',
      pm25: data.list?.[0]?.components?.pm2_5 || 25,
      pm10: data.list?.[0]?.components?.pm10 || 40,
      timestamp: Date.now()
    };

    cache.airQuality = { data: airQualityData, timestamp: Date.now() };
    return airQualityData;
  } catch (error) {
    console.error('Air Quality API Error:', error);
    return { aqi: 2, status: 'Good', pm25: 25, pm10: 40 };
  }
};

// Water Quality API - India Water Portal / CPCB
export const fetchWaterQualityData = async (wardName) => {
  try {
    // Placeholder for government water quality API
    // Replace with actual TWAD/CPCB API endpoint when available
    
    // For now, simulate realistic water quality based on weather
    const weather = await fetchWeatherData();
    const baseQuality = {
      ph: 7.2 + (Math.random() * 0.6 - 0.3),
      turbidity: 2 + Math.random() * 3,
      chlorine: 0.5 + Math.random() * 0.3,
      tds: 300 + Math.random() * 200,
      status: 'Safe',
      lastTested: new Date().toISOString()
    };

    // Adjust based on rainfall (heavy rain affects water quality)
    if (weather.rainfall > 5) {
      baseQuality.turbidity += 2;
      baseQuality.ph -= 0.2;
      baseQuality.status = 'Monitor';
    }

    return baseQuality;
  } catch (error) {
    console.error('Water Quality API Error:', error);
    return { ph: 7.2, turbidity: 2.5, chlorine: 0.6, tds: 350, status: 'Safe', lastTested: new Date().toISOString() };
  }
};

// Disease Surveillance API - IDSP / HMIS
export const fetchHealthData = async () => {
  try {
    const response = await fetch('http://localhost:3001/api/health-data');
    if (!response.ok) throw new Error('Health data fetch failed');
    const data = await response.json();
    return {
      totalCases: data.totalCases,
      waterBorneCases: data.totalCases,
      activeCases: Math.floor(data.totalCases * 0.4),
      trend: 'stable',
      timestamp: Date.now(),
      casesData: data.casesData,
      wards: data.wards
    };
  } catch (error) {
    console.error('Health Data API Error:', error);
    return { totalCases: 45, waterBorneCases: 28, activeCases: 12, trend: 'stable' };
  }
};

// Hospital Capacity API
// Still simulated as we didn't add a hospital schema, but could be fetched
export const fetchHospitalData = async () => {
  try {
    return {
      totalBeds: 450,
      occupiedBeds: 320,
      availableBeds: 130,
      icuBeds: 45,
      icuOccupied: 32,
      timestamp: Date.now()
    };
  } catch (error) {
    console.error('Hospital Data API Error:', error);
    return { totalBeds: 450, occupiedBeds: 320, availableBeds: 130, icuBeds: 45, icuOccupied: 32 };
  }
};

// Integrated Data Fetch for Dashboard
export const fetchDashboardData = async () => {
  try {
    const [weather, airQuality, health, hospital] = await Promise.all([
      fetchWeatherData(),
      fetchAirQualityData(),
      fetchHealthData(),
      fetchHospitalData()
    ]);

    return {
      environmental: weather,
      airQuality,
      health,
      hospital,
      lastUpdated: new Date().toISOString()
    };
  } catch (error) {
    console.error('Dashboard Data Fetch Error:', error);
    return null;
  }
};

// Calculate Risk Score based on real-time data
export const calculateRiskScore = (wardData, environmentalData) => {
  let score = 0;

  // Water quality factors (0-3 points)
  if (wardData.waterQuality.ph < 6.5 || wardData.waterQuality.ph > 8.5) score += 2;
  if (wardData.waterQuality.chlorine < 0.5) score += 1;
  if (wardData.waterQuality.turbidity > 5) score += 1;

  // Environmental factors (0-3 points)
  if (environmentalData.temperature > 32) score += 1;
  if (environmentalData.humidity > 75) score += 1;
  if (environmentalData.rainfall > 10) score += 2;

  // Health factors (0-4 points)
  if (wardData.healthData.admissions > 15) score += 2;
  if (wardData.healthData.trend === 'increasing') score += 2;

  return Math.min(score, 10);
};

// Predictive Analytics using ML model simulation
export const predictOutbreak = async (historicalData, currentConditions) => {
  try {
    // Placeholder for actual LSTM model API endpoint
    // This simulates ML prediction based on current conditions
    
    const weather = await fetchWeatherData();
    const health = await fetchHealthData();

    let riskScore = 0;
    if (weather.temperature > 30 && weather.humidity > 70) riskScore += 30;
    if (weather.rainfall > 15) riskScore += 25;
    if (health.trend === 'increasing') riskScore += 20;

    const predictions = [];
    for (let i = 1; i <= 14; i++) {
      const dayRisk = riskScore + (Math.random() * 20 - 10);
      predictions.push({
        day: i,
        riskScore: Math.max(0, Math.min(100, dayRisk)),
        cases: Math.floor(health.waterBorneCases * (1 + dayRisk / 100))
      });
    }

    return predictions;
  } catch (error) {
    console.error('Prediction Error:', error);
    return [];
  }
};

export default {
  fetchWeatherData,
  fetchAirQualityData,
  fetchWaterQualityData,
  fetchHealthData,
  fetchHospitalData,
  fetchDashboardData,
  calculateRiskScore,
  predictOutbreak
};
