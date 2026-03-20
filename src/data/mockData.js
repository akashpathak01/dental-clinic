// Shared mock data for the entire app
export const BRANCHES = ['Tubli Branch', 'Manama Branch'];

export const PROSTHESIS_TYPES = ['Crown', 'Bridge', 'Removable', 'Veneer', 'Night Guard', 'Inlay/Onlay'];

export const LABS = [
  { id: 1, name: 'Precision Dental Lab', phone: '+966-11-2345678', email: 'info@precisionlab.com' },
  { id: 2, name: 'SmileCraft Laboratory', phone: '+966-11-3456789', email: 'contact@smilecraft.com' },
  { id: 3, name: 'Al-Noor Dental Lab', phone: '+966-11-4567890', email: 'alnoor@lab.com' },
];

export const VENDORS = [
  { id: 1, name: 'MedSupply Co.', phone: '+966-11-1112233', email: 'orders@medsupply.com', category: 'Medical Supplies' },
  { id: 2, name: 'DentEquip Arabia', phone: '+966-11-2223344', email: 'sales@dentequip.com', category: 'Equipment' },
  { id: 3, name: 'CleanPro Services', phone: '+966-11-3334455', email: 'hello@cleanpro.com', category: 'Cleaning' },
  { id: 4, name: 'Gulf Medical', phone: '+966-11-4445566', email: 'supply@gulfmedical.com', category: 'Medical Supplies' },
];

export const EMPLOYEES = [
  { id: 1, name: 'Dr. Ahmed Al-Rashid', idNumber: 'SA-10012345', jobTitle: 'Chief Dentist', licenseExpiry: '2026-08-15', visaExpiry: 'N/A', startDate: '2020-01-05', role: 'admin' },
  { id: 2, name: 'Sarah Johnson', idNumber: 'SA-10023456', jobTitle: 'Clinic Manager', licenseExpiry: 'N/A', visaExpiry: '2025-12-01', startDate: '2021-03-10', role: 'manager' },
  { id: 3, name: 'Fatima Hassan', idNumber: 'SA-10034567', jobTitle: 'Secretary', licenseExpiry: 'N/A', visaExpiry: '2026-05-15', startDate: '2022-06-01', role: 'secretary' },
  { id: 4, name: 'Dr. Khalid Amir', idNumber: 'SA-10045678', jobTitle: 'Dentist', licenseExpiry: '2025-11-30', visaExpiry: '2026-01-20', startDate: '2021-09-15', role: 'dentist' },
  { id: 5, name: 'Nora Al-Sayed', idNumber: 'SA-10056789', jobTitle: 'Dental Assistant', licenseExpiry: '2026-03-22', visaExpiry: 'N/A', startDate: '2023-02-01', role: 'assistant' },
  { id: 6, name: 'Omar Khalil', idNumber: 'SA-10067890', jobTitle: 'Accountant', licenseExpiry: 'N/A', visaExpiry: '2025-09-10', startDate: '2022-11-01', role: 'accountant' },
  { id: 7, name: 'Dr. Talal Al-Alawi', idNumber: 'SA-10078901', jobTitle: 'Dentist', licenseExpiry: '2026-12-15', visaExpiry: 'N/A', startDate: '2020-05-10', role: 'dentist' },
  { id: 8, name: 'Ma Cristina Azada', idNumber: 'SA-10089012', jobTitle: 'Dental Assistant', licenseExpiry: '2025-06-20', visaExpiry: '2025-10-15', startDate: '2021-02-01', role: 'assistant' },
];

export const LEAVE_BALANCES = [
  {
    employeeId: 7,
    employeeName: 'Dr. Talal Al-Alawi',
    annual: { total: 30, used: 0, remaining: 30 },
    sick: { total: 0, used: 0, remaining: 0 },
    relativesDeath: { total: 0, used: 0, remaining: 0 },
    hajj: { total: 0, used: 0, remaining: 0 },
    marriage: { total: 0, used: 0, remaining: 0 },
    others: { total: 0, used: 0, remaining: 0 },
  },
  {
    employeeId: 8,
    employeeName: 'Ma Cristina Azada',
    annual: { total: 30, used: 0, remaining: 30 },
    sick: { total: 15, used: 0, remaining: 15 },
    relativesDeath: { total: 0, used: 0, remaining: 0 },
    hajj: { total: 0, used: 0, remaining: 0 },
    marriage: { total: 0, used: 0, remaining: 0 },
    others: { total: 0, used: 0, remaining: 0 },
  },
  {
    employeeId: 1,
    employeeName: 'Dr. Ahmed Al-Rashid',
    annual: { total: 30, used: 5, remaining: 25 },
    sick: { total: 15, used: 2, remaining: 13 },
    relativesDeath: { total: 3, used: 0, remaining: 3 },
    hajj: { total: 30, used: 0, remaining: 30 },
    marriage: { total: 15, used: 0, remaining: 15 },
    others: { total: 5, used: 1, remaining: 4 },
  },
];

export const LAB_CASES = [
  { id: 1, patientNumber: 'PT-001', patientName: 'Mohammed Al-Zaidi', teethNumber: '21, 22', prosthesis: 'Crown', lab: 'Precision Dental Lab', status: 'In Lab', paymentStatus: 'Unpaid', branch: 'Tubli Branch', createdAt: '2026-03-01', pickupDate: '2026-03-03', deliveryDate: null, notes: 'Patient allergic to nickel. Use zirconia.', timeline: [{ status: 'Pending', date: '2026-03-01' }, { status: 'Picked Up', date: '2026-03-02' }, { status: 'In Lab', date: '2026-03-03' }] },
  { id: 2, patientNumber: 'PT-002', patientName: 'Lina Rahimi', teethNumber: '14', prosthesis: 'Bridge', lab: 'SmileCraft Laboratory', status: 'Picked Up', paymentStatus: 'Unpaid', branch: 'Tubli Branch', createdAt: '2026-03-02', pickupDate: '2026-03-04', deliveryDate: null, notes: '3-unit bridge.', timeline: [{ status: 'Pending', date: '2026-03-02' }, { status: 'Picked Up', date: '2026-03-04' }] },
  { id: 3, patientNumber: 'PT-003', patientName: 'Hassan Al-Faruq', teethNumber: '11, 12, 13', prosthesis: 'Veneer', lab: 'Al-Noor Dental Lab', status: 'Delivered', paymentStatus: 'Paid', branch: 'Manama Branch', createdAt: '2026-02-20', pickupDate: '2026-02-22', deliveryDate: '2026-03-01', notes: '', timeline: [{ status: 'Pending', date: '2026-02-20' }, { status: 'Picked Up', date: '2026-02-22' }, { status: 'In Lab', date: '2026-02-26' }, { status: 'Delivered', date: '2026-03-01' }] },
  { id: 4, patientNumber: 'PT-004', patientName: 'Sara Mansoor', teethNumber: '36', prosthesis: 'Inlay/Onlay', lab: 'Precision Dental Lab', status: 'Completed', paymentStatus: 'Paid', branch: 'Tubli Branch', createdAt: '2026-02-15', pickupDate: '2026-02-17', deliveryDate: '2026-02-25', notes: 'Inlay composite.', timeline: [{ status: 'Pending', date: '2026-02-15' }, { status: 'Picked Up', date: '2026-02-17' }, { status: 'In Lab', date: '2026-02-20' }, { status: 'Delivered', date: '2026-02-25' }, { status: 'Completed', date: '2026-02-28' }] },
  { id: 5, patientNumber: 'PT-005', patientName: 'Faisal Bin Sultan', teethNumber: 'Full upper', prosthesis: 'Removable', lab: 'SmileCraft Laboratory', status: 'Pending', paymentStatus: 'Unpaid', branch: 'Manama Branch', createdAt: '2026-03-05', pickupDate: null, deliveryDate: null, notes: 'Full denture upper arch.', timeline: [{ status: 'Pending', date: '2026-03-05' }] },
  { id: 6, patientNumber: 'PT-006', patientName: 'Noura Al-Tamimi', teethNumber: '46, 47', prosthesis: 'Crown', lab: 'Al-Noor Dental Lab', status: 'In Lab', paymentStatus: 'Unpaid', branch: 'Manama Branch', createdAt: '2026-03-07', pickupDate: '2026-03-09', deliveryDate: null, notes: '', timeline: [{ status: 'Pending', date: '2026-03-07' }, { status: 'Picked Up', date: '2026-03-09' }, { status: 'In Lab', date: '2026-03-11' }] },
  { id: 7, patientNumber: 'PT-007', patientName: 'Ali Kareem', teethNumber: '16', prosthesis: 'Night Guard', lab: 'Precision Dental Lab', status: 'Delivered', paymentStatus: 'Unpaid', branch: 'Tubli Branch', createdAt: '2026-03-08', pickupDate: '2026-03-10', deliveryDate: '2026-03-12', notes: 'Hard acrylic night guard.', timeline: [{ status: 'Pending', date: '2026-03-08' }, { status: 'Picked Up', date: '2026-03-10' }, { status: 'In Lab', date: '2026-03-11' }, { status: 'Delivered', date: '2026-03-12' }] },
];

export const EXPENSES = [
  { id: 1, date: '2026-03-01', vendorCategory: 'Medical Supplies', vendor: 'MedSupply Co.', invoiceNumber: 'INV-2026-001', amount: 4500, paymentStatus: 'Paid' },
  { id: 2, date: '2026-03-03', vendorCategory: 'Equipment', vendor: 'DentEquip Arabia', invoiceNumber: 'INV-2026-002', amount: 12000, paymentStatus: 'Unpaid' },
  { id: 3, date: '2026-03-05', vendorCategory: 'Cleaning', vendor: 'CleanPro Services', invoiceNumber: 'INV-2026-003', amount: 1800, paymentStatus: 'Paid' },
  { id: 4, date: '2026-03-08', vendorCategory: 'Medical Supplies', vendor: 'Gulf Medical', invoiceNumber: 'INV-2026-004', amount: 7200, paymentStatus: 'Unpaid' },
  { id: 5, date: '2026-03-10', vendorCategory: 'Equipment', vendor: 'DentEquip Arabia', invoiceNumber: 'INV-2026-005', amount: 3300, paymentStatus: 'Paid' },
];

export const LAB_PAYMENTS = [
  { id: 1, labId: 1, labName: 'Precision Dental Lab', invoiceNumber: 'INV-224', paymentDate: '2026-03-10', totalAmount: 1500, caseCount: 3, attachment: null, cases: [1, 4] },
  { id: 2, labId: 2, labName: 'SmileCraft Laboratory', invoiceNumber: 'INV-885', paymentDate: '2026-03-12', totalAmount: 2800, caseCount: 1, attachment: null, cases: [3] },
];

export const LEAVE_REQUESTS = [
  { id: 1, employeeId: 3, employeeName: 'Fatima Hassan', role: 'Secretary', type: 'Annual', from: '2026-03-20', to: '2026-03-25', days: 6, reason: 'Family vacation', status: 'Pending' },
  { id: 2, employeeId: 4, employeeName: 'Dr. Khalid Amir', role: 'Dentist', type: 'Sick', from: '2026-03-15', to: '2026-03-16', days: 2, reason: 'Medical appointment', status: 'Approved' },
  { id: 3, employeeId: 5, employeeName: 'Nora Al-Sayed', role: 'Dental Assistant', type: 'Emergency', from: '2026-03-12', to: '2026-03-12', days: 1, reason: 'Family emergency', status: 'Approved' },
  { id: 4, employeeId: 2, employeeName: 'Sarah Johnson', role: 'Manager', type: 'Annual', from: '2026-04-01', to: '2026-04-07', days: 7, reason: 'Annual leave', status: 'Pending' },
];

export const SCHEDULES = [
  { id: 1, employeeId: 4, employeeName: 'Dr. Khalid Amir', date: '2026-03-14', startTime: '08:00', endTime: '16:00' },
  { id: 2, employeeId: 5, employeeName: 'Nora Al-Sayed', date: '2026-03-14', startTime: '08:00', endTime: '16:00' },
  { id: 3, employeeId: 3, employeeName: 'Fatima Hassan', date: '2026-03-14', startTime: '09:00', endTime: '17:00' },
  { id: 4, employeeId: 4, employeeName: 'Dr. Khalid Amir', date: '2026-03-15', startTime: '08:00', endTime: '16:00' },
  { id: 5, employeeId: 5, employeeName: 'Nora Al-Sayed', date: '2026-03-15', startTime: '10:00', endTime: '18:00' },
];

export const REVENUE_DATA = [
  { month: 'Apr', revenue: 62000, expenses: 38000, salaries: 18000 },
  { month: 'May', revenue: 65000, expenses: 40000, salaries: 18000 },
  { month: 'Jun', revenue: 68000, expenses: 42000, salaries: 18000 },
  { month: 'Jul', revenue: 75000, expenses: 39000, salaries: 18000 },
  { month: 'Aug', revenue: 82000, expenses: 51000, salaries: 18000 },
  { month: 'Sep', revenue: 71000, expenses: 44000, salaries: 18500 },
  { month: 'Oct', revenue: 89000, expenses: 47000, salaries: 18500 },
  { month: 'Nov', revenue: 94000, expenses: 52000, salaries: 19000 },
  { month: 'Dec', revenue: 98000, expenses: 48000, salaries: 20000 },
  { month: 'Jan', revenue: 105000, expenses: 55000, salaries: 21000 },
  { month: 'Feb', revenue: 112000, expenses: 58000, salaries: 21000 },
  { month: 'Mar', revenue: 118000, expenses: 62000, salaries: 22000 },
];

export const PAYMENT_METHODS = [
  { name: 'Cash', value: 65, color: '#1E3A8A' },
  { name: 'Bank Transfer', value: 35, color: '#F97316' },
];

export const PAYMENT_STATUS_DIST = [
  { name: 'Paid', value: 95, color: '#10B981' },
];

export const EXPENSE_CATEGORIES = [
  { name: 'Medical Supplies', value: 45, color: '#2F5D90' },
  { name: 'Equipment', value: 25, color: '#F58220' },
  { name: 'Cleaning', value: 10, color: '#78A4CF' },
  { name: 'Utilities', value: 12, color: '#10B981' },
  { name: 'Others', value: 8, color: '#F59E0B' },
];

export const PROSTHESIS_STATS = [
  { name: 'Crown', value: 38, color: '#2F5D90' },
  { name: 'Bridge', value: 22, color: '#F58220' },
  { name: 'Removable', value: 15, color: '#A5C3DF' },
  { name: 'Veneer', value: 14, color: '#10B981' },
  { name: 'Night Guard', value: 7, color: '#F59E0B' },
  { name: 'Inlay/Onlay', value: 4, color: '#EF4444' },
];

export const VENDOR_STATS = [
  { name: 'Medical Supplies', value: 45, color: '#2F5D90' },
  { name: 'Equipment', value: 30, color: '#F58220' },
  { name: 'Cleaning', value: 15, color: '#A5C3DF' },
  { name: 'Others', value: 10, color: '#10B981' },
];

// Role-based nav config
export const ROLE_NAV = {
  admin: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Lab Cases', path: '/lab-cases', icon: 'FlaskConical' },
    { label: 'Expenses', path: '/expenses', icon: 'Receipt' },
    { label: 'Laboratories', path: '/laboratories', icon: 'Building2' },
    { label: 'Vendors', path: '/vendors', icon: 'Store' },
    { label: 'Financials', path: '/financials', icon: 'TrendingUp' },
    { label: 'Financial Analytics', path: '/analytics', icon: 'BarChart3' },
    { label: 'Lab Payments', path: '/lab-payments', icon: 'CreditCard' },
    { label: 'Employees', path: '/employees', icon: 'Users' },
    { label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
    { label: 'Leave Requests', path: '/leaves', icon: 'ClipboardList' },
    { label: 'Leave Balance', path: '/leave-balance', icon: 'ShieldCheck' },
    { label: 'Reports', path: '/reports', icon: 'BarChart3' },
    { label: 'Reminders', path: '/reminders', icon: 'Bell' },
  ],
  manager: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Lab Cases', path: '/lab-cases', icon: 'FlaskConical' },
    { label: 'Expenses', path: '/expenses', icon: 'Receipt' },
    { label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
    { label: 'Leave Approvals', path: '/leaves', icon: 'ClipboardList' },
    { label: 'Leave Balance', path: '/leave-balance', icon: 'ShieldCheck' },
    { label: 'Reports', path: '/reports', icon: 'BarChart3' },
    { label: 'Lab Payments', path: '/lab-payments', icon: 'CreditCard' },
  ],
  secretary: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Lab Cases', path: '/lab-cases', icon: 'FlaskConical' },
    { label: 'Expenses', path: '/expenses', icon: 'Receipt' },
    { label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
    { label: 'Leave Request', path: '/leaves', icon: 'ClipboardList' },
  ],
  dentist: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Lab Cases', path: '/lab-cases', icon: 'FlaskConical' },
    { label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
    { label: 'Leave Request', path: '/leaves', icon: 'ClipboardList' },
  ],
  assistant: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Lab Cases', path: '/lab-cases', icon: 'FlaskConical' },
    { label: 'Schedule', path: '/schedule', icon: 'CalendarDays' },
    { label: 'Leave Request', path: '/leaves', icon: 'ClipboardList' },
  ],
  accountant: [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Expenses', path: '/expenses', icon: 'Receipt' },
    { label: 'Financial Analytics', path: '/analytics', icon: 'BarChart3' },
    { label: 'Reports', path: '/reports', icon: 'FileText' },
    { label: 'Lab Payments', path: '/lab-payments', icon: 'CreditCard' },
  ],
};

// Role-Based Access Control (RBAC) Permissions Matrix
export const ROLE_PERMISSIONS = {
  admin: {
    dashboard: ['view', 'create', 'edit', 'delete', 'export'],
    labCases: ['view', 'create', 'edit', 'delete', 'export'],
    expenses: ['view', 'create', 'edit', 'delete', 'export'],
    laboratories: ['view', 'create', 'edit', 'delete', 'export'],
    vendors: ['view', 'create', 'edit', 'delete', 'export'],
    financials: ['view', 'create', 'edit', 'delete', 'export'],
    employees: ['view', 'create', 'edit', 'delete', 'export'],
    schedule: ['view', 'create', 'edit', 'delete', 'export'],
    leaves: ['view', 'create', 'edit', 'delete', 'export'],
    reports: ['view', 'create', 'edit', 'delete', 'export'],
    labPayments: ['view', 'create', 'edit', 'delete', 'export'],
    analytics: ['view', 'export'],
    reminders: ['view', 'create', 'edit', 'delete', 'export'],
    settings: ['view', 'create', 'edit', 'delete', 'export'],
  },
  manager: {
    dashboard: ['view', 'export'],
    labCases: ['view', 'create', 'edit', 'export'],
    expenses: ['view', 'create', 'edit', 'export'],
    laboratories: ['view'],
    vendors: ['view'],
    financials: ['view'],
    employees: ['view', 'edit'],
    schedule: ['view', 'create', 'edit'],
    leaves: ['view', 'create', 'edit'],
    reports: ['view', 'export'],
    labPayments: ['view'],
    reminders: ['view'],
    settings: ['view'],
  },
  secretary: {
    dashboard: ['view'],
    labCases: ['view', 'create', 'edit'],
    expenses: ['view', 'create'],
    schedule: ['view', 'create', 'edit'],
    leaves: ['view', 'create'],
    reminders: ['view'],
    settings: ['view'],
  },
  dentist: {
    dashboard: ['view'],
    labCases: ['view', 'edit'],
    schedule: ['view'],
    leaves: ['view', 'create'],
    settings: ['view'],
  },
  assistant: {
    dashboard: ['view'],
    labCases: ['view'],
    schedule: ['view'],
    leaves: ['view', 'create'],
    settings: ['view'],
  },
  accountant: {
    dashboard: ['view'],
    expenses: ['view', 'create', 'edit', 'export'],
    financials: ['view', 'export'],
    reports: ['view', 'export'],
    labPayments: ['view', 'create', 'edit', 'export'],
    analytics: ['view', 'export'],
    settings: ['view'],
  },
};

// Centralized System Configuration
export const SYSTEM_CONFIG = {
  prosthesisTypes: ['Crown', 'Bridge', 'Removable', 'Veneer', 'Night Guard', 'Inlay/Onlay', 'Implant Crown'],
  vendorCategories: ['Materials', 'Service or Repair', 'Equipment', 'Groceries', 'Rent', 'Cleaning', 'Others'],
  expenseCategories: ['Medical Supplies', 'Equipment', 'Cleaning', 'Utilities', 'Salaries', 'Rent', 'Marketing', 'Others'],
};

// Reminder Configuration
export const REMINDER_SETTINGS = {
  licenseExpiry: { daysBefore: 30, notifyType: 'Email + In-App', active: true },
  visaExpiry: { daysBefore: 60, notifyType: 'Email + In-App', active: true },
  inventoryStock: { threshold: 10, notifyType: 'In-App', active: false },
};

// Subscription Info
export const SUBSCRIPTION_INFO = {
  plan: 'Enterprise Pro',
  expiryDate: '2027-03-31',
  monthlyRate: 249,
  history: [
    { id: 'INV-001', date: '2026-03-01', amount: 249, status: 'Paid' },
    { id: 'INV-002', date: '2026-02-01', amount: 249, status: 'Paid' },
    { id: 'INV-003', date: '2026-01-01', amount: 249, status: 'Paid' },
  ]
};
