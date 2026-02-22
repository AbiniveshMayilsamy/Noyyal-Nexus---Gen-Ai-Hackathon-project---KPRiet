import { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Droplets, AlertTriangle, TrendingUp, Activity, Waves, Search, Users, Cloud, Wind } from 'lucide-react';
import { fetchAllWardsData } from '../services/wardApi';
import { fetchAllWardsWaterQuality } from '../services/waterQualityApi';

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

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [zoneFilter, setZoneFilter] = useState('all');
  const [wardsLiveData, setWardsLiveData] = useState([]);
  const [wardsWaterData, setWardsWaterData] = useState([]);
  const [selectedWard, setSelectedWard] = useState('RS Puram');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLiveData = async () => {
      try {
        const [envData, waterData] = await Promise.all([
          fetchAllWardsData(),
          fetchAllWardsWaterQuality().catch(() => [])
        ]);
        setWardsLiveData(envData);
        setWardsWaterData(waterData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading live data:', error);
        setLoading(false);
      }
    };
    loadLiveData();
    const interval = setInterval(loadLiveData, 10 * 60 * 1000); // 10 minutes
    return () => clearInterval(interval);
  }, []);
  
  const selectedWardData = wardsLiveData.find(w => w.name === selectedWard) || wardsLiveData[0];
  const selectedWardWater = wardsWaterData.find(w => w.name === selectedWard) || wardsWaterData[0];
  
  const totalWards = wardsLiveData.length;
  const highRiskWards = wardsLiveData.filter(w => {
    const temp = w.weather?.temperature || 0;
    const humidity = w.weather?.humidity || 0;
    const aqi = w.airQuality?.aqi || 0;
    return temp > 32 || humidity > 75 || aqi > 3;
  }).length;
  const avgTemperature = wardsLiveData.length > 0 
    ? (wardsLiveData.reduce((sum, w) => sum + (w.weather?.temperature || 0), 0) / wardsLiveData.length).toFixed(1)
    : 0;
  const totalPopulation = 625000;

  const filteredWards = wardsLiveData.filter(ward => {
    const matchSearch = ward.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchSearch;
  });

  return (
    <div className="space-y-12 pb-12 relative z-10">
      {/* Hero Section */}
      <ScrollSection>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-3xl relative overflow-hidden">
          <div className="text-center">
            <h2 className="text-4xl font-black mb-2 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Coimbatore Health Surveillance
            </h2>
            <p className="text-xl text-gray-700 font-semibold">Real-time Disease Monitoring Dashboard</p>
            <p className="text-sm text-gray-600 mt-1">Siruvani Water Supply</p>
            <div className="mt-6">
              <div className="text-5xl font-black bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                {totalWards} Wards
              </div>
              <div className="text-lg text-gray-700 mt-2">Active Real-Time Monitoring</div>
            </div>
          </div>
        </div>
      </ScrollSection>

      {/* Live Environmental Data */}
      {selectedWardData && (
        <ScrollSection delay={0.05}>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <Cloud className="w-6 h-6 text-teal-600" />
                Live Environmental Data - {selectedWard}
              </h3>
              <select
                value={selectedWard}
                onChange={(e) => setSelectedWard(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-teal-300 rounded-xl text-gray-800 font-semibold text-sm"
              >
                {wardsLiveData.map(ward => (
                  <option key={ward.name} value={ward.name}>{ward.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-teal-50 rounded-xl">
                <div className="text-3xl font-bold text-teal-600">{selectedWardData.weather?.temperature || 'N/A'}°C</div>
                <div className="text-sm text-gray-600 font-semibold">Temperature</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-cyan-50 rounded-xl">
                <div className="text-3xl font-bold text-cyan-600">{selectedWardData.weather?.humidity || 'N/A'}%</div>
                <div className="text-sm text-gray-600 font-semibold">Humidity</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-xl">
                <div className="text-3xl font-bold text-blue-600">{selectedWardData.weather?.rainfall?.toFixed(1) || 0} mm</div>
                <div className="text-sm text-gray-600 font-semibold">Rainfall</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-xl">
                <div className={`text-3xl font-bold ${selectedWardData.airQuality?.status === 'Good' ? 'text-green-600' : 'text-orange-600'}`}>
                  {selectedWardData.airQuality?.status || 'N/A'}
                </div>
                <div className="text-sm text-gray-600 font-semibold">Air Quality</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500 text-right">
              Last updated: {selectedWardData.lastUpdated ? new Date(selectedWardData.lastUpdated).toLocaleTimeString() : 'N/A'}
            </div>
          </div>
        </ScrollSection>
      )}

      {/* Live Water Quality Data */}
      {selectedWardWater && (
        <ScrollSection delay={0.08}>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
            <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900 mb-4">
              <Droplets className="w-6 h-6 text-cyan-600" />
              Live Water Quality - {selectedWard}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 bg-purple-50 rounded-xl">
                <div className={`text-3xl font-bold ${
                  selectedWardWater.waterQuality?.ph >= 6.5 && selectedWardWater.waterQuality?.ph <= 8.5 
                    ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedWardWater.waterQuality?.ph?.toFixed(1) || 'N/A'}
                </div>
                <div className="text-sm text-gray-600 font-semibold">pH Level</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-indigo-50 rounded-xl">
                <div className={`text-3xl font-bold ${
                  selectedWardWater.waterQuality?.chlorine >= 0.5 
                    ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedWardWater.waterQuality?.chlorine?.toFixed(1) || 'N/A'}
                </div>
                <div className="text-sm text-gray-600 font-semibold">Chlorine (mg/L)</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-pink-50 rounded-xl">
                <div className={`text-3xl font-bold ${
                  selectedWardWater.waterQuality?.turbidity <= 5 
                    ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {selectedWardWater.waterQuality?.turbidity?.toFixed(1) || 'N/A'}
                </div>
                <div className="text-sm text-gray-600 font-semibold">Turbidity (NTU)</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
              <div className="text-center p-3 bg-amber-50 rounded-xl">
                <div className={`text-2xl font-bold ${
                  selectedWardWater.waterQuality?.status === 'good' ? 'text-green-600' : 
                  selectedWardWater.waterQuality?.status === 'moderate' ? 'text-orange-600' : 'text-red-600'
                }`}>
                  {selectedWardWater.waterQuality?.status?.toUpperCase() || 'N/A'}
                </div>
                <div className="text-sm text-gray-600 font-semibold">Water Status</div>
                <div className="text-xs text-gray-500">{selectedWard}</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-gray-500 text-right">
              Last tested: {selectedWardWater.lastUpdated ? new Date(selectedWardWater.lastUpdated).toLocaleTimeString() : 'N/A'}
            </div>
          </div>
        </ScrollSection>
      )}

      {/* Stats Grid */}
      <ScrollSection delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl hover:shadow-2xl transition-all">
            <Activity className="w-8 h-8 text-teal-600 mb-3" />
            <div className="text-4xl font-bold text-gray-900 mb-2">{totalWards}</div>
            <div className="text-sm text-gray-700 font-semibold">Active Wards</div>
            <div className="text-xs text-gray-600">Real-time monitoring</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl hover:shadow-2xl transition-all">
            <AlertTriangle className="w-8 h-8 text-red-600 mb-3" />
            <div className="text-4xl font-bold text-gray-900 mb-2">{highRiskWards}</div>
            <div className="text-sm text-gray-700 font-semibold">High Risk Zones</div>
            <div className="text-xs text-gray-600">Environmental alerts</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl hover:shadow-2xl transition-all">
            <Droplets className="w-8 h-8 text-cyan-600 mb-3" />
            <div className="text-4xl font-bold text-gray-900 mb-2">{avgTemperature}°C</div>
            <div className="text-sm text-gray-700 font-semibold">Avg Temperature</div>
            <div className="text-xs text-gray-600">Across all wards</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl hover:shadow-2xl transition-all">
            <Users className="w-8 h-8 text-teal-600 mb-3" />
            <div className="text-4xl font-bold text-gray-900 mb-2">{(totalPopulation / 1000).toFixed(0)}K</div>
            <div className="text-sm text-gray-700 font-semibold">Total Population</div>
            <div className="text-xs text-gray-600">Monitored citizens</div>
          </div>
        </div>
      </ScrollSection>

      {/* Filters */}
      <ScrollSection delay={0.2}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-4 rounded-2xl">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search wards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
              />
            </div>
          </div>
          <div className="mt-2 text-sm text-gray-600">
            Showing {filteredWards.length} of {totalWards} wards
          </div>
        </div>
      </ScrollSection>

      {/* Wards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredWards.map((ward, idx) => {
          const temp = ward.weather?.temperature || 0;
          const humidity = ward.weather?.humidity || 0;
          const aqi = ward.airQuality?.aqi || 0;
          const riskLevel = (temp > 32 || humidity > 75 || aqi > 3) ? 'high' : (temp > 28 || humidity > 70) ? 'medium' : 'low';
          
          return (
            <ScrollSection key={ward.name} delay={idx * 0.05}>
              <div className={`bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-4 rounded-2xl border-l-4 hover:shadow-2xl transition-all ${
                riskLevel === 'high' ? 'border-red-500' :
                riskLevel === 'medium' ? 'border-orange-500' : 'border-green-500'
              }`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-gray-800">{ward.name}</h4>
                    <p className="text-xs text-gray-600">Live Monitoring</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold text-white ${
                    riskLevel === 'high' ? 'bg-red-500' :
                    riskLevel === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                  }`}>
                    {riskLevel.toUpperCase()}
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Temperature:</span>
                    <span className="font-bold text-gray-800">{temp}°C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Humidity:</span>
                    <span className="font-bold text-gray-800">{humidity}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Air Quality:</span>
                    <span className={`font-bold ${aqi > 3 ? 'text-red-600' : 'text-green-600'}`}>
                      {ward.airQuality?.status || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollSection>
          );
        })}
      </div>


    </div>
  );
};

export default Dashboard;
