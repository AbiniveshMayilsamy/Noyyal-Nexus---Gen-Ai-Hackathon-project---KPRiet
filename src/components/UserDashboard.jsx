import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Droplets, AlertTriangle, CheckCircle, XCircle, Search, Cloud } from 'lucide-react';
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

const UserDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [wardsLiveData, setWardsLiveData] = useState([]);
  const [wardsWaterData, setWardsWaterData] = useState([]);
  const [selectedWard, setSelectedWard] = useState('RS Puram');
  
  useEffect(() => {
    const loadData = async () => {
      const [envData, waterData] = await Promise.all([
        fetchAllWardsData(),
        fetchAllWardsWaterQuality()
      ]);
      setWardsLiveData(envData);
      setWardsWaterData(waterData);
    };
    loadData();
    const interval = setInterval(loadData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);
  
  const selectedWardData = wardsLiveData.find(w => w.name === selectedWard) || wardsLiveData[0];
  
  const safeWards = wardsWaterData.filter(w => w.waterQuality?.status === 'good').length;
  const unsafeWards = wardsWaterData.filter(w => w.waterQuality?.status === 'poor').length;

  const filteredWards = wardsWaterData.filter(ward => 
    ward.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  // Simple alerts for citizens
  const alerts = wardsWaterData
    .filter(w => w.waterQuality?.status === 'poor')
    .slice(0, 3)
    .map((w, idx) => ({
      id: idx + 1,
      ward: w.name,
      message: 'Water quality issue detected. Boil water before drinking.',
      severity: 'warning',
      timestamp: w.lastUpdated
    }));

  return (
    <div className="space-y-12 pb-12 relative z-10">
      {/* User Header */}
      <ScrollSection>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-3xl">
          <div className="flex items-center gap-4 mb-4">
            <MapPin className="w-12 h-12 text-teal-600" />
            <div>
              <h2 className="text-4xl font-black text-gray-900">Water Safety Status</h2>
              <p className="text-gray-600">Check your area's water quality</p>
            </div>
          </div>
        </div>
      </ScrollSection>

      {/* Simple Stats */}
      <ScrollSection delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-2xl">
            <CheckCircle className="w-12 h-12 text-green-600 mb-4" />
            <div className="text-5xl font-bold text-gray-900 mb-2">{safeWards}</div>
            <div className="text-xl text-gray-700 font-semibold">Safe Areas</div>
            <div className="text-sm text-gray-600 mt-2">Water is safe to drink</div>
          </div>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-2xl">
            <XCircle className="w-12 h-12 text-red-600 mb-4" />
            <div className="text-5xl font-bold text-gray-900 mb-2">{unsafeWards}</div>
            <div className="text-xl text-gray-700 font-semibold">Caution Areas</div>
            <div className="text-sm text-gray-600 mt-2">Boil water before use</div>
          </div>
        </div>
      </ScrollSection>

      {/* Caution Areas List */}
      {unsafeWards > 0 && (
        <ScrollSection delay={0.12}>
          <div className="bg-red-50 border-2 border-red-300 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-600" />
              <h3 className="text-2xl font-bold text-red-900">Caution Areas - Boil Water Before Use</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {wardsWaterData
                .filter(w => w.waterQuality?.status === 'poor')
                .map((ward) => (
                  <div key={ward.name} className="bg-white p-4 rounded-xl border-2 border-red-400">
                    <div className="flex items-center gap-2 mb-2">
                      <XCircle className="w-6 h-6 text-red-600" />
                      <div className="font-bold text-lg text-gray-900">{ward.name}</div>
                    </div>
                    <div className="text-red-700 font-semibold">⚠ Not Safe for Direct Use</div>
                    <div className="text-sm text-gray-600 mt-2">Please boil water for 10 minutes before drinking</div>
                  </div>
                ))
              }
            </div>
          </div>
        </ScrollSection>
      )}

      {/* Weather Info */}
      {selectedWardData && (
        <ScrollSection delay={0.15}>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
                <Cloud className="w-6 h-6 text-teal-600" />
                Weather in Your Area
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
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-teal-50 rounded-xl">
                <div className="text-4xl font-bold text-teal-600">{selectedWardData.weather?.temperature || 'N/A'}°C</div>
                <div className="text-sm text-gray-600 mt-2">Temperature</div>
              </div>
              <div className="text-center p-4 bg-cyan-50 rounded-xl">
                <div className="text-4xl font-bold text-cyan-600">{selectedWardData.weather?.humidity || 'N/A'}%</div>
                <div className="text-sm text-gray-600 mt-2">Humidity</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-4xl font-bold text-blue-600">{selectedWardData.weather?.rainfall?.toFixed(1) || 0} mm</div>
                <div className="text-sm text-gray-600 mt-2">Rainfall</div>
              </div>
            </div>
          </div>
        </ScrollSection>
      )}

      {/* Search */}
      <ScrollSection delay={0.2}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-4 rounded-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search your area..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800 text-lg"
            />
          </div>
        </div>
      </ScrollSection>

      {/* Simple Water Status */}
      <ScrollSection delay={0.3}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900">
            <Droplets className="w-6 h-6 text-teal-600" />
            Water Safety in Your Area
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredWards.map((ward) => {
              const status = ward.waterQuality?.status || 'good';
              const isSafe = status === 'good';
              
              return (
                <motion.div 
                  key={ward.name}
                  whileHover={{ scale: 1.05 }}
                  className={`p-6 rounded-2xl text-center cursor-pointer transition-all ${
                    isSafe 
                      ? 'bg-green-50 border-2 border-green-300 hover:bg-green-100' 
                      : 'bg-red-50 border-2 border-red-300 hover:bg-red-100'
                  }`}
                >
                  {isSafe ? (
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-3" />
                  ) : (
                    <XCircle className="w-16 h-16 text-red-600 mx-auto mb-3" />
                  )}
                  <div className="font-bold text-xl text-gray-900 mb-2">{ward.name}</div>
                  <div className={`text-lg font-semibold ${
                    isSafe ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isSafe ? '✓ Safe to Drink' : '⚠ Boil Before Use'}
                  </div>
                  <div className="text-xs text-gray-500 mt-3">
                    Updated: {new Date(ward.lastUpdated).toLocaleTimeString()}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </ScrollSection>

      {/* Simple Alerts */}
      {alerts.length > 0 && (
        <ScrollSection delay={0.4}>
          <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-900">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
              Important Notices
            </h3>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-5 rounded-xl bg-yellow-50 border-l-4 border-yellow-500">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-lg text-gray-900">{alert.ward}</div>
                      <div className="text-gray-700 mt-1">{alert.message}</div>
                      <div className="text-sm text-gray-600 mt-2">
                        Call 104 for health helpline
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollSection>
      )}
    </div>
  );
};

export default UserDashboard;
