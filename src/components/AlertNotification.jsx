import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Mail, MessageSquare, Send, AlertTriangle } from 'lucide-react';

const AlertNotification = () => {
  const [alertType, setAlertType] = useState('email');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  const sendAlert = async (ward, severity, message) => {
    setSending(true);
    setResult(null);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3001/api/alerts/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ward, severity, message, type: alertType })
      });

      const data = await response.json();
      
      if (response.ok) {
        setResult({ success: true, message: data.message });
      } else {
        setResult({ success: false, message: data.error });
      }
    } catch (error) {
      setResult({ success: false, message: 'Failed to send alert' });
    } finally {
      setSending(false);
    }
  };

  const testAlert = () => {
    sendAlert(
      'RS Puram',
      'critical',
      'High risk of typhoid outbreak detected. Immediate intervention required.'
    );
  };

  return (
    <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900">
        <Bell className="w-6 h-6 text-orange-600" />
        Alert Notification System
      </h3>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Notification Type
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => setAlertType('email')}
              className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                alertType === 'email'
                  ? 'bg-teal-50 border-teal-500 text-teal-700'
                  : 'bg-white border-gray-300 text-gray-600'
              }`}
            >
              <Mail className="w-5 h-5 mx-auto mb-1" />
              <div className="text-sm font-semibold">Email</div>
            </button>
            <button
              onClick={() => setAlertType('whatsapp')}
              className={`flex-1 p-3 rounded-xl border-2 transition-all ${
                alertType === 'whatsapp'
                  ? 'bg-green-50 border-green-500 text-green-700'
                  : 'bg-white border-gray-300 text-gray-600'
              }`}
            >
              <MessageSquare className="w-5 h-5 mx-auto mb-1" />
              <div className="text-sm font-semibold">WhatsApp</div>
            </button>
          </div>
        </div>

        <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700">
              <p className="font-semibold mb-1">Automatic Alert System</p>
              <p>Admins receive instant notifications when:</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Critical water quality issues detected</li>
                <li>Disease outbreak predicted (7-14 days advance)</li>
                <li>High-risk zones identified</li>
              </ul>
            </div>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={testAlert}
          disabled={sending}
          className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all disabled:opacity-50"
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
              <Send className="w-5 h-5" />
              Test Alert Notification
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
      </div>
    </div>
  );
};

export default AlertNotification;
