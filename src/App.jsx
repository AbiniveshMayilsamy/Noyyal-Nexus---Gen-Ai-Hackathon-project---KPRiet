import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Waves, BarChart3, Map, Menu, X, LogOut, List, TrendingUp, Info, Camera, Sliders, Radio, Brain, Send } from 'lucide-react';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import UserDashboard from './components/UserDashboard';
import RiskMap from './components/RiskMap';
import PredictiveChart from './components/PredictiveChart';
import WardList from './components/WardList';
import Analytics from './components/Analytics';
import About from './components/About';
import ReportIncident from './components/ReportIncident';
import InterventionSimulator from './components/InterventionSimulator';
import IoTSensorFeed from './components/IoTSensorFeed';
import DiseasePredictor from './components/DiseasePredictor';
import AlertBroadcast from './components/AlertBroadcast';
import AlertNotification from './components/AlertNotification';
import WaterQualityAlert from './components/WaterQualityAlert';
import GeminiInsights from './components/GeminiInsights';
import VoiceChatbot from './components/VoiceChatbot';

function App() {
  const [showHome, setShowHome] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = user?.role === 'user' 
    ? [
        { id: 'dashboard', label: 'Home', icon: BarChart3 },
        { id: 'report', label: 'Report Issue', icon: Camera },
        { id: 'about', label: 'About', icon: Info },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
        { id: 'wards', label: 'Wards', icon: List },
        { id: 'map', label: 'Map', icon: Map },
        { id: 'predictions', label: 'Forecast', icon: Waves },
        { id: 'analytics', label: 'Analytics', icon: TrendingUp },
        { id: 'report', label: 'Report', icon: Camera },
        { id: 'simulator', label: 'Simulator', icon: Sliders },
        { id: 'iot', label: 'IoT Feed', icon: Radio },
        { id: 'ai', label: 'AI Predict', icon: Brain },
        { id: 'alerts', label: 'Broadcast', icon: Send },
        { id: 'about', label: 'About', icon: Info },
      ];

  const handleLogout = () => {
    setUser(null);
    setShowHome(true);
    setActiveTab('dashboard');
  };

  const handleHomeClick = () => {
    setUser(null);
    setShowHome(true);
    setActiveTab('dashboard');
  };

  if (showHome) {
    return <HomePage onEnter={() => setShowHome(false)} />;
  }

  if (showSignup) {
    return (
      <Signup 
        onBack={() => setShowSignup(false)} 
        onSignupSuccess={() => {
          setShowSignup(false);
          alert('Account created successfully! Please login.');
        }} 
      />
    );
  }

  if (!user) {
    return <Login onLogin={setUser} onSignup={() => setShowSignup(true)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 relative">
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

      {/* Coimbatore Decorative Images */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      </div>

      {/* Header */}
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} className="relative z-50 bg-white m-4 p-2 rounded-xl shadow-xl border border-teal-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 10, ease: "linear" }}>
              <Waves className="w-5 h-5 text-teal-600" />
            </motion.div>
            <button onClick={handleHomeClick} className="text-left hover:opacity-80 transition-opacity">
              <h1 className="text-base md:text-lg font-bold text-gray-900">
                Noyyal Nexus
              </h1>
              <p className="text-xs text-teal-600">Welcome, {user.name}</p>
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-1 items-center">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1 px-2 py-1.5 rounded-lg font-semibold text-xs transition-all ${
                    activeTab === tab.id
                      ? 'bg-teal-600 text-white shadow-lg'
                      : 'bg-teal-50 hover:bg-teal-100 text-teal-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </motion.button>
              );
            })}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg bg-teal-50">
            {menuOpen ? <X className="w-6 h-6 text-teal-600" /> : <Menu className="w-6 h-6 text-teal-600" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden mt-4 space-y-2 overflow-hidden"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all ${
                      activeTab === tab.id
                        ? 'bg-teal-600 text-white'
                        : 'bg-teal-50 hover:bg-teal-100 text-teal-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 text-gray-700 font-semibold text-sm"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 p-4 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div key="dashboard" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              {user.role === 'admin' && <AdminDashboard />}
              {user.role === 'doctor' && <DoctorDashboard />}
              {user.role === 'user' && <UserDashboard />}
            </motion.div>
          )}
          {activeTab === 'wards' && (
            <motion.div key="wards" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <WardList />
            </motion.div>
          )}
          {activeTab === 'map' && (
            <motion.div key="map" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <RiskMap />
            </motion.div>
          )}
          {activeTab === 'predictions' && (
            <motion.div key="predictions" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <PredictiveChart />
            </motion.div>
          )}
          {activeTab === 'analytics' && (
            <motion.div key="analytics" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <Analytics />
            </motion.div>
          )}
          {activeTab === 'about' && (
            <motion.div key="about" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <About />
            </motion.div>
          )}
          {activeTab === 'report' && (
            <motion.div key="report" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <ReportIncident />
            </motion.div>
          )}
          {activeTab === 'simulator' && (
            <motion.div key="simulator" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <InterventionSimulator />
            </motion.div>
          )}
          {activeTab === 'iot' && (
            <motion.div key="iot" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <IoTSensorFeed />
            </motion.div>
          )}
          {activeTab === 'ai' && (
            <motion.div key="ai" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <DiseasePredictor />
              <div className="mt-6">
                <GeminiInsights wardsData={[]} />
              </div>
            </motion.div>
          )}
          {activeTab === 'alerts' && (
            <motion.div key="alerts" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <AlertBroadcast />
              <div className="mt-6">
                <AlertNotification />
              </div>
              <div className="mt-6">
                <WaterQualityAlert />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 bg-white m-4 p-6 rounded-2xl shadow-xl border border-teal-100"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">About</h3>
              <p className="text-gray-600 text-sm">Developed by CSE & IT students of <span className="text-teal-600 font-semibold">Sri Eshwar College of Engineering</span>, Coimbatore.</p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Contact</h3>
              <p className="text-gray-600 text-sm">
                <span className="font-semibold text-gray-900">Health Department</span><br />
                Coimbatore District<br />
                Siruvani Water Supply • Kovai Kutralam<br />
                Emergency: 104 (Health Helpline)
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Technology</h3>
              <p className="text-gray-600 text-sm">Powered by AI & Data Fusion<br />Monitoring: Marudhamalai, Gandhipuram, RS Puram<br />LSTM Neural Networks<br />Sri Eshwar College of Engineering</p>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 text-center text-gray-600 text-sm">
            <p>© 2024 Noyyal Nexus | Developed by CSE & IT Students | Sri Eshwar College of Engineering</p>
          </div>
        </div>
      </motion.footer>

      {/* Voice Chatbot */}
      <VoiceChatbot />
    </div>
  );
}

export default App;
