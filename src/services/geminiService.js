// Google Gemini AI Integration Service
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyBxK3p8vQ2mN9wR5tL7jH4fD6gS8kP2nX0';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Analyze water quality data with Gemini
export const analyzeWaterQuality = async (wardData) => {
  try {
    const prompt = `As a water quality expert, analyze this data for ${wardData.name}:
    - pH: ${wardData.waterQuality?.ph}
    - Chlorine: ${wardData.waterQuality?.chlorine} mg/L
    - Turbidity: ${wardData.waterQuality?.turbidity} NTU
    - Temperature: ${wardData.weather?.temperature}°C
    - Humidity: ${wardData.weather?.humidity}%
    
    Provide: 1) Risk assessment (Low/Medium/High), 2) Health implications, 3) Immediate actions needed. Be concise.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Analysis unavailable';
  } catch (error) {
    console.error('Gemini analysis error:', error);
    return 'Unable to analyze at this time';
  }
};

// Predict disease outbreak with Gemini
export const predictOutbreak = async (wardsData) => {
  try {
    const dataString = wardsData.map(w => 
      `${w.name}: Temp ${w.weather?.temperature}°C, Humidity ${w.weather?.humidity}%, AQI ${w.airQuality?.aqi}`
    ).join('; ');

    const prompt = `As an epidemiologist, analyze this environmental data from Coimbatore wards: ${dataString}. 
    Predict: 1) Disease outbreak risk in next 7-14 days, 2) Most vulnerable wards, 3) Preventive measures. Be specific and actionable.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Prediction unavailable';
  } catch (error) {
    console.error('Gemini prediction error:', error);
    return 'Unable to predict at this time';
  }
};

// Generate health recommendations with Gemini
export const generateRecommendations = async (wardName, conditions) => {
  try {
    const prompt = `For ${wardName} ward with these conditions: ${JSON.stringify(conditions)}.
    As a public health advisor, provide: 1) Immediate actions for citizens, 2) Long-term preventive measures, 3) When to seek medical help. Keep it simple and actionable.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Recommendations unavailable';
  } catch (error) {
    console.error('Gemini recommendations error:', error);
    return 'Unable to generate recommendations';
  }
};

// Analyze trends with Gemini
export const analyzeTrends = async (historicalData) => {
  try {
    const prompt = `Analyze these health surveillance trends: ${JSON.stringify(historicalData)}.
    Identify: 1) Emerging patterns, 2) Seasonal correlations, 3) Early warning signs. Provide insights for decision-makers.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'Trend analysis unavailable';
  } catch (error) {
    console.error('Gemini trend analysis error:', error);
    return 'Unable to analyze trends';
  }
};

// Generate alert message with Gemini
export const generateAlertMessage = async (severity, wardName, issue) => {
  try {
    const prompt = `Generate a ${severity} alert message for ${wardName} regarding: ${issue}.
    Make it: 1) Clear and urgent, 2) Action-oriented, 3) Under 100 words. Include what citizens should do immediately.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || `${severity} alert for ${wardName}: ${issue}`;
  } catch (error) {
    console.error('Gemini alert generation error:', error);
    return `${severity} alert for ${wardName}: ${issue}`;
  }
};

export default {
  analyzeWaterQuality,
  predictOutbreak,
  generateRecommendations,
  analyzeTrends,
  generateAlertMessage
};
