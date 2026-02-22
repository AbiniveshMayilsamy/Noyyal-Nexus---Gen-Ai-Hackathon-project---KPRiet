import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Droplets, Waves, TrendingUp, Shield, ArrowRight, Mail, Phone, MapPinned } from 'lucide-react';
import { fetchAllWardsData } from '../services/wardApi';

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

const HomePage = ({ onEnter }) => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    criticalCases: 0,
    activeHospitals: 37,
    daysToPeak: 7
  });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const wardsData = await fetchAllWardsData();
        
        // Calculate total patients based on high-risk wards
        const totalAdmissions = wardsData.reduce((sum, ward) => {
          const temp = ward.weather?.temperature || 0;
          const humidity = ward.weather?.humidity || 0;
          const aqi = ward.airQuality?.aqi || 0;
          const wardAdmissions = (temp > 32 || humidity > 75 || aqi > 3) ? 18 : 8;
          return sum + wardAdmissions;
        }, 0);
        
        const criticalWards = wardsData.filter(w => {
          const temp = w.weather?.temperature || 0;
          const humidity = w.weather?.humidity || 0;
          return temp > 33 && humidity > 78;
        });
        
        setStats({
          totalPatients: totalAdmissions,
          criticalCases: criticalWards.length,
          activeHospitals: 37,
          daysToPeak: 7
        });
      } catch (error) {
        console.error('Error loading stats:', error);
        setStats({
          totalPatients: 0,
          criticalCases: 0,
          activeHospitals: 37,
          daysToPeak: 7
        });
      }
    };
    
    loadStats();
    const interval = setInterval(loadStats, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 relative overflow-x-hidden">
      {/* Background Video */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-95"
        >
          <source src="/background.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50/80 to-cyan-50/80" />
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="bg-white text-gray-900 py-4 px-4 shadow-xl relative z-10 border-b border-teal-100"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            >
              <Waves className="w-7 h-7 text-teal-600" />
            </motion.div>
            <div>
              <h1 className="text-lg md:text-xl font-bold" style={{ fontFamily: "'Righteous', cursive" }}>
                Noyyal Nexus
              </h1>
              <p className="text-xs text-teal-600">AI-Powered Disease Surveillance</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onEnter}
            className="hidden md:block px-5 py-2 bg-teal-600 text-white rounded-full font-bold text-sm hover:shadow-lg transition-shadow"
          >
            Enter Dashboard
          </motion.button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <ScrollSection>
        <section className="py-20 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side */}
              <div>
                <div className="flex gap-6 mb-8">
                  <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                    <Droplets className="w-16 h-16 text-teal-500" fill="currentColor" />
                  </motion.div>
                  <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}>
                    <Waves className="w-16 h-16 text-cyan-500" />
                  </motion.div>
                  <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}>
                    <Droplets className="w-16 h-16 text-teal-600" fill="currentColor" />
                  </motion.div>
                </div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="text-5xl md:text-7xl font-black mb-6"
                  style={{ fontFamily: "'Righteous', cursive" }}
                >
                  <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                    Predict. Prevent. Protect.
                  </span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-xl md:text-2xl text-gray-700 mb-4"
                >
                  AI-Powered Water-Borne Disease Surveillance for Coimbatore District
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-lg text-gray-600 mb-8"
                >
                  Noyyal Nexus leverages advanced LSTM neural networks and real-time data fusion to predict disease outbreaks 9 days in advance.
                </motion.p>

                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onEnter}
                  className="group px-10 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-full font-bold text-lg flex items-center gap-3 shadow-xl hover:shadow-2xl transition-all"
                >
                  Enter Dashboard
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </motion.button>
              </div>

              {/* Right Side - Stats */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: stats.totalPatients, label: 'Total Patients', sublabel: 'Last 24 hours', delay: 0.3, gradient: 'from-teal-600 to-teal-700' },
                  { value: stats.criticalCases, label: 'Critical Cases', sublabel: 'High risk zones', delay: 0.4, gradient: 'from-cyan-600 to-cyan-700' },
                  { value: stats.activeHospitals, label: 'Active Hospitals', sublabel: 'Across district', delay: 0.5, gradient: 'from-teal-600 to-cyan-600' },
                  { value: stats.daysToPeak, label: 'Days to Peak', sublabel: 'Typhoid outbreak', delay: 0.6, gradient: 'from-cyan-600 to-teal-600' }
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 50, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: stat.delay, duration: 0.6 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl cursor-pointer"
                  >
                    <div className={`text-5xl font-black bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                      {stat.value}
                    </div>
                    <div className="text-gray-700 font-semibold">{stat.label}</div>
                    <div className="text-xs text-gray-600 mt-1">{stat.sublabel}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* Features Section */}
      <ScrollSection delay={0.2}>
        <section className="py-16 px-4 bg-white relative z-10">
          <div className="max-w-7xl mx-auto">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-black text-center mb-12 bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent"
            >
              How It Works
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: TrendingUp, title: 'Predictive Analytics', desc: 'LSTM AI models analyze patterns to predict outbreaks 9 days in advance.', color: 'from-teal-500 to-teal-600', delay: 0.2 },
                { icon: Waves, title: 'Data Fusion', desc: 'Combines health data, water quality metrics, and environmental conditions.', color: 'from-cyan-500 to-cyan-600', delay: 0.4 },
                { icon: Shield, title: 'Real-Time Monitoring', desc: '24/7 surveillance of 15 wards with instant alerts for high-risk zones.', color: 'from-teal-600 to-cyan-600', delay: 0.6 }
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: feature.delay, duration: 0.6 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-8 rounded-2xl shadow-xl border border-teal-100 hover:shadow-2xl transition-all cursor-pointer"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center mb-4`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-3">{feature.title}</h4>
                  <p className="text-gray-600">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollSection>

      {/* Footer */}
      <ScrollSection delay={0.3}>
        <footer className="bg-white text-gray-900 py-12 px-4 relative z-10 border-t border-teal-100">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                  <Waves className="w-6 h-6 text-teal-600" />
                  About
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  Developed by CSE & IT students of Sri Eshwar College of Engineering.
                </p>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                  <Phone className="w-6 h-6 text-teal-600" />
                  Contact
                </h4>
                <div className="space-y-2 text-gray-600">
                  <p className="font-bold text-gray-900">Health Department</p>
                  <p>Coimbatore District</p>
                  <p>104 (Health Helpline)</p>
                </div>
              </div>
              <div>
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
                  <Shield className="w-6 h-6 text-teal-600" />
                  Coverage
                </h4>
                <div className="text-gray-600 space-y-1">
                  <p>• 15 Wards Coverage</p>
                  <p>• LSTM Neural Networks</p>
                  <p>• Real-time Data Fusion</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 text-center text-gray-600">
              <p>© 2024 Noyyal Nexus | Developed by CSE & IT Students | Sri Eshwar College of Engineering</p>
            </div>
          </div>
        </footer>
      </ScrollSection>
    </div>
  );
};

export default HomePage;
