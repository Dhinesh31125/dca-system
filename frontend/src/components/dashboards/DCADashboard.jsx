import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import DashboardLayout from '../shared/DashboardLayout';
import { 
  Home, FileText, PhoneCall, Mail, MapPin, 
  DollarSign, Clock, CheckCircle, AlertCircle, Plus
} from 'lucide-react';
import StatCard from '../shared/StatCard';
import { cases } from '../data/mockData';

const DCADashboard = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState('cases');

  // Filter cases for DCA user - only show cases assigned to their agency
  const assignedCases = cases.filter(c => c.assignedDca !== null);

  const menuItems = [
    { id: 'cases', icon: Home, label: 'My Cases', path: '/dca' },
    { id: 'high-priority', icon: AlertCircle, label: 'High Priority', path: '/dca/high-priority' },
    { id: 'sla-deadlines', icon: Clock, label: 'SLA Deadlines', path: '/dca/sla-deadlines' },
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
                ? 'bg-green-50 text-green-700 border-l-4 border-green-700'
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
      title="Case Management"
    >
      <Routes>
        <Route path="/" element={<CasesView cases={assignedCases} />} />
        <Route path="/high-priority" element={<HighPriorityView cases={assignedCases} />} />
        <Route path="/sla-deadlines" element={<SLADeadlinesView cases={assignedCases} />} />
        <Route path="/case/:id" element={<CaseDetailView cases={assignedCases} />} />
      </Routes>
    </DashboardLayout>
  );
};

const CasesView = ({ cases }) => {
  const totalAmount = cases.reduce((sum, c) => sum + c.amount, 0);
  const highPriority = cases.filter(c => c.priority === 'high' || c.priority === 'critical').length;
  const avgAgeing = Math.round(cases.reduce((sum, c) => sum + c.ageing, 0) / cases.length);
  const inProgress = cases.filter(c => c.status === 'in-progress').length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">My Assigned Cases</h2>
        <p className="text-gray-600">Manage and update your collection cases</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Assigned Value"
          value={`$${(totalAmount / 1000).toFixed(0)}K`}
          change={`${cases.length} cases`}
          icon={DollarSign}
          color="green"
        />
        <StatCard
          title="Active Cases"
          value={inProgress}
          change="Requires follow-up"
          icon={FileText}
          color="blue"
        />
        <StatCard
          title="High Priority"
          value={highPriority}
          change="Urgent attention needed"
          icon={AlertCircle}
          color="orange"
        />
        <StatCard
          title="Avg Ageing"
          value={`${avgAgeing} days`}
          change="Across all cases"
          icon={Clock}
          color="purple"
        />
      </div>

      {/* Case List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg text-gray-900">Active Cases</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {cases.map(caseItem => (
            <CaseCard key={caseItem.id} caseItem={caseItem} />
          ))}
        </div>
      </div>
    </div>
  );
};

const CaseCard = ({ caseItem }) => {
  const [showActions, setShowActions] = useState(false);
  const navigate = useNavigate();

  const getSLAStatus = () => {
    const deadline = new Date(caseItem.slaDeadline);
    const today = new Date();
    const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
    
    if (daysLeft < 0) return { text: 'Overdue', color: 'red' };
    if (daysLeft <= 2) return { text: `${daysLeft}d left`, color: 'orange' };
    return { text: `${daysLeft}d left`, color: 'green' };
  };

  const slaStatus = getSLAStatus();

  return (
    <div className="p-6 hover:bg-gray-50 transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h4 className="text-lg text-gray-900">{caseItem.id}</h4>
            <span className={`px-2 py-1 text-xs rounded-full ${
              caseItem.priority === 'critical' ? 'bg-red-100 text-red-700' :
              caseItem.priority === 'high' ? 'bg-orange-100 text-orange-700' :
              caseItem.priority === 'medium' ? 'bg-blue-100 text-blue-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {caseItem.priority}
            </span>
            <span className={`px-2 py-1 text-xs rounded-full bg-${slaStatus.color}-100 text-${slaStatus.color}-700`}>
              SLA: {slaStatus.text}
            </span>
          </div>
          <p className="text-gray-900 mb-1">{caseItem.customerName}</p>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span>${caseItem.amount.toLocaleString()}</span>
            <span>•</span>
            <span>{caseItem.ageing} days overdue</span>
            <span>•</span>
            <span>{caseItem.contactAttempts} contact attempts</span>
          </div>
        </div>
        <button
          onClick={() => navigate(`/dca/case/${caseItem.id}`)}
          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition"
        >
          View Details
        </button>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => setShowActions(!showActions)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition"
        >
          <Plus className="h-4 w-4" />
          Log Action
        </button>
      </div>

      {showActions && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600 mb-3">Quick Actions</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition text-sm">
              <PhoneCall className="h-4 w-4" />
              Call
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition text-sm">
              <Mail className="h-4 w-4" />
              Email
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition text-sm">
              <MapPin className="h-4 w-4" />
              Visit
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition text-sm">
              <CheckCircle className="h-4 w-4" />
              Payment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const HighPriorityView = ({ cases }) => {
  const highPriorityCases = cases.filter(c => c.priority === 'high' || c.priority === 'critical');

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">High Priority Cases</h2>
        <p className="text-gray-600">Cases requiring immediate attention</p>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-orange-600 mt-0.5" />
          <div>
            <p className="text-sm text-orange-900 mb-1">
              You have {highPriorityCases.length} high priority cases that require immediate action.
            </p>
            <p className="text-xs text-orange-700">
              Focus on cases marked as critical to meet SLA deadlines.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden divide-y divide-gray-200">
        {highPriorityCases.map(caseItem => (
          <CaseCard key={caseItem.id} caseItem={caseItem} />
        ))}
      </div>
    </div>
  );
};

const SLADeadlinesView = ({ cases }) => {
  const sortedBySLA = [...cases].sort((a, b) => new Date(a.slaDeadline) - new Date(b.slaDeadline));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl text-gray-900 mb-1">SLA Deadlines</h2>
        <p className="text-gray-600">Monitor upcoming service level agreement deadlines</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Case ID</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">SLA Deadline</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Time Left</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedBySLA.map(caseItem => {
              const deadline = new Date(caseItem.slaDeadline);
              const today = new Date();
              const daysLeft = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
              
              return (
                <tr key={caseItem.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{caseItem.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{caseItem.customerName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${caseItem.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{caseItem.slaDeadline}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      daysLeft < 0 ? 'bg-red-100 text-red-700' :
                      daysLeft <= 2 ? 'bg-orange-100 text-orange-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {daysLeft < 0 ? 'Overdue' : `${daysLeft} days`}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-green-600 hover:text-green-900">Update</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const CaseDetailView = ({ cases }) => {
  const caseId = window.location.pathname.split('/').pop();
  const caseItem = cases.find(c => c.id === caseId);

  if (!caseItem) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Case not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-gray-900 mb-1">Case Details: {caseItem.id}</h2>
          <p className="text-gray-600">{caseItem.customerName}</p>
        </div>
        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
          Update Case
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg text-gray-900 mb-4">Case Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Outstanding Amount</p>
                <p className="text-xl text-gray-900">${caseItem.amount.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Days Overdue</p>
                <p className="text-xl text-gray-900">{caseItem.ageing} days</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Priority Level</p>
                <p className="text-xl text-gray-900 capitalize">{caseItem.priority}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="text-xl text-gray-900 capitalize">{caseItem.status}</p>
              </div>
            </div>
          </div>

          {/* Action Log */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg text-gray-900">Action Log</h3>
              <button className="flex items-center gap-2 px-3 py-1.5 text-sm text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition">
                <Plus className="h-4 w-4" />
                Add Action
              </button>
            </div>
            <div className="space-y-3">
              <p className="text-sm text-gray-500">No actions logged yet. Start by adding your first contact attempt.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <PhoneCall className="h-5 w-5 text-gray-600" />
                <span>Log Phone Call</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <Mail className="h-5 w-5 text-gray-600" />
                <span>Send Email</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                <MapPin className="h-5 w-5 text-gray-600" />
                <span>Schedule Visit</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 text-sm bg-green-50 rounded-lg hover:bg-green-100 transition text-green-700">
                <DollarSign className="h-5 w-5" />
                <span>Record Payment</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg text-gray-900 mb-4">SLA Tracker</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">SLA Deadline</span>
                  <span className="text-gray-900">{caseItem.slaDeadline}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Contact Attempts</span>
                  <span className="text-gray-900">{caseItem.contactAttempts}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Last Action</span>
                  <span className="text-gray-900">{caseItem.lastAction || 'None'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DCADashboard;
