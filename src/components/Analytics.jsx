import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Activity, Droplets, AlertCircle, Cloud, Thermometer } from 'lucide-react';
import { coimbatoreHealthData } from '../data/mockData';
import { fetchAllWardsData, calculateWardRisk } from '../services/wardApi';
import { predictOutbreak } from '../services/api';

const ScrollSection = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px", amount: 0.3 });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 100, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 100, scale: 0.95 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
};

const Analytics = () => {
  const { wards, predictedCases } = coimbatoreHealthData;
  const [wardsLiveData, setWardsLiveData] = useState([]);
  const [predictions, setPredictions] = useState(predictedCases);
  const [selectedWard, setSelectedWard] = useState('RS Puram');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const liveData = await fetchAllWardsData();
      setWardsLiveData(liveData);
      
      const forecast = await predictOutbreak([], liveData[0]);
      if (forecast.length > 0) {
        setPredictions(forecast.map(f => ({ day: `Day ${f.day}`, cases: f.cases })));
      }
      setLoading(false);
    };
    loadData();
    const interval = setInterval(loadData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const selectedWardData = wardsLiveData.find(w => w.name === selectedWard) || wardsLiveData[0];

  const riskDistribution = [
    { name: 'High Risk', value: wards.filter(w => w.riskLevel === 'high').length, color: '#ef4444' },
    { name: 'Medium Risk', value: wards.filter(w => w.riskLevel === 'medium').length, color: '#f59e0b' },
    { name: 'Low Risk', value: wards.filter(w => w.riskLevel === 'low').length, color: '#10b981' },
  ];

  const zoneData = ['Central', 'North', 'South', 'East', 'West'].map(zone => ({
    zone,
    wards: wards.filter(w => w.zone === zone).length,
    avgRisk: (wards.filter(w => w.zone === zone).reduce((sum, w) => sum + w.riskScore, 0) / wards.filter(w => w.zone === zone).length).toFixed(1)
  }));

  return (
    <div className="space-y-12 pb-12 relative z-10">
      {/* Hero */}
      <ScrollSection>
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Analytics Dashboard
          </h1>
          <p className="text-xl text-gray-600">Deep insights into health surveillance data</p>
        </div>
      </ScrollSection>

      {/* Live Data Integration */}
      {selectedWardData && (
        <ScrollSection delay={0.05}>
          <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 p-6 rounded-3xl shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold flex items-center gap-2 text-gray-800">
                <Cloud className="w-5 h-5 text-teal-600" />
                Real-Time Environmental Data - {selectedWard}
              </h2>
              <select
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-teal-300 rounded-xl text-gray-800 font-semibold"
              >
                {wardsLiveData.map(ward => (
                  <option key={ward.name} value={ward.name}>{ward.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <Thermometer className="w-6 h-6 text-teal-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-teal-600">{selectedWardData.weather?.temperature || 'N/A'}°C</div>
                <div className="text-xs text-gray-600">Temperature</div>
              </div>
              <div className="text-center p-4 bg-cyan-50 rounded-xl">
                <Droplets className="w-6 h-6 text-cyan-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-cyan-600">{selectedWardData.weather?.humidity || 'N/A'}%</div>
                <div className="text-xs text-gray-600">Humidity</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">{selectedWardData.weather?.rainfall?.toFixed(1) || 0} mm</div>
                <div className="text-xs text-gray-600">Rainfall</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-xl">
                <div className="text-2xl font-bold text-green-600">AQI {selectedWardData.airQuality?.aqi || 'N/A'}</div>
                <div className="text-xs text-gray-600">{selectedWardData.airQuality?.status || 'N/A'}</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-2xl font-bold text-purple-600">{selectedWardData.weather?.windSpeed?.toFixed(1) || 0} m/s</div>
                <div className="text-xs text-gray-600">Wind Speed</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500 text-right">
              Last updated: {selectedWardData.lastUpdated ? new Date(selectedWardData.lastUpdated).toLocaleTimeString() : 'N/A'}
            </div>
          </div>
        </ScrollSection>
      )}

      {/* Prediction Trend */}
      <ScrollSection delay={0.1}>
        <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
            <TrendingUp className="w-6 h-6 text-teal-600" />
            14-Day Outbreak Forecast - Coimbatore District
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={predictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="cases" stroke="#0d9488" strokeWidth={3} dot={{ fill: '#0d9488', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </ScrollSection>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ScrollSection delay={0.2}>
          <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 p-8 rounded-3xl shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
              <AlertCircle className="w-5 h-5 text-teal-600" />
              Risk Distribution
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </ScrollSection>

        <ScrollSection delay={0.3}>
          <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 p-8 rounded-3xl shadow-xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-gray-800">
              <Activity className="w-5 h-5 text-cyan-600" />
              Zone-wise Analysis
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={zoneData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="zone" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255,255,255,0.9)', border: '1px solid #e5e7eb', borderRadius: '12px' }} />
                  <Bar dataKey="wards" fill="#0d9488" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </ScrollSection>
      </div>

      {/* Key Insights */}
      <ScrollSection delay={0.4}>
        <div className="bg-white/20 backdrop-blur-md border-2 border-white/40 p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Key Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-2xl border border-blue-300/30">
              <div className="text-4xl font-black text-blue-600 mb-2">58</div>
              <div className="text-sm font-semibold text-gray-700">Peak Cases Expected</div>
              <div className="text-xs text-gray-600 mt-1">Day 9 - Intervention needed</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-2xl border border-purple-300/30">
              <div className="text-4xl font-black text-purple-600 mb-2">4</div>
              <div className="text-sm font-semibold text-gray-700">Critical Zones</div>
              <div className="text-xs text-gray-600 mt-1">Require immediate action</div>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-2xl border border-green-300/30">
              <div className="text-4xl font-black text-green-600 mb-2">92.3%</div>
              <div className="text-sm font-semibold text-gray-700">Model Accuracy</div>
              <div className="text-xs text-gray-600 mt-1">Based on historical data</div>
            </div>
          </div>
        </div>
      </ScrollSection>
    </div>
  );
};

export default Analytics;
