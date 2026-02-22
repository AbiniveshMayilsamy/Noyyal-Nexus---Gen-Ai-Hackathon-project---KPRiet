import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Brain, TrendingUp, AlertTriangle, Loader } from 'lucide-react';
import { analyzeWaterQuality, predictOutbreak, generateRecommendations } from '../services/geminiService';

const GeminiInsights = ({ wardsData }) => {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('analysis');

  const generateInsights = async () => {
    setLoading(true);
    try {
      const [analysis, prediction, recommendations] = await Promise.all([
        analyzeWaterQuality(wardsData[0]),
        predictOutbreak(wardsData),
        generateRecommendations(wardsData[0].name, {
          temperature: wardsData[0].weather?.temperature,
          humidity: wardsData[0].weather?.humidity
        })
      ]);

      setInsights({ analysis, prediction, recommendations });
    } catch (error) {
      console.error('Error generating insights:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold flex items-center gap-2 text-gray-900">
          <Sparkles className="w-6 h-6 text-purple-600" />
          Gemini AI Insights
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateInsights}
          disabled={loading}
          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Brain className="w-4 h-4" />
              Generate Insights
            </>
          )}
        </motion.button>
      </div>

      {insights && (
        <>
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setActiveTab('analysis')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                activeTab === 'analysis'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/50 text-gray-700'
              }`}
            >
              Water Analysis
            </button>
            <button
              onClick={() => setActiveTab('prediction')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                activeTab === 'prediction'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/50 text-gray-700'
              }`}
            >
              Outbreak Prediction
            </button>
            <button
              onClick={() => setActiveTab('recommendations')}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
                activeTab === 'recommendations'
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/50 text-gray-700'
              }`}
            >
              Recommendations
            </button>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-white/50 rounded-xl"
          >
            {activeTab === 'analysis' && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <h4 className="font-bold text-gray-900">Water Quality Analysis</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{insights.analysis}</p>
              </div>
            )}

            {activeTab === 'prediction' && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <h4 className="font-bold text-gray-900">Disease Outbreak Prediction</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{insights.prediction}</p>
              </div>
            )}

            {activeTab === 'recommendations' && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-5 h-5 text-green-600" />
                  <h4 className="font-bold text-gray-900">Health Recommendations</h4>
                </div>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{insights.recommendations}</p>
              </div>
            )}
          </motion.div>

          <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <p className="text-xs text-purple-700 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Powered by Google Gemini AI - Real-time analysis and predictions
            </p>
          </div>
        </>
      )}

      {!insights && !loading && (
        <div className="text-center py-8 text-gray-500">
          <Brain className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Click "Generate Insights" to get AI-powered analysis</p>
        </div>
      )}
    </div>
  );
};

export default GeminiInsights;
