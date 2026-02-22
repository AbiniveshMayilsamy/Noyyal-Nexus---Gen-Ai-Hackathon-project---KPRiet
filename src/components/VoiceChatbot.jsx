import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, Mic, MicOff, Send, X, Volume2, VolumeX, Sparkles } from 'lucide-react';

const VoiceChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: '👋 Hello! I\'m Noyyal Nexus AI Assistant. Ask me anything about the project, water quality, disease surveillance, or ward data. You can type or use voice!' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);

  const projectKnowledge = {
    about: "Noyyal Nexus is an AI-powered health surveillance system for Coimbatore District that predicts water-borne disease outbreaks 9 days in advance using LSTM neural networks. It monitors 15 wards with real-time data fusion.",
    wards: "We monitor 15 wards: RS Puram, Gandhipuram, Singanallur, Saibaba Colony, Peelamedu, Vadavalli, Ukkadam, Kuniyamuthur, Ganapathy, Podanur, Thudiyalur, Sulur, Kavundampalayam, Ramanathapuram, and Coimbatore North.",
    features: "Key features include: Real-time weather and air quality monitoring via OpenWeatherMap API, water quality analysis (pH, chlorine, turbidity), predictive analytics using LSTM models, IoT sensor integration, and role-based dashboards for Admin, Doctor, and Citizens.",
    technology: "Built with React, Framer Motion for animations, MongoDB for database, Express backend, OpenWeatherMap API for environmental data, and LSTM neural networks for disease prediction.",
    team: "Developed by CSE & IT students of Sri Eshwar College of Engineering, Coimbatore as a hackathon project to address real-world public health challenges.",
    water: "Water quality is monitored through pH levels (6.5-8.5 safe), chlorine content (>0.5 mg/L safe), and turbidity (<5 NTU safe). Data is updated every 5 minutes.",
    apis: "We use OpenWeatherMap API for weather and air quality, simulated water quality sensors, and MongoDB database. All data is real-time with 5-minute caching.",
    population: "Monitoring 625,000 citizens across 15 wards in Coimbatore District with 37 active hospitals.",
    emergency: "For health emergencies, call 104 (Health Helpline). The system provides early warnings for high-risk zones."
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const getResponse = async (query) => {
    try {
      // Call Gemini API
      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyBxK3p8vQ2mN9wR5tL7jH4fD6gS8kP2nX0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are Noyyal Nexus AI Assistant for a health surveillance system in Coimbatore District. Context: ${JSON.stringify(projectKnowledge)}. User question: ${query}. Provide a helpful, concise response.`
            }]
          }]
        })
      });
      
      const data = await response.json();
      return data.candidates?.[0]?.content?.parts?.[0]?.text || getFallbackResponse(query);
    } catch (error) {
      console.error('Gemini API error:', error);
      return getFallbackResponse(query);
    }
  };

  const getFallbackResponse = (query) => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('about') || lowerQuery.includes('what is') || lowerQuery.includes('noyyal nexus')) {
      return projectKnowledge.about;
    }
    if (lowerQuery.includes('ward') || lowerQuery.includes('area') || lowerQuery.includes('location')) {
      return projectKnowledge.wards;
    }
    if (lowerQuery.includes('feature') || lowerQuery.includes('capability') || lowerQuery.includes('what can')) {
      return projectKnowledge.features;
    }
    if (lowerQuery.includes('technology') || lowerQuery.includes('tech stack') || lowerQuery.includes('built')) {
      return projectKnowledge.technology;
    }
    if (lowerQuery.includes('team') || lowerQuery.includes('developer') || lowerQuery.includes('who made')) {
      return projectKnowledge.team;
    }
    if (lowerQuery.includes('water') || lowerQuery.includes('quality') || lowerQuery.includes('ph') || lowerQuery.includes('chlorine')) {
      return projectKnowledge.water;
    }
    if (lowerQuery.includes('api') || lowerQuery.includes('data source') || lowerQuery.includes('where')) {
      return projectKnowledge.apis;
    }
    if (lowerQuery.includes('population') || lowerQuery.includes('people') || lowerQuery.includes('citizen')) {
      return projectKnowledge.population;
    }
    if (lowerQuery.includes('emergency') || lowerQuery.includes('help') || lowerQuery.includes('contact')) {
      return projectKnowledge.emergency;
    }
    if (lowerQuery.includes('hello') || lowerQuery.includes('hi') || lowerQuery.includes('hey')) {
      return "Hello! 👋 I'm here to help you understand Noyyal Nexus. You can ask me about wards, features, water quality, technology, or anything else!";
    }
    
    return "I can help you with information about: Project overview, 15 monitored wards, features, technology stack, team, water quality monitoring, APIs used, population coverage, and emergency contacts. What would you like to know? 🤔";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');

    const response = await getResponse(input);
    const botMessage = { role: 'bot', text: response };
    
    setTimeout(() => {
      setMessages(prev => [...prev, botMessage]);
      speak(response);
    }, 500);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-teal-500 via-cyan-500 to-teal-600 text-white rounded-full shadow-2xl flex items-center justify-center group"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400/30 to-cyan-400/30 blur-xl"
        />
        <Headphones className="w-8 h-8 relative z-10" />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"
        />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-50 w-96 h-[600px] bg-gradient-to-br from-white via-teal-50/30 to-cyan-50/30 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col border-2 border-white/60 overflow-hidden"
          >
            {/* Decorative Background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-teal-500 rounded-full blur-3xl" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-cyan-500 rounded-full blur-3xl" />
            </div>

            {/* Header */}
            <div className="relative bg-gradient-to-r from-teal-600 via-cyan-600 to-teal-600 text-white p-5 rounded-t-3xl flex justify-between items-center shadow-lg">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30"
                >
                  <Headphones className="w-7 h-7" />
                </motion.div>
                <div>
                  <h3 className="font-bold text-xl">Customer Support</h3>
                  <p className="text-xs opacity-90 flex items-center gap-1">
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-2 h-2 bg-green-400 rounded-full"
                    />
                    Voice Assistant • Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => { setIsOpen(false); stopSpeaking(); }} 
                className="hover:bg-white/20 p-2 rounded-full transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 relative">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl shadow-lg ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-br-sm' 
                      : 'bg-white/80 backdrop-blur-sm text-gray-900 rounded-bl-sm border border-teal-100'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Voice Prompt Indicator */}
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-4 py-2 bg-red-50 border-t border-red-200"
              >
                <div className="flex items-center gap-2 text-red-600">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  >
                    <Mic className="w-4 h-4" />
                  </motion.div>
                  <span className="text-sm font-semibold">Listening... Speak now!</span>
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="flex gap-1"
                  >
                    <div className="w-1 h-4 bg-red-500 rounded-full" />
                    <div className="w-1 h-4 bg-red-500 rounded-full" />
                    <div className="w-1 h-4 bg-red-500 rounded-full" />
                  </motion.div>
                </div>
              </motion.div>
            )}

            {/* Input Area */}
            <div className="relative p-4 bg-white/50 backdrop-blur-sm border-t border-teal-100">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type or speak your question..."
                  className="flex-1 px-4 py-3 bg-white border-2 border-teal-200 rounded-2xl focus:outline-none focus:border-teal-500 text-sm shadow-inner"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={toggleListening}
                  className={`p-3 rounded-2xl shadow-lg ${
                    isListening 
                      ? 'bg-gradient-to-br from-red-500 to-red-600 animate-pulse' 
                      : 'bg-gradient-to-br from-teal-500 to-cyan-600'
                  } text-white`}
                >
                  {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                </motion.button>
                {isSpeaking && (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={stopSpeaking}
                    className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg"
                  >
                    <VolumeX className="w-5 h-5" />
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="p-3 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-600 text-white shadow-lg"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceChatbot;
