// Mock Data for FedEx DCA Management System

export const dcaAgencies = [
  { id: 1, name: 'Premier Recovery Solutions', status: 'active', performance: 92, caseLoad: 145, recoveryRate: '89%', avgResponseTime: '2.3h' },
  { id: 2, name: 'Global Debt Services', status: 'active', performance: 88, caseLoad: 203, recoveryRate: '85%', avgResponseTime: '3.1h' },
  { id: 3, name: 'Elite Collections Inc', status: 'active', performance: 95, caseLoad: 98, recoveryRate: '93%', avgResponseTime: '1.8h' },
  { id: 4, name: 'Nationwide Recovery Group', status: 'pending', performance: 0, caseLoad: 0, recoveryRate: 'N/A', avgResponseTime: 'N/A' },
  { id: 5, name: 'Metro Collections LLC', status: 'active', performance: 78, caseLoad: 167, recoveryRate: '76%', avgResponseTime: '4.2h' },
];

export const cases = [
  {
    id: 'INV-2025-001',
    customerName: 'Acme Corporation',
    amount: 45000,
    ageing: 67,
    bucket: '60+',
    priority: 'high',
    status: 'in-progress',
    assignedDca: 'Premier Recovery Solutions',
    slaDeadline: '2026-01-15',
    lastAction: '2026-01-05',
    contactAttempts: 5,
    paymentPlan: false,
  },
  {
    id: 'INV-2025-002',
    customerName: 'Tech Innovations Ltd',
    amount: 12500,
    ageing: 45,
    bucket: '30-60',
    priority: 'medium',
    status: 'in-progress',
    assignedDca: 'Global Debt Services',
    slaDeadline: '2026-01-20',
    lastAction: '2026-01-06',
    contactAttempts: 3,
    paymentPlan: true,
  },
  {
    id: 'INV-2025-003',
    customerName: 'Manufacturing Co',
    amount: 89000,
    ageing: 92,
    bucket: '90+',
    priority: 'critical',
    status: 'escalated',
    assignedDca: 'Elite Collections Inc',
    slaDeadline: '2026-01-10',
    lastAction: '2026-01-07',
    contactAttempts: 12,
    paymentPlan: false,
  },
  {
    id: 'INV-2025-004',
    customerName: 'Retail Enterprises',
    amount: 23400,
    ageing: 28,
    bucket: '0-30',
    priority: 'low',
    status: 'new',
    assignedDca: null,
    slaDeadline: '2026-01-25',
    lastAction: null,
    contactAttempts: 0,
    paymentPlan: false,
  },
  {
    id: 'INV-2025-005',
    customerName: 'Global Trading Inc',
    amount: 156000,
    ageing: 105,
    bucket: '90+',
    priority: 'critical',
    status: 'legal',
    assignedDca: 'Elite Collections Inc',
    slaDeadline: '2026-01-08',
    lastAction: '2026-01-07',
    contactAttempts: 18,
    paymentPlan: false,
  },
];

export const users = [
  { id: 1, name: 'John Admin', email: 'john.admin@fedex.com', role: 'admin', status: 'active', lastLogin: '2026-01-07 09:15' },
  { id: 2, name: 'Sarah Finance', email: 'sarah.finance@fedex.com', role: 'finance', status: 'active', lastLogin: '2026-01-07 08:42' },
  { id: 3, name: 'Mike Auditor', email: 'mike.auditor@fedex.com', role: 'auditor', status: 'active', lastLogin: '2026-01-06 16:30' },
  { id: 4, name: 'Lisa DCA', email: 'lisa@premierrecovery.com', role: 'dca', status: 'active', lastLogin: '2026-01-07 10:05', agency: 'Premier Recovery Solutions' },
  { id: 5, name: 'Tom DCA', email: 'tom@globaldebt.com', role: 'dca', status: 'active', lastLogin: '2026-01-07 09:50', agency: 'Global Debt Services' },
];

export const slaRules = [
  { id: 1, name: 'Initial Contact', description: 'First contact attempt within 24 hours', threshold: '24 hours', priority: 'critical' },
  { id: 2, name: 'Weekly Updates', description: 'Status update every 7 days', threshold: '7 days', priority: 'high' },
  { id: 3, name: 'Escalation Timeline', description: 'Escalate after 3 failed contacts', threshold: '3 attempts', priority: 'high' },
  { id: 4, name: 'Payment Plan Setup', description: 'Establish plan within 10 days', threshold: '10 days', priority: 'medium' },
];

export const auditLogs = [
  { id: 1, timestamp: '2026-01-07 10:15:32', user: 'lisa@premierrecovery.com', action: 'Case Update', details: 'Updated INV-2025-001 - Contact attempt logged', level: 'info' },
  { id: 2, timestamp: '2026-01-07 09:42:18', user: 'john.admin@fedex.com', action: 'DCA Assignment', details: 'Assigned INV-2025-004 to Premier Recovery Solutions', level: 'info' },
  { id: 3, timestamp: '2026-01-07 09:12:05', user: 'sarah.finance@fedex.com', action: 'Report Generated', details: 'Recovery Performance Report Q1 2026', level: 'info' },
  { id: 4, timestamp: '2026-01-06 16:45:22', user: 'system', action: 'SLA Breach', details: 'Case INV-2025-003 exceeded contact SLA', level: 'warning' },
  { id: 5, timestamp: '2026-01-06 15:30:11', user: 'mike.auditor@fedex.com', action: 'Audit Review', details: 'Compliance review completed for Elite Collections Inc', level: 'info' },
  { id: 6, timestamp: '2026-01-06 14:22:33', user: 'tom@globaldebt.com', action: 'Payment Plan', details: 'Payment plan established for INV-2025-002', level: 'success' },
];

export const performanceData = [
  { month: 'Jul', recovered: 420000, target: 450000, cases: 45 },
  { month: 'Aug', recovered: 485000, target: 450000, cases: 52 },
  { month: 'Sep', recovered: 510000, target: 500000, cases: 58 },
  { month: 'Oct', recovered: 545000, target: 550000, cases: 61 },
  { month: 'Nov', recovered: 592000, target: 550000, cases: 65 },
  { month: 'Dec', recovered: 628000, target: 600000, cases: 71 },
  { month: 'Jan', recovered: 345000, target: 600000, cases: 38 },
];

export const ageingBuckets = [
  { name: '0-30 Days', value: 234000, count: 23, color: '#10b981' },
  { name: '31-60 Days', value: 456000, count: 34, color: '#f59e0b' },
  { name: '61-90 Days', value: 678000, count: 45, color: '#ef4444' },
  { name: '90+ Days', value: 892000, count: 56, color: '#7c3aed' },
];

export const dcaPerformanceComparison = [
  { name: 'Premier Recovery', successRate: 89, avgDays: 42, totalRecovered: 1250000 },
  { name: 'Global Debt', successRate: 85, avgDays: 48, totalRecovered: 980000 },
  { name: 'Elite Collections', successRate: 93, avgDays: 38, totalRecovered: 1450000 },
  { name: 'Metro Collections', successRate: 76, avgDays: 55, totalRecovered: 750000 },
];

export const escalations = [
  { id: 1, caseId: 'INV-2025-003', reason: 'Multiple failed contacts', date: '2026-01-06', severity: 'high', assignedTo: 'Legal Team' },
  { id: 2, caseId: 'INV-2025-005', reason: 'Exceeded 90 days', date: '2026-01-05', severity: 'critical', assignedTo: 'Legal Team' },
  { id: 3, caseId: 'INV-2024-998', reason: 'Customer dispute', date: '2026-01-04', severity: 'medium', assignedTo: 'Dispute Resolution' },
];

export const recentActivities = [
  { time: '10 min ago', activity: 'Payment received for INV-2025-002', type: 'success', user: 'Global Debt Services' },
  { time: '25 min ago', activity: 'Contact attempt logged for INV-2025-001', type: 'info', user: 'Premier Recovery' },
  { time: '1 hour ago', activity: 'New case assigned: INV-2025-006', type: 'info', user: 'System' },
  { time: '2 hours ago', activity: 'SLA warning for INV-2025-007', type: 'warning', user: 'System' },
  { time: '3 hours ago', activity: 'Case escalated to legal', type: 'critical', user: 'Elite Collections' },
];
