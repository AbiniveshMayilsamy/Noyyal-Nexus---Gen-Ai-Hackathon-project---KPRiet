import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageCircle, CheckCircle } from 'lucide-react';

const AlertBroadcast = () => {
  const [message, setMessage] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [sendingWa, setSendingWa] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async (channel) => {
    if (channel === 'email') setSendingEmail(true);
    if (channel === 'whatsapp') setSendingWa(true);
    
    try {
      const response = await fetch('http://localhost:3001/api/alerts/broadcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ward: 'All Areas',
          severity: 'high',
          message: message,
          channel: channel
        })
      });
      
      if (response.ok) {
        setSent(true);
        setTimeout(() => setSent(false), 5000);
      }
    } catch (error) {
      console.error('Broadcast error:', error);
    } finally {
      if (channel === 'email') setSendingEmail(false);
      if (channel === 'whatsapp') setSendingWa(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto mt-8">
      <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <Send className="w-6 h-6 text-teal-600" />
          Quick Alert Broadcast
        </h2>
        <p className="text-gray-600 mb-6">Instantly send alerts via WhatsApp or Email.</p>

        {sent ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Alert Sent Successfully!</h3>
            <p className="text-gray-600">Please check your inbox / WhatsApp.</p>
          </motion.div>
        ) : (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900">Alert Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
                placeholder="Type the message to send..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleSend('whatsapp')}
                disabled={sendingWa || !message}
                className="w-full py-4 bg-green-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition duration-200 disabled:opacity-50"
              >
                {sendingWa ? 'Sending...' : <><MessageCircle className="w-5 h-5" /> WhatsApp</>}
              </button>
              <button
                onClick={() => handleSend('email')}
                disabled={sendingEmail || !message}
                className="w-full py-4 bg-teal-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-teal-700 transition duration-200 disabled:opacity-50"
              >
                {sendingEmail ? 'Sending...' : <><Mail className="w-5 h-5" /> Email</>}
              </button>
            </div>
          </div>
        )}
      </div>
      
      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl text-sm text-yellow-800">
        <strong>WhatsApp Note:</strong> Since we are using a Twilio Sandbox, your number must first send <i>join &lt;your-sandbox-keyword&gt;</i> to <strong>+14155238886</strong> to be able to receive these automated alerts. Otherwise, Twilio will successfully "process" it on our end but won't deliver it to you!
      </div>
    </div>
  );
};

export default AlertBroadcast;
