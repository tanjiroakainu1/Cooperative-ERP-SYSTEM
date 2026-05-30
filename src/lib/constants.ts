import type { UserRole } from '@/types';

export const APP_NAME = 'Cooperative Management System';

/** System developer — UI credits hidden; name kept in constants & page meta */
export const DEVELOPER = {
  name: 'Raminder Jangao',
  role: 'Developer',
  title: 'Lead Developer & System Architect',
  initials: 'RJ',
  tagline: 'Built for modern cooperative management',
  year: new Date().getFullYear(),
  /** Show developer credit on landing & auth pages */
  showOnPublicPages: true,
  /** Show developer credit inside logged-in role layouts */
  showInUI: false,
} as const;

export const ROLES: Record<UserRole, { label: string; folder: string }> = {
  super_admin: { label: 'Super Admin', folder: 'super-admin' },
  cooperative_manager: { label: 'Cooperative Manager', folder: 'cooperative-manager' },
  membership_officer: { label: 'Membership Officer', folder: 'membership-officer' },
  loan_officer: { label: 'Loan Officer', folder: 'loan-officer' },
  cashier: { label: 'Cashier / Finance', folder: 'cashier' },
  accountant: { label: 'Accountant', folder: 'accountant' },
  auditor: { label: 'Auditor', folder: 'auditor' },
  member: { label: 'Member', folder: 'member' },
};

export const ROLE_DASHBOARDS: Record<UserRole, string> = {
  super_admin: '/super-admin/dashboard',
  cooperative_manager: '/cooperative-manager/dashboard',
  membership_officer: '/membership-officer/dashboard',
  loan_officer: '/loan-officer/dashboard',
  cashier: '/cashier/dashboard',
  accountant: '/accountant/dashboard',
  auditor: '/auditor/dashboard',
  member: '/member/dashboard',
};

export interface NavItem {
  label: string;
  path: string;
}

export const ROLE_MENUS: Record<UserRole, NavItem[]> = {
  super_admin: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Users & Roles', path: 'users' },
    { label: 'Branches', path: 'branches' },
    { label: 'Settings', path: 'settings' },
    { label: 'Reports', path: 'reports' },
    { label: 'Backup & Restore', path: 'backup' },
  ],
  cooperative_manager: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Applications', path: 'applications' },
    { label: 'Loans & Savings', path: 'loans-savings' },
    { label: 'Transactions', path: 'transactions' },
    { label: 'Activities', path: 'activities' },
    { label: 'Reports', path: 'reports' },
  ],
  membership_officer: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Register Member', path: 'register-member' },
    { label: 'Member Records', path: 'members' },
    { label: 'Applications', path: 'applications' },
    { label: 'Reports', path: 'reports' },
  ],
  loan_officer: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Loan Applications', path: 'applications' },
    { label: 'Repayments', path: 'repayments' },
    { label: 'Loan Balances', path: 'balances' },
    { label: 'Reports', path: 'reports' },
  ],
  cashier: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Receive Payments', path: 'payments' },
    { label: 'Deposits', path: 'deposits' },
    { label: 'Withdrawals', path: 'withdrawals' },
    { label: 'Receipts', path: 'receipts' },
    { label: 'Daily Collections', path: 'collections' },
    { label: 'Reports', path: 'reports' },
  ],
  accountant: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Finances', path: 'finances' },
    { label: 'Statements', path: 'statements' },
    { label: 'Income & Expenses', path: 'income-expenses' },
    { label: 'Budgets', path: 'budgets' },
    { label: 'Reports', path: 'reports' },
  ],
  auditor: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Audit Records', path: 'audit-records' },
    { label: 'Transactions', path: 'transactions' },
    { label: 'Compliance', path: 'compliance' },
    { label: 'System Logs', path: 'logs' },
  ],
  member: [
    { label: 'Dashboard', path: 'dashboard' },
    { label: 'My Profile', path: 'profile' },
    { label: 'Apply for Loan', path: 'apply-loan' },
    { label: 'Savings Account', path: 'savings' },
    { label: 'Share Capital', path: 'share-capital' },
    { label: 'Transactions', path: 'transactions' },
    { label: 'Announcements', path: 'announcements' },
    { label: 'Statements', path: 'statements' },
  ],
};

export const DEMO_PASSWORD = 'password';
