import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sliders, TrendingDown, Droplets, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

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

const InterventionSimulator = () => {
  const [interventions, setInterventions] = useState({
    chlorine: 50,
    filtration: 50,
    awareness: 50
  });

  const baselineCases = [
    { day: 0, cases: 45 },
    { day: 1, cases: 48 },
    { day: 2, cases: 52 },
    { day: 3, cases: 58 },
    { day: 4, cases: 65 },
    { day: 5, cases: 72 },
    { day: 6, cases: 78 },
    { day: 7, cases: 82 }
  ];

  const calculatePrediction = () => {
    const chlorineEffect = (100 - interventions.chlorine) / 100;
    const filtrationEffect = (100 - interventions.filtration) / 100;
    const awarenessEffect = (100 - interventions.awareness) / 100;
    const combinedEffect = (chlorineEffect + filtrationEffect + awarenessEffect) / 3;

    return baselineCases.map(point => ({
      day: point.day,
      baseline: point.cases,
      predicted: Math.round(point.cases * combinedEffect)
    }));
  };

  const data = calculatePrediction();
  const reduction = ((data[7].baseline - data[7].predicted) / data[7].baseline * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <ScrollSection>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <Sliders className="w-6 h-6 text-teal-600" />
          Intervention Simulator
        </h2>
        <p className="text-gray-600 mb-6">Model the impact of interventions on disease cases</p>

        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-cyan-600" />
                Chlorination Level
              </label>
              <span className="text-sm font-bold text-teal-600">{interventions.chlorine}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={interventions.chlorine}
              onChange={(e) => setInterventions({ ...interventions, chlorine: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Water Filtration
              </label>
              <span className="text-sm font-bold text-teal-600">{interventions.filtration}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={interventions.filtration}
              onChange={(e) => setInterventions({ ...interventions, filtration: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 text-green-600" />
                Public Awareness
              </label>
              <span className="text-sm font-bold text-teal-600">{interventions.awareness}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={interventions.awareness}
              onChange={(e) => setInterventions({ ...interventions, awareness: parseInt(e.target.value) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
          </div>
        </div>

        <motion.div
          key={reduction}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-6 p-4 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-xl"
        >
          <div className="text-center">
            <div className="text-4xl font-black text-green-600 mb-2">{reduction}%</div>
            <div className="text-sm font-semibold text-gray-700">Predicted Case Reduction in 7 Days</div>
            <div className="text-xs text-gray-600 mt-1">
              From {data[7].baseline} to {data[7].predicted} cases
            </div>
          </div>
        </motion.div>
        </div>
      </ScrollSection>

      <ScrollSection delay={0.1}>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
          <h3 className="text-xl font-bold mb-4 text-gray-900">7-Day Projection</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" label={{ value: 'Days', position: 'insideBottom', offset: -5 }} />
              <YAxis label={{ value: 'Cases', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="baseline" stroke="#ef4444" strokeWidth={2} name="Without Intervention" />
              <Line type="monotone" dataKey="predicted" stroke="#10b981" strokeWidth={3} name="With Intervention" />
            </LineChart>
          </ResponsiveContainer>
        </div>
        </div>
      </ScrollSection>
    </div>
  );
};

export default InterventionSimulator;
