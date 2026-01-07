import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardLayout from '../shared/DashboardLayout';
import { 
  Home, FileText, Clock, Activity, Shield, 
  AlertTriangle, CheckCircle, Search, Filter
} from 'lucide-react';
import StatCard from '../shared/StatCard';
import { auditLogs, cases, dcaAgencies, slaRules } from '../data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AuditorDashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Audit Overview', path: '/auditor' },
    { id: 'audit-trail', icon: FileText, label: 'Audit Trail', path: '/auditor/audit-trail' },
    { id: 'sla-compliance', icon: Clock, label: 'SLA Compliance', path: '/auditor/sla-compliance' },
    { id: 'activity-logs', icon: Activity, label: 'Activity Logs', path: '/auditor/activity-logs' },
    { id: 'compliance', icon: Shield, label: 'Compliance Reports', path: '/auditor/compliance' },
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
                ? 'bg-orange-50 text-orange-700 border-l-4 border-orange-700'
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
      title="Compliance & Audit"
    >
      <Routes>
        <Route path="/" element={<OverviewView />} />
        <Route path="/audit-trail" element={<AuditTrailView />} />
        <Route path="/sla-compliance" element={<SLAComplianceView />} />
        <Route path="/activity-logs" element={<ActivityLogsView />} />
        <Route path="/compliance" element={<ComplianceView />} />
      </Routes>
    </DashboardLayout>
  );
};

const OverviewView = () => {
  const totalAudits = auditLogs.length;
  const criticalEvents = auditLogs.filter(log => log.level === 'warning' || log.level === 'error').length;
  const complianceRate = 94;
  const slaBreaches = auditLogs.filter(log => log.action.includes('SLA')).length;

  const activityTrend = [
    { date: 'Jan 1', audits: 45, breaches: 2 },
    { date: 'Jan 2', audits: 52, breaches: 1 },
    { date: 'Jan 3', audits: 48, breaches: 3 },
    { date: 'Jan 4', audits: 61, breaches: 1 },
    { date: 'Jan 5', audits: 55, breaches: 0 },
    { date: 'Jan 6', audits: 67, breaches: 2 },
    { date: 'Jan 7', audits: 72, breaches: 1 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">Audit & Compliance Overview</h2>
        <p className="text-gray-600">Transparency, traceability, and compliance monitoring</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Events"
          value={totalAudits}
          change="Last 7 days"
          icon={Activity}
          color="orange"
        />
        <StatCard
          title="Critical Events"
          value={criticalEvents}
          change="Requires review"
          icon={AlertTriangle}
          color="red"
        />
        <StatCard
          title="Compliance Rate"
          value={`${complianceRate}%`}
          change="+2% vs last month"
          trend="up"
          icon={Shield}
          color="green"
        />
        <StatCard
          title="SLA Breaches"
          value={slaBreaches}
          change="This month"
          icon={Clock}
          color="purple"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">Activity Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="audits" stroke="#f97316" strokeWidth={2} name="Total Events" />
              <Line type="monotone" dataKey="breaches" stroke="#ef4444" strokeWidth={2} name="SLA Breaches" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg mb-4 text-gray-900">DCA Compliance Status</h3>
          <div className="space-y-4">
            {dcaAgencies.filter(d => d.status === 'active').map(dca => (
              <div key={dca.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm text-gray-900 mb-1">{dca.name}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${dca.performance >= 90 ? 'bg-green-500' : dca.performance >= 80 ? 'bg-blue-500' : 'bg-orange-500'}`}
                        style={{ width: `${dca.performance}%` }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-600">{dca.performance}%</span>
                  </div>
                </div>
                <CheckCircle className={`h-5 w-5 ml-3 ${dca.performance >= 90 ? 'text-green-500' : 'text-gray-300'}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Critical Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">Recent Critical Events</h3>
        <div className="space-y-3">
          {auditLogs.filter(log => log.level === 'warning').slice(0, 5).map(log => (
            <div key={log.id} className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-orange-600 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-gray-900">{log.details}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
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

const AuditTrailView = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterLevel === 'all' || log.level === filterLevel;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl text-gray-900 mb-1">Audit Trail</h2>
          <p className="text-gray-600">Complete system activity history</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search audit logs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none bg-white"
          >
            <option value="all">All Levels</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="success">Success</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Timestamp</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">User</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Action</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Details</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Level</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredLogs.map(log => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{log.timestamp}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.user}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{log.action}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{log.details}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    log.level === 'success' ? 'bg-green-100 text-green-700' :
                    log.level === 'warning' ? 'bg-orange-100 text-orange-700' :
                    log.level === 'error' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {log.level}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SLAComplianceView = () => {
  const slaCompliance = [
    { rule: 'Initial Contact', compliance: 95, breaches: 3, total: 60 },
    { rule: 'Weekly Updates', compliance: 92, breaches: 5, total: 62 },
    { rule: 'Escalation Timeline', compliance: 88, breaches: 7, total: 58 },
    { rule: 'Payment Plan Setup', compliance: 96, breaches: 2, total: 50 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">SLA Compliance Monitoring</h2>
        <p className="text-gray-600">Track adherence to service level agreements</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg mb-4 text-gray-900">SLA Compliance Rates</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={slaCompliance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="rule" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="compliance" fill="#10b981" name="Compliance %" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {slaCompliance.map((item, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg text-gray-900 mb-1">{item.rule}</h3>
                <p className="text-sm text-gray-600">{item.total} total cases evaluated</p>
              </div>
              <span className={`px-3 py-1 text-sm rounded-full ${
                item.compliance >= 95 ? 'bg-green-100 text-green-700' :
                item.compliance >= 90 ? 'bg-blue-100 text-blue-700' :
                'bg-orange-100 text-orange-700'
              }`}>
                {item.compliance}%
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Compliance</span>
                  <span className="text-gray-900">{item.total - item.breaches} cases</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${item.compliance}%` }}></div>
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">SLA Breaches</span>
                <span className="text-red-600">{item.breaches} cases</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ActivityLogsView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">System Activity Logs</h2>
      <p className="text-gray-600">Detailed system event tracking</p>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="space-y-4">
        {auditLogs.map(log => (
          <div key={log.id} className="flex items-start gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
              log.level === 'success' ? 'bg-green-100' :
              log.level === 'warning' ? 'bg-orange-100' :
              'bg-blue-100'
            }`}>
              <Activity className={`h-5 w-5 ${
                log.level === 'success' ? 'text-green-600' :
                log.level === 'warning' ? 'text-orange-600' :
                'text-blue-600'
              }`} />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-900 mb-1">{log.action}</p>
                  <p className="text-sm text-gray-600">{log.details}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span>User: {log.user}</span>
                    <span>•</span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  log.level === 'success' ? 'bg-green-100 text-green-700' :
                  log.level === 'warning' ? 'bg-orange-100 text-orange-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {log.level}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ComplianceView = () => (
  <div className="space-y-6">
    <div>
      <h2 className="text-2xl text-gray-900 mb-1">Compliance Reports</h2>
      <p className="text-gray-600">Generate and review compliance documentation</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <Shield className="h-10 w-10 text-orange-600 mb-4" />
        <h3 className="text-lg text-gray-900 mb-2">Monthly Compliance</h3>
        <p className="text-sm text-gray-600 mb-4">Comprehensive monthly compliance report</p>
        <span className="text-sm text-orange-600">Generate Report →</span>
      </button>

      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <FileText className="h-10 w-10 text-purple-600 mb-4" />
        <h3 className="text-lg text-gray-900 mb-2">Audit Summary</h3>
        <p className="text-sm text-gray-600 mb-4">Executive summary of audit findings</p>
        <span className="text-sm text-purple-600">Generate Report →</span>
      </button>

      <button className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-left hover:shadow-md transition">
        <Clock className="h-10 w-10 text-blue-600 mb-4" />
        <h3 className="text-lg text-gray-900 mb-2">SLA Analysis</h3>
        <p className="text-sm text-gray-600 mb-4">Detailed SLA performance analysis</p>
        <span className="text-sm text-blue-600">Generate Report →</span>
      </button>
    </div>

    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
      <Shield className="h-16 w-16 text-gray-300 mx-auto mb-4" />
      <h3 className="text-xl text-gray-900 mb-2">Compliance Dashboard</h3>
      <p className="text-gray-600 mb-6">Access detailed compliance metrics and historical reports</p>
      <button className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition">
        View Full Dashboard
      </button>
    </div>
  </div>
);

export default AuditorDashboard;
