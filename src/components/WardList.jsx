import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MapPin, Users, Droplets, TrendingUp, TrendingDown } from 'lucide-react';
import { coimbatoreHealthData } from '../data/mockData';

const WardList = () => {
  const [search, setSearch] = useState('');
  const [filterRisk, setFilterRisk] = useState('all');
  const [filterZone, setFilterZone] = useState('all');

  const { wards } = coimbatoreHealthData;

  const filteredWards = wards.filter(ward => {
    const matchSearch = ward.name.toLowerCase().includes(search.toLowerCase());
    const matchRisk = filterRisk === 'all' || ward.riskLevel === filterRisk;
    const matchZone = filterZone === 'all' || ward.zone === filterZone;
    return matchSearch && matchRisk && matchZone;
  });

  const zones = [...new Set(wards.map(w => w.zone))];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-900">Ward Management</h2>
        
        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search wards..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
            />
          </div>

          <select
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
            className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
          >
            <option value="all">All Risk Levels</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>

          <select
            value={filterZone}
            onChange={(e) => setFilterZone(e.target.value)}
            className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
          >
            <option value="all">All Zones</option>
            {zones.map(zone => (
              <option key={zone} value={zone}>{zone}</option>
            ))}
          </select>
        </div>

        {/* Results Count */}
        <div className="text-sm text-gray-600 mb-4">
          Showing {filteredWards.length} of {wards.length} wards
        </div>

        {/* Ward Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredWards.map((ward, idx) => (
            <motion.div
              key={ward.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-4 rounded-xl border-2 bg-white/20 backdrop-blur-md shadow-lg ${
                ward.riskLevel === 'high' ? 'border-red-500' :
                ward.riskLevel === 'medium' ? 'border-orange-500' :
                'border-green-500'
              } hover:scale-105 transition-transform cursor-pointer`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{ward.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {ward.zone}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${
                  ward.riskLevel === 'high' ? 'bg-red-500' :
                  ward.riskLevel === 'medium' ? 'bg-orange-500' : 'bg-green-500'
                }`}>
                  {ward.riskLevel.toUpperCase()}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Risk Score:</span>
                  <span className="font-bold text-gray-900">{ward.riskScore}/10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Population:</span>
                  <span className="flex items-center gap-1 text-gray-900">
                    <Users className="w-4 h-4" />
                    {ward.population.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Admissions:</span>
                  <span className="flex items-center gap-1 text-gray-900">
                    {ward.healthData.trend === 'increasing' ? 
                      <TrendingUp className="w-4 h-4 text-red-600" /> : 
                      <TrendingDown className="w-4 h-4 text-green-600" />
                    }
                    {ward.healthData.admissions}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Water pH:</span>
                  <span className="flex items-center gap-1 text-gray-900">
                    <Droplets className="w-4 h-4" />
                    {ward.waterQuality.ph}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default WardList;
