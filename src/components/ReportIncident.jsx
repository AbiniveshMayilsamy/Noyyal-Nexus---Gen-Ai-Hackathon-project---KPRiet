import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Camera, MapPin, Send, AlertCircle, CheckCircle } from 'lucide-react';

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

const ReportIncident = () => {
  const [formData, setFormData] = useState({
    type: 'cloudy_water',
    description: '',
    location: null,
    photo: null
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const getLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData({
          ...formData,
          location: {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
        });
        setLoading(false);
      },
      () => {
        alert('Unable to get location');
        setLoading(false);
      }
    );
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setTimeout(() => {
        setSuccess(false);
        setFormData({ type: 'cloudy_water', description: '', location: null, photo: null });
      }, 3000);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <ScrollSection>
        <div className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-2">
          <Camera className="w-6 h-6 text-teal-600" />
          Report Water Quality Issue
        </h2>
        <p className="text-gray-600 mb-6">Help us identify water problems in your area</p>

        {success ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-8"
          >
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Report Submitted!</h3>
            <p className="text-gray-600">Thank you for helping keep Coimbatore safe</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900">Issue Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
              >
                <option value="cloudy_water">Cloudy/Dirty Water</option>
                <option value="broken_pipe">Broken Pipe</option>
                <option value="leakage">Water Leakage</option>
                <option value="stagnant_water">Stagnant Water</option>
                <option value="foul_smell">Foul Smell</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
                placeholder="Describe the issue..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-900">Upload Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
              />
              {formData.photo && (
                <img src={formData.photo} alt="Preview" className="mt-2 w-full h-48 object-cover rounded-xl" />
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={getLocation}
                disabled={loading || formData.location}
                className="w-full py-3 bg-cyan-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-cyan-700 transition-colors disabled:opacity-50"
              >
                <MapPin className="w-5 h-5" />
                {formData.location ? 'Location Captured' : 'Get My Location'}
              </button>
              {formData.location && (
                <p className="text-xs text-gray-600 mt-2">
                  Lat: {formData.location.lat.toFixed(6)}, Lng: {formData.location.lng.toFixed(6)}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !formData.location}
              className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        )}
        </div>
      </ScrollSection>

      <ScrollSection delay={0.1}>
        <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl">
          <div className="flex gap-2">
          <AlertCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-gray-700">
            <p className="font-semibold mb-1">Your report helps:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Identify water quality issues faster</li>
              <li>Prevent disease outbreaks</li>
              <li>Improve response times</li>
            </ul>
          </div>
          </div>
        </div>
      </ScrollSection>
    </div>
  );
};

export default ReportIncident;
