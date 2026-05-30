export type UserRole =
  | 'super_admin'
  | 'cooperative_manager'
  | 'membership_officer'
  | 'loan_officer'
  | 'cashier'
  | 'accountant'
  | 'auditor'
  | 'member';

export type UserStatus = 'active' | 'inactive' | 'pending';
export type MemberStatus = 'pending' | 'active' | 'inactive' | 'suspended';
export type ApplicationStatus = 'pending' | 'under_review' | 'approved' | 'rejected';
export type LoanStatus =
  | 'pending'
  | 'under_review'
  | 'recommended'
  | 'approved'
  | 'rejected'
  | 'disbursed'
  | 'active'
  | 'paid'
  | 'defaulted';
export type TransactionType =
  | 'deposit'
  | 'withdrawal'
  | 'share_capital'
  | 'loan_disbursement'
  | 'loan_payment'
  | 'fee'
  | 'other';
export type TransactionStatus = 'pending' | 'approved' | 'rejected' | 'completed';
export type ActivityStatus = 'planned' | 'ongoing' | 'completed' | 'cancelled';

export interface Branch {
  id: number;
  name: string;
  address: string;
  phone: string;
  status: 'active' | 'inactive';
}

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role: UserRole;
  branchId: number | null;
  status: UserStatus;
  createdAt: string;
}

export interface Member {
  id: number;
  userId: number;
  memberNumber: string;
  shareCapital: number;
  savingsBalance: number;
  address: string;
  dateOfBirth: string | null;
  occupation: string;
  status: MemberStatus;
  joinedAt: string | null;
  createdAt: string;
}

export interface MembershipApplication {
  id: number;
  userId: number;
  requirementsMet: boolean;
  officerNotes: string;
  reviewedBy: number | null;
  approvedBy: number | null;
  status: ApplicationStatus;
  createdAt: string;
}

export interface Loan {
  id: number;
  memberId: number;
  amount: number;
  interestRate: number;
  termMonths: number;
  purpose: string;
  balance: number;
  monthlyPayment: number;
  status: LoanStatus;
  processedBy: number | null;
  recommendedBy: number | null;
  approvedBy: number | null;
  disbursedBy: number | null;
  createdAt: string;
  disbursedAt: string | null;
}

export interface LoanRepayment {
  id: number;
  loanId: number;
  amount: number;
  paymentDate: string;
  recordedBy: number | null;
  receiptNumber: string;
  createdAt: string;
}

export interface Transaction {
  id: number;
  memberId: number;
  type: TransactionType;
  amount: number;
  description: string;
  referenceNumber: string;
  recordedBy: number | null;
  approvedBy: number | null;
  status: TransactionStatus;
  createdAt: string;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  createdBy: number | null;
  isActive: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: number;
  userId: number | null;
  action: string;
  details: string;
  createdAt: string;
}

export interface Activity {
  id: number;
  title: string;
  description: string;
  activityDate: string;
  status: ActivityStatus;
  createdBy: number | null;
  createdAt: string;
}

export interface Budget {
  id: number;
  category: string;
  allocated: number;
  spent: number;
  year: number;
}

export interface BackupRecord {
  filename: string;
  size: number;
  date: string;
}

export interface AppState {
  users: User[];
  members: Member[];
  branches: Branch[];
  membershipApplications: MembershipApplication[];
  loans: Loan[];
  loanRepayments: LoanRepayment[];
  transactions: Transaction[];
  announcements: Announcement[];
  auditLogs: AuditLog[];
  settings: Record<string, string>;
  activities: Activity[];
  budgets: Budget[];
  backupHistory: BackupRecord[];
  sessionUserId: number | null;
}

export interface SessionUser extends User {
  branchName?: string;
  member?: Member;
}
