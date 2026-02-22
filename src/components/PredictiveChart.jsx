import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { coimbatoreHealthData } from '../data/mockData';
import { TrendingUp, Calendar } from 'lucide-react';

const PredictiveChart = () => {
  const { predictedCases } = coimbatoreHealthData;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white shadow-xl border border-teal-100 p-3 rounded-xl">
          <p className="font-semibold text-gray-900">Day {payload[0].payload.day}</p>
          <p className="text-sm text-gray-600">{payload[0].payload.date}</p>
          <p className="text-lg font-bold text-teal-600 mt-1">
            {payload[0].value} predicted cases
          </p>
        </div>
      );
    }
    return null;
  };

  const peakDay = predictedCases.reduce((max, item) => 
    item.cases > max.cases ? item : max, predictedCases[0]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-gray-900">
          <TrendingUp className="w-6 h-6 text-teal-600 animate-float" />
          14-Day Outbreak Prediction
        </h2>
        <p className="text-gray-600">AI-powered case forecasting using LSTM model</p>
      </div>

      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="mb-6 p-4 bg-gradient-to-r from-teal-50 to-cyan-50 border border-teal-200 rounded-xl"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600 mb-1">Predicted Peak</div>
            <div className="text-3xl font-bold text-teal-600">{peakDay.cases} cases</div>
            <div className="text-sm text-gray-600 mt-1">Day {peakDay.day} - {peakDay.date}</div>
          </div>
          <Calendar className="w-12 h-12 text-teal-600 animate-pulse-slow" />
        </div>
      </motion.div>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={predictedCases}>
            <defs>
              <linearGradient id="colorCases" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#0d9488" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="day" 
              stroke="#6b7280"
              label={{ value: 'Days', position: 'insideBottom', offset: -5, fill: '#6b7280' }}
            />
            <YAxis 
              stroke="#6b7280"
              label={{ value: 'Predicted Cases', angle: -90, position: 'insideLeft', fill: '#6b7280' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="cases" 
              stroke="#0d9488" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorCases)"
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl">
          <div className="text-sm text-gray-600 mb-1">Current Trend</div>
          <div className="text-2xl font-bold text-teal-600">Increasing</div>
          <div className="text-xs text-gray-500 mt-1">+35% from baseline</div>
        </div>
        <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-xl">
          <div className="text-sm text-gray-600 mb-1">Model Accuracy</div>
          <div className="text-2xl font-bold text-cyan-600">92.3%</div>
          <div className="text-xs text-gray-500 mt-1">Based on historical data</div>
        </div>
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
          <div className="text-sm text-gray-600 mb-1">Intervention Window</div>
          <div className="text-2xl font-bold text-green-600">5 Days</div>
          <div className="text-xs text-gray-500 mt-1">Before peak outbreak</div>
        </div>
      </div>
    </motion.div>
  );
};

export default PredictiveChart;
