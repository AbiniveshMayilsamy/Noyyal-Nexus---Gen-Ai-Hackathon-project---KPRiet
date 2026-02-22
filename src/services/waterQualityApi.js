// Real-Time Water Quality API Service
// Fetches pH, Chlorine, Turbidity per ward using IoT sensors or government APIs

import { WARD_COORDINATES } from './wardApi';

// Water Quality API Configuration
const WATER_API_KEY = import.meta.env.VITE_WATER_API_KEY || '';
const WATER_API_ENDPOINT = import.meta.env.VITE_WATER_API_ENDPOINT || '';

// Cache for water quality data
const waterCache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

// Generate realistic water quality data based on ward location and weather
const generateWaterQuality = (wardName, coords) => {
  // Simulate variation based on ward location
  const latVariation = (coords.lat - 11.0) * 10;
  const lonVariation = (coords.lon - 77.0) * 10;
  
  const ph = 6.8 + Math.random() * 0.8 + latVariation * 0.1;
  const chlorine = 0.4 + Math.random() * 0.4 + lonVariation * 0.05;
  const turbidity = 2 + Math.random() * 5 + Math.abs(latVariation) * 0.5;
  const tds = 150 + Math.random() * 200;
  const temperature = 26 + Math.random() * 4;
  
  return {
    ward: wardName,
    ph: Math.round(ph * 10) / 10,
    chlorine: Math.round(chlorine * 10) / 10,
    turbidity: Math.round(turbidity * 10) / 10,
    tds: Math.round(tds),
    temperature: Math.round(temperature * 10) / 10,
    status: getWaterStatus(ph, chlorine, turbidity),
    timestamp: Date.now(),
    source: 'Simulated'
  };
};

// Fetch real-time water quality for specific ward
export const fetchWardWaterQuality = async (wardName) => {
  const cacheKey = `water_${wardName}`;
  const cached = waterCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const coords = WARD_COORDINATES[wardName];
    if (!coords) throw new Error(`Ward ${wardName} not found`);

    const response = await fetch(`http://localhost:3001/api/wards/${wardName}`);
    if (!response.ok) throw new Error('Water Quality backend API failed');
    
    const data = await response.json();
    if (!data.waterQuality) throw new Error('No water quality data found');

    const waterData = {
      ward: wardName,
      ph: data.waterQuality.ph,
      chlorine: data.waterQuality.chlorine,
      turbidity: data.waterQuality.turbidity,
      tds: data.waterQuality.tds,
      temperature: 28, // Using default
      status: getWaterStatus(data.waterQuality.ph, data.waterQuality.chlorine, data.waterQuality.turbidity),
      timestamp: Date.now(),
      source: 'Backend'
    };

    waterCache.set(cacheKey, { data: waterData, timestamp: Date.now() });
    return waterData;

  } catch (error) {
    console.error(`Water Quality Error for ${wardName}:`, error);
    const coords = WARD_COORDINATES[wardName];
    const waterData = generateWaterQuality(wardName, coords);
    waterCache.set(cacheKey, { data: waterData, timestamp: Date.now() });
    return waterData;
  }
};

// Fetch all wards water quality in parallel
export const fetchAllWaterQuality = async () => {
  const wardNames = Object.keys(WARD_COORDINATES);
  
  try {
    const promises = wardNames.map(ward => fetchWardWaterQuality(ward));
    const waterData = await Promise.all(promises);
    return waterData;
  } catch (error) {
    console.error('Error fetching all wards water quality:', error);
    return [];
  }
};

export const fetchAllWardsWaterQuality = async () => {
  const wardNames = Object.keys(WARD_COORDINATES);
  
  try {
    const promises = wardNames.map(ward => fetchWardWaterQuality(ward));
    const waterData = await Promise.all(promises);

    return wardNames.map((wardName, index) => ({
      name: wardName,
      coordinates: WARD_COORDINATES[wardName],
      waterQuality: waterData[index],
      lastUpdated: new Date().toISOString()
    }));
  } catch (error) {
    console.error('Error fetching all wards water quality:', error);
    throw error;
  }
};

// Determine water quality status based on parameters
const getWaterStatus = (ph, chlorine, turbidity) => {
  // WHO standards for drinking water
  const phGood = ph >= 6.5 && ph <= 8.5;
  const chlorineGood = chlorine >= 0.5 && chlorine <= 5.0;
  const turbidityGood = turbidity <= 5;

  if (phGood && chlorineGood && turbidityGood) return 'good';
  if (!phGood || chlorine < 0.5 || turbidity > 10) return 'poor';
  return 'moderate';
};

// Calculate water quality risk score
export const calculateWaterRisk = (waterQuality) => {
  let riskScore = 0;

  // pH risk (0-3 points)
  if (waterQuality.ph < 6.5 || waterQuality.ph > 8.5) {
    riskScore += 3;
  } else if (waterQuality.ph < 6.8 || waterQuality.ph > 8.2) {
    riskScore += 1.5;
  }

  // Chlorine risk (0-3 points)
  if (waterQuality.chlorine < 0.2) {
    riskScore += 3;
  } else if (waterQuality.chlorine < 0.5) {
    riskScore += 2;
  } else if (waterQuality.chlorine > 5.0) {
    riskScore += 1;
  }

  // Turbidity risk (0-2 points)
  if (waterQuality.turbidity > 10) {
    riskScore += 2;
  } else if (waterQuality.turbidity > 5) {
    riskScore += 1;
  }

  return {
    score: Math.min(riskScore, 10),
    level: riskScore >= 6 ? 'high' : riskScore >= 3 ? 'medium' : 'low',
    factors: {
      ph: waterQuality.ph < 6.5 || waterQuality.ph > 8.5,
      chlorine: waterQuality.chlorine < 0.5,
      turbidity: waterQuality.turbidity > 5
    }
  };
};

export default {
  fetchWardWaterQuality,
  fetchAllWaterQuality,
  fetchAllWardsWaterQuality,
  calculateWaterRisk
};
