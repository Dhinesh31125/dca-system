import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardLayout from '../shared/DashboardLayout';
import { 
  Home, TrendingUp, AlertCircle, FileText, BarChart3,
  DollarSign, Calendar, Filter, ArrowRight, Clock
} from 'lucide-react';
import StatCard from '../shared/StatCard';
import { cases, ageingBuckets, performanceData, dcaPerformanceComparison, escalations, recentActivities } from '../data/mockData';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const FinanceDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Dashboard', path: '/finance' },
    { id: 'invoices', icon: FileText, label: 'Overdue Invoices', path: '/finance/invoices' },
    { id: 'ageing', icon: Calendar, label: 'Ageing Analysis', path: '/finance/ageing' },
    { id: 'performance', icon: TrendingUp, label: 'DCA Performance', path: '/finance/performance' },
    { id: 'escalations', icon: AlertCircle, label: 'Escalations', path: '/finance/escalations' },
    { id: 'reports', icon: BarChart3, label: 'Reports & Analytics', path: '/finance/reports' },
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
                ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700'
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
      title="Finance & Operations"
    >
      <Routes>
        <Route path="/" element={<OverviewView />} />
        <Route path="/invoices" element={<InvoicesView />} />
        <Route path="/ageing" element={<AgeingView />} />
        <Route path="/performance" element={<PerformanceView />} />
        <Route path="/escalations" element={<EscalationsView />} />
        <Route path="/reports" element={<ReportsView />} />
      </Routes>
    </DashboardLayout>
  );
};

const OverviewView = () => {
  const totalOutstanding = cases.reduce((sum, c) => sum + c.amount, 0);
  const criticalCases = cases.filter(c => c.priority === 'critical').length;
  const inProgress = cases.filter(c => c.status === 'in-progress').length;
  const avgRecoveryTime = 45;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">Recovery Dashboard</h2>
        <p className="text-gray-600">Real-time recovery insights and decision-making</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Outstanding"
          value={`$${(totalOutstanding / 1000000).toFixed(1)}M`}
          change="+8.2% vs last month"
          trend="up"
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="Active Cases"
          value={cases.length}
          change={`${inProgress} in progress`}
          icon={FileText}
          color="purple"
        />
        <StatCard
          title="Critical Alerts"
          value={criticalCases}
          change="Requires immediate attention"
          icon={AlertCircle}
          color="red"
        />
        <StatCard
          title="Avg Recovery Time"
          value={`${avgRecoveryTime} days`}
          change="-5 days vs last month"
          trend="down"
          icon={Clock}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">Ageing Bucket Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ageingBuckets}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {ageingBuckets.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">Recovery Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="recovered" stroke="#3b82f6" strokeWidth={2} name="Recovered" />
              <Line type="monotone" dataKey="target" stroke="#f97316" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivities.map((activity, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition">
              <div className={`h-2 w-2 rounded-full ${
                activity.type === 'success' ? 'bg-green-500' : 
                activity.type === 'warning' ? 'bg-orange-500' : 
                activity.type === 'critical' ? 'bg-red-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.activity}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span>{activity.user}</span>
                  <span>•</span>
                  <span>{activity.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const InvoicesView = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">Overdue Invoices</h2>
        <p className="text-gray-600">Manage and track all overdue accounts</p>
      </div>
      <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
        <Filter className="h-4 w-4" />
        Filter
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Invoice ID</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Customer</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Amount</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Ageing</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Priority</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {cases.map(invoice => (
            <tr key={invoice.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoice.id}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{invoice.customerName}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${invoice.amount.toLocaleString()}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  invoice.bucket === '90+' ? 'bg-red-100 text-red-700' :
                  invoice.bucket === '60+' ? 'bg-orange-100 text-orange-700' :
                  invoice.bucket === '30-60' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {invoice.ageing} days
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  invoice.priority === 'critical' ? 'bg-red-100 text-red-700' :
                  invoice.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                  invoice.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {invoice.priority}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  invoice.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                  invoice.status === 'escalated' ? 'bg-orange-100 text-orange-700' :
                  invoice.status === 'legal' ? 'bg-red-100 text-red-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {invoice.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <button className="text-blue-600 hover:text-blue-900 flex items-center gap-1">
                  View Details <ArrowRight className="h-3 w-3" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const AgeingView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">Ageing Analysis</h2>
      <p className="text-gray-600">Track receivables by ageing buckets</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {ageingBuckets.map((bucket, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm text-gray-600">{bucket.name}</h3>
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: bucket.color }}></div>
          </div>
          <p className="text-2xl text-gray-900 mb-1">${(bucket.value / 1000).toFixed(0)}K</p>
          <p className="text-sm text-gray-500">{bucket.count} invoices</p>
        </div>
      ))}
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg mb-4 text-gray-900">Ageing Trend Analysis</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={ageingBuckets}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#3b82f6" name="Outstanding Amount" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const PerformanceView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">DCA Performance Comparison</h2>
      <p className="text-gray-600">Analyze and compare agency performance</p>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg mb-4 text-gray-900">Success Rate Comparison</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={dcaPerformanceComparison}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="successRate" fill="#3b82f6" name="Success Rate %" />
          <Bar dataKey="avgDays" fill="#f97316" name="Avg Days to Recover" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {dcaPerformanceComparison.map((dca, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">{dca.name}</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Success Rate</span>
              <span className="text-lg text-gray-900">{dca.successRate}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${dca.successRate}%` }}></div>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Avg Days to Recovery</span>
              <span className="text-gray-900">{dca.avgDays} days</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Recovered</span>
              <span className="text-gray-900">${(dca.totalRecovered / 1000).toFixed(0)}K</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const EscalationsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">Escalations & Alerts</h2>
      <p className="text-gray-600">Monitor critical escalations and SLA breaches</p>
    </div>

    <div className="grid grid-cols-1 gap-4">
      {escalations.map(escalation => (
        <div key={escalation.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className={`h-5 w-5 ${escalation.severity === 'critical' ? 'text-red-500' : escalation.severity === 'high' ? 'text-orange-500' : 'text-yellow-500'}`} />
                <h3 className="text-lg text-gray-900">Case {escalation.caseId}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  escalation.severity === 'critical' ? 'bg-red-100 text-red-700' :
                  escalation.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                  'bg-yellow-100 text-yellow-700'
                }`}>
                  {escalation.severity}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{escalation.reason}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>Escalated: {escalation.date}</span>
                <span>•</span>
                <span>Assigned to: {escalation.assignedTo}</span>
              </div>
            </div>
            <button className="ml-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition">
              Review
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ReportsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">Reports & Analytics</h2>
      <p className="text-gray-600">Generate comprehensive recovery reports</p>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg mb-4 text-gray-900">Recovery Performance Over Time</h3>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={performanceData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="recovered" stroke="#3b82f6" strokeWidth={3} name="Amount Recovered" />
          <Line type="monotone" dataKey="target" stroke="#f97316" strokeWidth={2} strokeDasharray="5 5" name="Target" />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <FileText className="h-8 w-8 text-blue-600 mb-3" />
        <h3 className="text-lg text-gray-900 mb-1">Monthly Report</h3>
        <p className="text-sm text-gray-600">Download monthly recovery summary</p>
      </button>
      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <BarChart3 className="h-8 w-8 text-purple-600 mb-3" />
        <h3 className="text-lg text-gray-900 mb-1">DCA Comparison</h3>
        <p className="text-sm text-gray-600">Compare agency performance</p>
      </button>
      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <TrendingUp className="h-8 w-8 text-green-600 mb-3" />
        <h3 className="text-lg text-gray-900 mb-1">Trend Analysis</h3>
        <p className="text-sm text-gray-600">Analyze recovery trends</p>
      </button>
    </div>
  </div>
);

export default FinanceDashboard;
