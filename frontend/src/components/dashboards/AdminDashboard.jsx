import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardLayout from '../shared/DashboardLayout';
import { 
  Home, Users, Building2, FileText, Settings, 
  AlertTriangle, Activity, DollarSign, TrendingUp,
  Shield, UserPlus, Clock, CheckCircle
} from 'lucide-react';
import StatCard from '../shared/StatCard';
import { dcaAgencies, users, cases, auditLogs, performanceData, slaRules } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const AdminDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Dashboard Overview', path: '/admin' },
    { id: 'users', icon: Users, label: 'User Management', path: '/admin/users' },
    { id: 'dcas', icon: Building2, label: 'DCA Management', path: '/admin/dcas' },
    { id: 'sla', icon: Clock, label: 'SLA Configuration', path: '/admin/sla' },
    { id: 'sop', icon: FileText, label: 'SOP Management', path: '/admin/sop' },
    { id: 'analytics', icon: Activity, label: 'System Analytics', path: '/admin/analytics' },
    { id: 'settings', icon: Settings, label: 'System Settings', path: '/admin/settings' },
  ];

  const handleNavigation = (item) => {
    setActiveView(item.id);
    navigate(item.path);
  };

  const sidebar = (
    <div className="h-full overflow-y-auto py-4">
      <nav className="px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavigation(item)}
            className={`w-full flex items-center px-3 py-2.5 text-sm rounded-lg transition-colors ${
              activeView === item.id
                ? 'bg-purple-50 text-purple-700 border-l-4 border-purple-700'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <item.icon className="h-5 w-5 mr-3" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );

  return (
    <DashboardLayout
      user={user}
      onLogout={onLogout}
      sidebar={sidebar}
      title="System Administration"
    >
      <Routes>
        <Route path="/" element={<OverviewView />} />
        <Route path="/users" element={<UsersView />} />
        <Route path="/dcas" element={<DCAsView />} />
        <Route path="/sla" element={<SLAView />} />
        <Route path="/sop" element={<SOPView />} />
        <Route path="/analytics" element={<AnalyticsView />} />
        <Route path="/settings" element={<SettingsView />} />
      </Routes>
    </DashboardLayout>
  );
};

const OverviewView = () => {
  const totalRecovered = cases.reduce((sum, c) => sum + c.amount, 0);
  const activeDCAs = dcaAgencies.filter(d => d.status === 'active').length;
  const totalCases = cases.length;
  const criticalCases = cases.filter(c => c.priority === 'critical').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">System Overview</h2>
        <p className="text-gray-600">Enterprise-wide dashboard and system control</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Outstanding"
          value={`$${(totalRecovered / 1000).toFixed(0)}K`}
          change="+12% vs last month"
          trend="up"
          icon={DollarSign}
          color="purple"
        />
        <StatCard
          title="Active DCAs"
          value={activeDCAs}
          change={`${dcaAgencies.filter(d => d.status === 'pending').length} pending approval`}
          icon={Building2}
          color="blue"
        />
        <StatCard
          title="Total Cases"
          value={totalCases}
          change={`${criticalCases} critical`}
          icon={AlertTriangle}
          color="orange"
        />
        <StatCard
          title="System Uptime"
          value="99.9%"
          change="Last 30 days"
          trend="up"
          icon={Activity}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">Recovery Performance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="recovered" stroke="#7c3aed" name="Recovered" strokeWidth={2} />
              <Line type="monotone" dataKey="target" stroke="#f97316" name="Target" strokeWidth={2} strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">DCA Performance Comparison</h3>
          <div className="space-y-3">
            {dcaAgencies.filter(d => d.status === 'active').map(dca => (
              <div key={dca.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{dca.name}</p>
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-600">
                    <span>Performance: {dca.performance}%</span>
                    <span>Cases: {dca.caseLoad}</span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs ${dca.performance >= 90 ? 'bg-green-100 text-green-700' : dca.performance >= 80 ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                  {dca.recoveryRate}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">Recent System Activity</h3>
        <div className="space-y-3">
          {auditLogs.slice(0, 5).map(log => (
            <div key={log.id} className="flex items-start gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
              <div className={`h-2 w-2 rounded-full mt-2 ${log.level === 'success' ? 'bg-green-500' : log.level === 'warning' ? 'bg-orange-500' : 'bg-blue-500'}`}></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{log.details}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span>{log.user}</span>
                  <span>•</span>
                  <span>{log.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const UsersView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">User Management</h2>
        <p className="text-gray-600">Manage system users and permissions</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        <UserPlus className="h-4 w-4" />
        Add User
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">User</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Role</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Last Login</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {users.map(user => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">
                <div>
                  <div className="text-sm text-gray-900">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700">
                  {user.role.toUpperCase()}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${user.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                  {user.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.lastLogin}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button className="text-purple-600 hover:text-purple-900 mr-3">Edit</button>
                <button className="text-red-600 hover:text-red-900">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const DCAsView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">DCA Management</h2>
        <p className="text-gray-600">Onboard and manage debt collection agencies</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        <Building2 className="h-4 w-4" />
        Onboard New DCA
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {dcaAgencies.map(dca => (
        <div key={dca.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg text-gray-900">{dca.name}</h3>
              <p className="text-sm text-gray-500 mt-1">ID: DCA-{dca.id.toString().padStart(3, '0')}</p>
            </div>
            <span className={`px-2 py-1 text-xs rounded-full ${dca.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
              {dca.status}
            </span>
          </div>

          {dca.status === 'active' ? (
            <>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Performance Score</span>
                  <span className="text-gray-900">{dca.performance}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${dca.performance}%` }}></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-600">Case Load</p>
                  <p className="text-gray-900">{dca.caseLoad}</p>
                </div>
                <div>
                  <p className="text-gray-600">Recovery Rate</p>
                  <p className="text-gray-900">{dca.recoveryRate}</p>
                </div>
                <div>
                  <p className="text-gray-600">Avg Response</p>
                  <p className="text-gray-900">{dca.avgResponseTime}</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
                <button className="flex-1 px-3 py-2 text-sm text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition">
                  View Details
                </button>
                <button className="flex-1 px-3 py-2 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
                  Assign Cases
                </button>
              </div>
            </>
          ) : (
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-4">Pending approval and onboarding</p>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                  Approve
                </button>
                <button className="flex-1 px-3 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition">
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

const SLAView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">SLA Configuration</h2>
        <p className="text-gray-600">Define and manage service level agreements</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        <Clock className="h-4 w-4" />
        Create SLA Rule
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {slaRules.map(rule => (
        <div key={rule.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg text-gray-900 mb-1">{rule.name}</h3>
              <p className="text-sm text-gray-600">{rule.description}</p>
            </div>
            <span className={`px-2 py-1 text-xs rounded-full ml-2 ${rule.priority === 'critical' ? 'bg-red-100 text-red-700' : rule.priority === 'high' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
              {rule.priority}
            </span>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-4 w-4 text-gray-400" />
            <span className="text-sm text-gray-700">Threshold: <strong>{rule.threshold}</strong></span>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 px-3 py-2 text-sm text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 transition">
              Edit Rule
            </button>
            <button className="px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const SOPView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">Standard Operating Procedures</h2>
        <p className="text-gray-600">Configure workflow procedures and guidelines</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        <FileText className="h-4 w-4" />
        Create SOP
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
      <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
      <h3 className="text-xl text-gray-900 mb-2">SOP Management</h3>
      <p className="text-gray-600 mb-6">Define standard operating procedures for collection workflows</p>
      <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        Get Started
      </button>
    </div>
  </div>
);

const AnalyticsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">System Analytics</h2>
      <p className="text-gray-600">Enterprise-wide performance insights</p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">Monthly Recovery Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="recovered" fill="#7c3aed" name="Recovered Amount" />
            <Bar dataKey="target" fill="#f97316" name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">Case Volume Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="cases" stroke="#7c3aed" strokeWidth={2} name="Total Cases" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const SettingsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">System Settings</h2>
      <p className="text-gray-600">Configure global system parameters</p>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
      <Settings className="h-16 w-16 text-gray-300 mx-auto mb-4" />
      <h3 className="text-xl text-gray-900 mb-2">System Configuration</h3>
      <p className="text-gray-600 mb-6">Manage global settings, integrations, and system preferences</p>
      <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition">
        Configure System
      </button>
    </div>
  </div>
);

export default AdminDashboard;
