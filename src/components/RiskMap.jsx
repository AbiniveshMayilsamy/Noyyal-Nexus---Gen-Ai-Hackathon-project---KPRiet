import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { motion } from 'framer-motion';
import { coimbatoreHealthData } from '../data/mockData';
import { Droplets, AlertCircle, TrendingUp } from 'lucide-react';

const AnimatedMarker = ({ ward }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <CircleMarker
      center={[ward.lat, ward.lng]}
      radius={ward.riskScore * 3}
      pathOptions={{
        fillColor: getRiskColor(ward.riskLevel),
        fillOpacity: 0.6,
        color: getRiskColor(ward.riskLevel),
        weight: 2,
      }}
    >
      <Popup>
        <div className="text-gray-900 p-2 min-w-[250px]">
          <h3 className="font-bold text-lg mb-2">{ward.name}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-semibold">Risk Score:</span>
              <span className={`font-bold ${
                ward.riskLevel === 'high' ? 'text-red-600' :
                ward.riskLevel === 'medium' ? 'text-orange-600' : 'text-green-600'
              }`}>{ward.riskScore}/10</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Admissions:</span>
              <span>{ward.healthData.admissions}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Water pH:</span>
              <span>{ward.waterQuality.ph}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Chlorine:</span>
              <span>{ward.waterQuality.chlorine} mg/L</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Rainfall:</span>
              <span>{ward.environmental.rainfall} mm</span>
            </div>
            <div className="mt-2 pt-2 border-t">
              <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${
                ward.riskLevel === 'high' ? 'bg-red-600' :
                ward.riskLevel === 'medium' ? 'bg-orange-600' : 'bg-green-600'
              }`}>
                {ward.riskLevel.toUpperCase()} RISK
              </span>
            </div>
          </div>
        </div>
      </Popup>
    </CircleMarker>
  );
};

const RiskMap = () => {
  const { wards } = coimbatoreHealthData;
  const center = [11.0168, 76.9558];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6"
    >
      <div className="mb-4">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Droplets className="w-6 h-6 text-blue-400 animate-float" />
          Risk Heatmap - Coimbatore District
        </h2>
        <p className="text-gray-400">Real-time ward-level risk visualization</p>
      </div>

      <div className="flex gap-4 mb-4 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-red-500"></div>
          <span className="text-sm">High Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-orange-500"></div>
          <span className="text-sm">Medium Risk</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-green-500"></div>
          <span className="text-sm">Low Risk</span>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden border-2 border-white/20 h-[500px]">
        <MapContainer
          center={center}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {wards.map((ward) => (
            <AnimatedMarker key={ward.id} ward={ward} />
          ))}
        </MapContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {wards.filter(w => w.riskLevel === 'high').map((ward) => (
          <motion.div
            key={ward.id}
            whileHover={{ scale: 1.05 }}
            className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold">{ward.name}</h4>
              <AlertCircle className="w-5 h-5 text-red-400" />
            </div>
            <div className="text-sm text-gray-300">
              <div>Risk: <span className="text-red-400 font-bold">{ward.riskScore}/10</span></div>
              <div>Admissions: {ward.healthData.admissions}</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                <span className="text-xs">{ward.healthData.trend}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RiskMap;
