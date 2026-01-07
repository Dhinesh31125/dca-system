import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Shield } from 'lucide-react';

const Login = ({ onLogin }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'admin'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const user = {
      email: formData.email,
      role: formData.role,
      name: formData.email.split('@')[0],
      timestamp: new Date().toISOString()
    };
    
    onLogin(user);
    navigate(`/${formData.role}`);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-purple-700 flex items-center justify-center p-4">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-purple-500 to-orange-500"></div>
      
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-8 text-white">
            <div className="flex items-center justify-center mb-4">
              <Package className="w-12 h-12 mr-3" />
              <Shield className="w-10 h-10" />
            </div>
            <h1 className="text-3xl text-center mb-2">FedEx DCA</h1>
            <p className="text-purple-200 text-center text-sm">Debt Collection Agency Management</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
                placeholder="••••••••"
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="admin">FedEx Admin</option>
                <option value="finance">FedEx Finance/Operations</option>
                <option value="dca">DCA User (External Agency)</option>
                <option value="auditor">Auditor (Compliance & Risk)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Sign In
            </button>

            <div className="mt-6 text-center text-sm text-gray-500">
              <p>Enterprise-Grade Security</p>
              <p className="mt-1">© 2026 FedEx Corporation</p>
            </div>
          </form>
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white text-sm">
          <p className="mb-2"><strong>Demo Access:</strong></p>
          <ul className="space-y-1 text-purple-100">
            <li>• <strong>Admin:</strong> Full system control and configuration</li>
            <li>• <strong>Finance:</strong> Recovery insights and analytics</li>
            <li>• <strong>DCA:</strong> Assigned case management</li>
            <li>• <strong>Auditor:</strong> Compliance and audit trails</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
