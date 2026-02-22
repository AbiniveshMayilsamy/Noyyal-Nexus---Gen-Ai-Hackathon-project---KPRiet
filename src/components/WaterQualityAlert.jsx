import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Droplets, AlertTriangle, Send } from 'lucide-react';

const WaterQualityAlert = ({ wardData }) => {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  const sendWaterAlert = async () => {
    if (!email) {
      setResult({ success: false, message: 'Please enter email address' });
      return;
    }

    setSending(true);
    setResult(null);

    try {
      const response = await fetch('http://localhost:3001/api/alerts/water-quality', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ward: wardData?.name || 'RS Puram',
          ph: wardData?.waterQuality?.ph || 6.3,
          chlorine: wardData?.waterQuality?.chlorine || 0.3,
          turbidity: wardData?.waterQuality?.turbidity || 8.2,
          recipientEmail: email
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult({ success: true, message: 'Water quality alert sent successfully!' });
        setEmail('');
      } else {
        setResult({ success: false, message: data.error });
      }
    } catch (error) {
      setResult({ success: false, message: 'Failed to send alert' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
        <Droplets className="w-6 h-6 text-blue-600" />
        Water Quality Email Alert
      </h3>

      <div className="space-y-4">
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700">
              <p className="font-semibold mb-1 text-red-900">Unsafe Water Detected</p>
              <p>Send email alerts to citizens when water quality is not suitable for drinking.</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Recipient Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="citizen@example.com"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-teal-500"
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={sendWaterAlert}
          disabled={sending}
          className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
        >
          {sending ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              Sending...
            </>
          ) : (
            <>
              <Mail className="w-5 h-5" />
              Send Water Quality Alert
            </>
          )}
        </motion.button>

        {result && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl ${
              result.success
                ? 'bg-green-50 border border-green-200 text-green-700'
                : 'bg-red-50 border border-red-200 text-red-700'
            }`}
          >
            <p className="font-semibold">{result.message}</p>
          </motion.div>
        )}

        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-xs text-blue-700 flex items-center gap-2">
            <Send className="w-4 h-4" />
            Email includes: Water parameters, safety instructions, and emergency contacts
          </p>
        </div>
      </div>
    </div>
  );
};

export default WaterQualityAlert;
