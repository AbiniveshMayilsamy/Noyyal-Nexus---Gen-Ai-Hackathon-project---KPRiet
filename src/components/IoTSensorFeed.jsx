import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Radio, Droplets, Thermometer, Wind, Activity } from 'lucide-react';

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

const IoTSensorFeed = () => {
  const [sensors, setSensors] = useState([
    { id: 1, name: 'Siruvani Intake', location: 'Siruvani Dam', ph: 7.2, chlorine: 0.6, turbidity: 2.1, temp: 28, status: 'online' },
    { id: 2, name: 'Pillur Pipeline', location: 'Pillur Reservoir', ph: 7.4, chlorine: 0.7, turbidity: 1.8, temp: 27, status: 'online' },
    { id: 3, name: 'RS Puram Station', location: 'RS Puram Ward', ph: 6.8, chlorine: 0.4, turbidity: 4.2, temp: 29, status: 'warning' },
    { id: 4, name: 'Gandhipuram Hub', location: 'Gandhipuram Ward', ph: 7.1, chlorine: 0.5, turbidity: 3.1, temp: 28, status: 'online' }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors(prev => prev.map(sensor => ({
        ...sensor,
        ph: Math.max(6.0, Math.min(8.5, sensor.ph + (Math.random() - 0.5) * 0.2)),
        chlorine: Math.max(0.2, Math.min(1.0, sensor.chlorine + (Math.random() - 0.5) * 0.1)),
        turbidity: Math.max(0.5, Math.min(10, sensor.turbidity + (Math.random() - 0.5) * 0.5)),
        temp: Math.max(25, Math.min(35, sensor.temp + (Math.random() - 0.5) * 0.5)),
        status: sensor.ph < 6.5 || sensor.ph > 8.5 || sensor.chlorine < 0.5 ? 'warning' : 'online'
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <ScrollSection>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <Radio className="w-6 h-6 text-teal-600 animate-pulse" />
          Live IoT Sensor Feed
        </h2>
        <p className="text-gray-600 mb-6">Real-time water quality monitoring from field sensors</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sensors.map((sensor, index) => (
            <motion.div
              key={sensor.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`p-4 rounded-xl border-2 transition-all ${
                sensor.status === 'warning' 
                  ? 'bg-red-50 border-red-300' 
                  : 'bg-green-50 border-green-300'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{sensor.name}</h3>
                  <p className="text-xs text-gray-600">{sensor.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className={`w-3 h-3 rounded-full ${
                      sensor.status === 'warning' ? 'bg-red-500' : 'bg-green-500'
                    }`}
                  />
                  <span className={`text-xs font-semibold ${
                    sensor.status === 'warning' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {sensor.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-600" />
                  <div>
                    <div className="text-xs text-gray-600">pH</div>
                    <div className={`text-lg font-bold ${
                      sensor.ph < 6.5 || sensor.ph > 8.5 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {sensor.ph.toFixed(1)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-cyan-600" />
                  <div>
                    <div className="text-xs text-gray-600">Chlorine</div>
                    <div className={`text-lg font-bold ${
                      sensor.chlorine < 0.5 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {sensor.chlorine.toFixed(1)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-purple-600" />
                  <div>
                    <div className="text-xs text-gray-600">Turbidity</div>
                    <div className="text-lg font-bold text-gray-900">
                      {sensor.turbidity.toFixed(1)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-orange-600" />
                  <div>
                    <div className="text-xs text-gray-600">Temp</div>
                    <div className="text-lg font-bold text-gray-900">
                      {sensor.temp.toFixed(1)}°C
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-xs text-gray-500">
                Last update: {new Date().toLocaleTimeString()}
              </div>
            </motion.div>
          ))}
        </div>
        </div>
      </ScrollSection>

      <ScrollSection delay={0.1}>
        <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl">
          <div className="flex gap-2">
          <Radio className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">IoT Sensor Network:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Real-time monitoring every 2 seconds</li>
              <li>Automatic alerts for anomalies</li>
              <li>4 active sensors across Coimbatore</li>
            </ul>
          </div>
          </div>
        </div>
      </ScrollSection>
    </div>
  );
};

export default IoTSensorFeed;
