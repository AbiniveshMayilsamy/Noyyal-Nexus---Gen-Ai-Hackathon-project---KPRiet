import { motion } from 'framer-motion';
import { Droplets, Waves, TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Animated Water Background */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500/20 via-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.3, 1, 1.3],
              rotate: [360, 180, 0],
            }}
            transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-full blur-3xl"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Animated Water Droplets */}
            <div className="flex justify-center gap-4 mb-8">
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0 }}
              >
                <Droplets className="w-16 h-16 text-cyan-400" fill="currentColor" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.3 }}
              >
                <Waves className="w-16 h-16 text-blue-400" />
              </motion.div>
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
              >
                <Droplets className="w-16 h-16 text-purple-400" fill="currentColor" />
              </motion.div>
            </div>

            {/* Main Title with Water Font Style */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient" style={{ fontFamily: "'Righteous', cursive" }}>
                Coimbatore
              </span>
              <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent animate-gradient" style={{ fontFamily: "'Righteous', cursive" }}>
                Health Nexus
              </span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto"
            >
              AI-Powered Water-Borne Disease Surveillance System
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
            >
              Predicting outbreaks before they happen. Protecting 600,000+ citizens across 15 wards in Coimbatore District through data fusion and machine learning.
            </motion.p>

            {/* CTA Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onGetStarted}
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-full text-white font-bold text-lg flex items-center gap-3 mx-auto shadow-2xl hover:shadow-cyan-500/50 transition-all"
            >
              Get Started
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </motion.button>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
          >
            <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Predictive Analytics</h3>
              <p className="text-gray-400 text-sm">9-day advance outbreak warnings with 87% confidence using LSTM AI models</p>
            </div>

            <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 mb-4">
                <Waves className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Data Fusion</h3>
              <p className="text-gray-400 text-sm">Combines health, water quality, and environmental data for accurate predictions</p>
            </div>

            <div className="glass-card p-6 text-center hover:scale-105 transition-transform">
              <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Real-Time Monitoring</h3>
              <p className="text-gray-400 text-sm">15 wards monitored 24/7 with instant alerts for high-risk zones</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="glass-card m-4 p-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">15</div>
            <div className="text-sm text-gray-400 mt-1">Wards Monitored</div>
          </div>
          <div>
            <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">600K+</div>
            <div className="text-sm text-gray-400 mt-1">Citizens Protected</div>
          </div>
          <div>
            <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">92.3%</div>
            <div className="text-sm text-gray-400 mt-1">AI Accuracy</div>
          </div>
          <div>
            <div className="text-4xl font-black bg-gradient-to-r from-pink-400 to-red-500 bg-clip-text text-transparent">9 Days</div>
            <div className="text-sm text-gray-400 mt-1">Early Warning</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
