import { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, User, Lock, Waves, AlertCircle } from 'lucide-react';
import { users } from '../data/mockData';
import { loginUser } from '../services/auth';

const Login = ({ onLogin, onSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [useDatabase, setUseDatabase] = useState(false);
  const [selectedRole, setSelectedRole] = useState('user');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (useDatabase) {
        // Database authentication
        const user = await loginUser(username, password);
        onLogin(user);
      } else {
        // Mock authentication (fallback)
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
          onLogin(user);
        } else {
          setError('Invalid credentials');
        }
      }
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = (role) => {
    const user = users.find(u => u.role === role);
    onLogin(user);
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const googleUser = {
        username: 'google_' + Date.now(),
        name: 'Google User',
        email: 'user@gmail.com',
        role: selectedRole,
        department: selectedRole === 'admin' ? 'Administration' : selectedRole === 'doctor' ? 'Medical' : 'Citizen',
        authProvider: 'google',
        loginTime: new Date().toISOString()
      };
      
      if (useDatabase) {
        await fetch('http://localhost:3001/api/auth/google-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(googleUser)
        });
      }
      
      onLogin(googleUser);
    } catch (error) {
      setError('Google login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-cyan-50 flex items-center justify-center p-4 relative">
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

      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="bg-white/20 backdrop-blur-md shadow-xl border border-white/40 p-8 rounded-3xl w-full max-w-md relative z-10"
      >
        <div className="text-center mb-8">
          <Waves className="w-16 h-16 text-teal-600 mx-auto mb-4" />
          <h1 className="text-3xl font-black bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Noyyal Nexus
          </h1>
          <p className="text-gray-600 text-sm mt-2">AI-Powered Disease Surveillance</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
                placeholder="Enter username"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-900">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
                placeholder="Enter password"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-300 rounded-xl text-red-600 text-sm">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="w-full py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-shadow disabled:opacity-50">
            <LogIn className="w-5 h-5" />
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2 text-gray-900">Select Role for Google Login</label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-teal-500 text-gray-800"
            >
              <option value="user">Citizen / User</option>
              <option value="doctor">Doctor / Medical Staff</option>
              <option value="admin">Administrator</option>
            </select>
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {loading ? 'Signing In...' : `Continue with Google as ${selectedRole === 'admin' ? 'Admin' : selectedRole === 'doctor' ? 'Doctor' : 'Citizen'}`}
          </button>
        </form>

        <div className="mt-4 text-center">
          <label className="flex items-center justify-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={useDatabase}
              onChange={(e) => setUseDatabase(e.target.checked)}
              className="rounded"
            />
            Use Database Authentication
          </label>
        </div>

        <div className="mt-6 p-4 bg-teal-50 border border-teal-200 rounded-xl">
          <h3 className="text-sm font-semibold text-teal-600 mb-3">Quick Login</h3>
          <div className="space-y-2 text-xs">
            <button onClick={() => quickLogin('admin')} className="w-full p-2 bg-white/50 rounded-lg hover:bg-white transition-colors text-left">
              <div className="font-semibold text-gray-900">Admin</div>
              <div className="text-gray-600">admin / admin123</div>
            </button>
            <button onClick={() => quickLogin('user')} className="w-full p-2 bg-white/50 rounded-lg hover:bg-white transition-colors text-left">
              <div className="font-semibold text-gray-900">User</div>
              <div className="text-gray-600">user / user123</div>
            </button>
            <button onClick={() => quickLogin('doctor')} className="w-full p-2 bg-white/50 rounded-lg hover:bg-white transition-colors text-left">
              <div className="font-semibold text-gray-900">Doctor</div>
              <div className="text-gray-600">doctor / doctor123</div>
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={onSignup}
            className="text-sm text-teal-600 hover:text-teal-700 font-semibold"
          >
            Don't have an account? Sign Up
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
