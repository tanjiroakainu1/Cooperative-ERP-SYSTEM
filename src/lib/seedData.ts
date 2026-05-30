import type { AppState, UserRole } from '@/types';

/** Bump this when seed data changes — triggers re-seed while keeping session */
export const SEED_VERSION = '2.0';

const pw = (p: string) => btoa(`coop:${p}`);

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
};

const today = () => new Date().toISOString().slice(0, 10);

/**
 * Fixed IDs keep every role's pages linked to the same records.
 * Staff: 1-7 | Members users: 101-105 | Member records: 201-205
 * Apps: 301-304 | Loans: 401-406 | Txns: 501-510 | Repayments: 601-603
 */
export function buildSeedData(): AppState {
  return {
    users: [
      { id: 1, username: 'superadmin', email: 'admin@coop.local', password: pw('password'), fullName: 'System Administrator', phone: '09000000001', role: 'super_admin', branchId: 1, status: 'active', createdAt: daysAgo(365) },
      { id: 2, username: 'manager', email: 'manager@coop.local', password: pw('password'), fullName: 'Maria Santos', phone: '09000000002', role: 'cooperative_manager', branchId: 1, status: 'active', createdAt: daysAgo(300) },
      { id: 3, username: 'membership', email: 'membership@coop.local', password: pw('password'), fullName: 'Juan Dela Cruz', phone: '09000000003', role: 'membership_officer', branchId: 1, status: 'active', createdAt: daysAgo(280) },
      { id: 4, username: 'loanofficer', email: 'loan@coop.local', password: pw('password'), fullName: 'Pedro Reyes', phone: '09000000004', role: 'loan_officer', branchId: 1, status: 'active', createdAt: daysAgo(260) },
      { id: 5, username: 'cashier', email: 'cashier@coop.local', password: pw('password'), fullName: 'Ana Garcia', phone: '09000000005', role: 'cashier', branchId: 1, status: 'active', createdAt: daysAgo(240) },
      { id: 6, username: 'accountant', email: 'accountant@coop.local', password: pw('password'), fullName: 'Liza Fernandez', phone: '09000000006', role: 'accountant', branchId: 1, status: 'active', createdAt: daysAgo(220) },
      { id: 7, username: 'auditor', email: 'auditor@coop.local', password: pw('password'), fullName: 'Elena Torres', phone: '09000000008', role: 'auditor', branchId: 1, status: 'active', createdAt: daysAgo(200) },
      // Active members (can login: member1, member2, member5 — password: password)
      { id: 101, username: 'member1', email: 'rosa@email.com', password: pw('password'), fullName: 'Rosa Villanueva', phone: '09171111001', role: 'member', branchId: null, status: 'active', createdAt: daysAgo(180) },
      { id: 102, username: 'member2', email: 'miguel@email.com', password: pw('password'), fullName: 'Miguel Torres', phone: '09171111002', role: 'member', branchId: null, status: 'active', createdAt: daysAgo(150) },
      { id: 103, username: 'member3', email: 'gina@email.com', password: pw('password'), fullName: 'Gina Ramos', phone: '09171111003', role: 'member', branchId: null, status: 'pending', createdAt: daysAgo(5) },
      { id: 104, username: 'member4', email: 'jose@email.com', password: pw('password'), fullName: 'Jose Mendoza', phone: '09171111004', role: 'member', branchId: null, status: 'pending', createdAt: daysAgo(3) },
      { id: 105, username: 'member5', email: 'carla@email.com', password: pw('password'), fullName: 'Carla Cruz', phone: '09171111005', role: 'member', branchId: null, status: 'active', createdAt: daysAgo(90) },
    ],
    members: [
      { id: 201, userId: 101, memberNumber: 'MEM-00101', shareCapital: 5000, savingsBalance: 18500, address: '12 Mabini St, Quezon City', dateOfBirth: '1990-04-12', occupation: 'Teacher', status: 'active', joinedAt: daysAgo(175), createdAt: daysAgo(180) },
      { id: 202, userId: 102, memberNumber: 'MEM-00102', shareCapital: 3000, savingsBalance: 9200, address: '45 Rizal Ave, Manila', dateOfBirth: '1985-08-22', occupation: 'Driver', status: 'active', joinedAt: daysAgo(145), createdAt: daysAgo(150) },
      { id: 203, userId: 103, memberNumber: 'MEM-00103', shareCapital: 0, savingsBalance: 0, address: '78 Luna St, Pasig', dateOfBirth: '1995-01-30', occupation: 'Nurse', status: 'pending', joinedAt: null, createdAt: daysAgo(5) },
      { id: 204, userId: 104, memberNumber: 'MEM-00104', shareCapital: 0, savingsBalance: 0, address: '3 Aguinaldo Blvd, Cavite', dateOfBirth: '1988-11-05', occupation: 'Engineer', status: 'pending', joinedAt: null, createdAt: daysAgo(3) },
      { id: 205, userId: 105, memberNumber: 'MEM-00105', shareCapital: 2000, savingsBalance: 6500, address: '90 Bonifacio St, Taguig', dateOfBirth: '1992-06-18', occupation: 'Vendor', status: 'active', joinedAt: daysAgo(85), createdAt: daysAgo(90) },
    ],
    branches: [
      { id: 1, name: 'Main Branch', address: '123 Cooperative Street, City Center', phone: '09171234567', status: 'active' },
      { id: 2, name: 'North Branch', address: '456 North Avenue', phone: '09181234567', status: 'active' },
    ],
    membershipApplications: [
      { id: 301, userId: 103, requirementsMet: false, officerNotes: '', reviewedBy: null, approvedBy: null, status: 'pending', createdAt: daysAgo(5) },
      { id: 302, userId: 104, requirementsMet: true, officerNotes: 'Complete documents submitted. ID and barangay clearance verified.', reviewedBy: 3, approvedBy: null, status: 'under_review', createdAt: daysAgo(3) },
      { id: 303, userId: 101, requirementsMet: true, officerNotes: 'Approved member — all requirements met.', reviewedBy: 3, approvedBy: 2, status: 'approved', createdAt: daysAgo(180) },
      { id: 304, userId: 102, requirementsMet: true, officerNotes: 'Verified employment certificate.', reviewedBy: 3, approvedBy: 2, status: 'approved', createdAt: daysAgo(150) },
    ],
    loans: [
      // Active loan with repayments — Loan Officer / Accountant / Member views
      { id: 401, memberId: 202, amount: 50000, interestRate: 5, termMonths: 12, purpose: 'Small business capital — sari-sari store expansion', balance: 35000, monthlyPayment: 4375, status: 'active', processedBy: 4, recommendedBy: 4, approvedBy: 2, disbursedBy: 5, createdAt: daysAgo(120), disbursedAt: daysAgo(115) },
      // Recommended — Manager Loans & Savings page
      { id: 402, memberId: 201, amount: 25000, interestRate: 5, termMonths: 6, purpose: 'Home renovation and repairs', balance: 25000, monthlyPayment: 4375, status: 'recommended', processedBy: 4, recommendedBy: 4, approvedBy: null, disbursedBy: null, createdAt: daysAgo(7), disbursedAt: null },
      // Pending — Loan Officer Applications page
      { id: 403, memberId: 205, amount: 15000, interestRate: 5, termMonths: 12, purpose: 'Purchase of delivery tricycle', balance: 15000, monthlyPayment: 1312.5, status: 'pending', processedBy: null, recommendedBy: null, approvedBy: null, disbursedBy: null, createdAt: daysAgo(2), disbursedAt: null },
      // Under review — Loan Officer can recommend
      { id: 404, memberId: 201, amount: 10000, interestRate: 5, termMonths: 6, purpose: 'Medical expenses', balance: 10000, monthlyPayment: 1750, status: 'under_review', processedBy: 4, recommendedBy: null, approvedBy: null, disbursedBy: null, createdAt: daysAgo(4), disbursedAt: null },
      // Approved — Cashier disbursement page
      { id: 405, memberId: 205, amount: 20000, interestRate: 5, termMonths: 12, purpose: 'Inventory restock for mini grocery', balance: 20000, monthlyPayment: 1750, status: 'approved', processedBy: 4, recommendedBy: 4, approvedBy: 2, disbursedBy: null, createdAt: daysAgo(10), disbursedAt: null },
      // Paid — historical for reports
      { id: 406, memberId: 201, amount: 8000, interestRate: 5, termMonths: 4, purpose: 'Emergency family expense', balance: 0, monthlyPayment: 2100, status: 'paid', processedBy: 4, recommendedBy: 4, approvedBy: 2, disbursedBy: 5, createdAt: daysAgo(200), disbursedAt: daysAgo(195) },
    ],
    loanRepayments: [
      { id: 601, loanId: 401, amount: 5000, paymentDate: today(), recordedBy: 4, receiptNumber: 'RCP-20250501-A001', createdAt: daysAgo(30) },
      { id: 602, loanId: 401, amount: 5000, paymentDate: today(), recordedBy: 5, receiptNumber: 'RCP-20250401-B002', createdAt: daysAgo(60) },
      { id: 603, loanId: 401, amount: 5000, paymentDate: today(), recordedBy: 4, receiptNumber: 'RCP-20250301-C003', createdAt: daysAgo(90) },
      { id: 604, loanId: 406, amount: 8400, paymentDate: today(), recordedBy: 5, receiptNumber: 'RCP-20240801-D004', createdAt: daysAgo(160) },
    ],
    transactions: [
      // Completed — Accountant / Member history
      { id: 501, memberId: 201, type: 'deposit', amount: 5000, description: 'Monthly savings deposit', referenceNumber: 'TXN-20250101-RA001', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(60) },
      { id: 502, memberId: 201, type: 'share_capital', amount: 3000, description: 'Share capital contribution', referenceNumber: 'TXN-20250201-RA002', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(45) },
      { id: 503, memberId: 202, type: 'deposit', amount: 3000, description: 'Regular savings', referenceNumber: 'TXN-20250301-MI001', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(40) },
      { id: 504, memberId: 202, type: 'loan_disbursement', amount: 50000, description: 'Loan disbursement #401', referenceNumber: 'TXN-20250315-MI002', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(115) },
      { id: 505, memberId: 205, type: 'deposit', amount: 2500, description: 'Initial savings deposit', referenceNumber: 'TXN-20250401-CA001', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(20) },
      { id: 506, memberId: 202, type: 'loan_payment', amount: 5000, description: 'Monthly loan amortization', referenceNumber: 'TXN-20250415-MI003', recordedBy: 5, approvedBy: 2, status: 'completed', createdAt: daysAgo(30) },
      // Pending — Manager Transactions page
      { id: 507, memberId: 201, type: 'withdrawal', amount: 2000, description: 'Partial savings withdrawal', referenceNumber: 'TXN-20250528-RA003', recordedBy: 5, approvedBy: null, status: 'pending', createdAt: daysAgo(1) },
      { id: 508, memberId: 202, type: 'deposit', amount: 1500, description: 'Additional savings', referenceNumber: 'TXN-20250529-MI004', recordedBy: 5, approvedBy: null, status: 'pending', createdAt: daysAgo(0) },
      { id: 509, memberId: 205, type: 'share_capital', amount: 1000, description: 'Share capital top-up', referenceNumber: 'TXN-20250529-CA002', recordedBy: 5, approvedBy: null, status: 'pending', createdAt: daysAgo(0) },
      { id: 510, memberId: 205, type: 'loan_disbursement', amount: 20000, description: 'Loan disbursement #405', referenceNumber: 'TXN-20250520-CA003', recordedBy: 5, approvedBy: null, status: 'pending', createdAt: daysAgo(2) },
    ],
    announcements: [
      { id: 1, title: 'Welcome to Unity Coop', content: 'We are glad to have you as a member. Visit the cashier for deposits and share capital contributions.', createdBy: 2, isActive: true, createdAt: daysAgo(30) },
      { id: 2, title: 'Annual General Assembly', content: 'All members are invited to the AGM on June 15, 2026 at Main Branch. Registration starts at 8:00 AM.', createdBy: 2, isActive: true, createdAt: daysAgo(10) },
      { id: 3, title: 'Increased Interest Rate Notice', content: 'Effective July 2026, default loan interest rate will adjust to 5.5%. Existing loans are not affected.', createdBy: 2, isActive: true, createdAt: daysAgo(3) },
    ],
    auditLogs: [
      { id: 701, userId: 2, action: 'approve_membership', details: 'Approved membership for user #101', createdAt: daysAgo(175) },
      { id: 702, userId: 4, action: 'recommend_loan', details: 'Recommended loan #402 to Manager', createdAt: daysAgo(6) },
      { id: 703, userId: 5, action: 'record_payment', details: 'deposit 1500 ref TXN-20250529-MI004', createdAt: daysAgo(0) },
      { id: 704, userId: 2, action: 'approve_loan', details: 'Approved loan #405', createdAt: daysAgo(8) },
      { id: 705, userId: 3, action: 'review_application', details: 'Application #302 forwarded', createdAt: daysAgo(2) },
      { id: 706, userId: 4, action: 'record_repayment', details: 'RCP-20250501-A001', createdAt: daysAgo(30) },
      { id: 707, userId: 6, action: 'create_budget', details: 'Budget: Operations 2026', createdAt: daysAgo(15) },
      { id: 708, userId: 1, action: 'update_settings', details: 'Cooperative settings updated', createdAt: daysAgo(20) },
    ],
    settings: {
      cooperative_name: 'Unity Savings & Credit Cooperative',
      interest_rate_default: '5.00',
      min_share_capital: '1000',
      min_savings: '500',
      currency: 'PHP',
      seed_version: SEED_VERSION,
    },
    activities: [
      { id: 801, title: 'Financial Literacy Seminar', description: 'Free seminar for all members on budgeting and savings.', activityDate: today(), status: 'planned', createdBy: 2, createdAt: daysAgo(5) },
      { id: 802, title: 'Community Outreach Program', description: 'Cooperative feeding program in barangay partner communities.', activityDate: today(), status: 'ongoing', createdBy: 2, createdAt: daysAgo(15) },
      { id: 803, title: 'Board Strategic Planning', description: 'Annual strategic planning session with department heads.', activityDate: today(), status: 'completed', createdBy: 2, createdAt: daysAgo(45) },
    ],
    budgets: [
      { id: 901, category: 'Operations', allocated: 500000, spent: 325000, year: 2026 },
      { id: 902, category: 'Member Services', allocated: 150000, spent: 98000, year: 2026 },
      { id: 903, category: 'Technology & Systems', allocated: 200000, spent: 45000, year: 2026 },
    ],
    backupHistory: [],
    sessionUserId: null,
  };
}

export interface RoleQuickAccessItem {
  username: string;
  role: UserRole;
  label: string;
  fullName: string;
  demoData: string;
}

export const ROLE_QUICK_ACCESS: RoleQuickAccessItem[] = [
  { username: 'superadmin', role: 'super_admin', label: 'Super Admin', fullName: 'System Administrator', demoData: '12 users, branches, settings, backup' },
  { username: 'manager', role: 'cooperative_manager', label: 'Cooperative Manager', fullName: 'Maria Santos', demoData: '2 apps, 3 loans to approve, 4 pending txns' },
  { username: 'membership', role: 'membership_officer', label: 'Membership Officer', fullName: 'Juan Dela Cruz', demoData: '5 members, 2 pending applications' },
  { username: 'loanofficer', role: 'loan_officer', label: 'Loan Officer', fullName: 'Pedro Reyes', demoData: '6 loans, repayments, balances' },
  { username: 'cashier', role: 'cashier', label: 'Cashier / Finance', fullName: 'Ana Garcia', demoData: 'Payments, deposits, loan disbursement' },
  { username: 'accountant', role: 'accountant', label: 'Accountant', fullName: 'Liza Fernandez', demoData: 'Finances, statements, 3 budgets' },
  { username: 'auditor', role: 'auditor', label: 'Auditor', fullName: 'Elena Torres', demoData: '8 audit logs, compliance checks' },
  { username: 'member1', role: 'member', label: 'Member — Rosa', fullName: 'Rosa Villanueva', demoData: '₱18,500 savings, loan applications' },
  { username: 'member2', role: 'member', label: 'Member — Miguel', fullName: 'Miguel Torres', demoData: 'Active ₱50k loan, repayments' },
  { username: 'member5', role: 'member', label: 'Member — Carla', fullName: 'Carla Cruz', demoData: 'Pending loan, approved disbursement' },
];

export const DEMO_ACCOUNTS = ROLE_QUICK_ACCESS.map(({ username, label }) => ({ username, role: label }));

export const ROLE_BUTTON_COLORS: Record<UserRole, string> = {
  super_admin: 'bg-gradient-to-br from-orange-600 to-amber-500 hover:brightness-110 text-white shadow-candy',
  cooperative_manager: 'bg-gradient-to-br from-coop to-coop-light hover:brightness-110 text-white shadow-candy',
  membership_officer: 'bg-gradient-to-br from-candy-orange to-candy-tangerine hover:brightness-110 text-white',
  loan_officer: 'bg-gradient-to-br from-amber-500 to-orange-600 hover:brightness-110 text-white',
  cashier: 'bg-gradient-to-br from-candy-tangerine to-candy-mango hover:brightness-110 text-coop-dark',
  accountant: 'bg-gradient-to-br from-orange-500 to-yellow-500 hover:brightness-110 text-white',
  auditor: 'bg-gradient-to-br from-red-500 to-orange-500 hover:brightness-110 text-white',
  member: 'bg-gradient-to-br from-coop-light to-candy-coral hover:brightness-110 text-white',
};
