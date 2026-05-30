import type { ActivityStatus, AppState, Loan } from '@/types';
import { buildSeedData, SEED_VERSION } from './seedData';
import { generateReference, nowISO, uid } from './utils';

export const STORAGE_KEY = 'coop_ms_state';

function hashPassword(password: string): string {
  return btoa(`coop:${password}`);
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

function createSeedState(): AppState {
  return buildSeedData();
}

export function normalizeState(raw: Partial<AppState>): AppState {
  const seed = createSeedState();
  const merged: AppState = {
    users: raw.users?.length ? raw.users : seed.users,
    members: raw.members?.length ? raw.members : seed.members,
    branches: raw.branches?.length ? raw.branches : seed.branches,
    membershipApplications: raw.membershipApplications?.length ? raw.membershipApplications : seed.membershipApplications,
    loans: raw.loans?.length ? raw.loans : seed.loans,
    loanRepayments: raw.loanRepayments?.length ? raw.loanRepayments : seed.loanRepayments,
    transactions: raw.transactions?.length ? raw.transactions : seed.transactions,
    announcements: raw.announcements?.length ? raw.announcements : seed.announcements,
    auditLogs: raw.auditLogs?.length ? raw.auditLogs : seed.auditLogs,
    settings: { ...seed.settings, ...(raw.settings ?? {}) },
    activities: raw.activities?.length ? raw.activities : seed.activities,
    budgets: raw.budgets?.length ? raw.budgets : seed.budgets,
    backupHistory: raw.backupHistory ?? [],
    sessionUserId: raw.sessionUserId ?? null,
  };
  return merged;
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      // Re-seed when version changes so all roles get aligned demo data
      if (parsed.settings?.seed_version !== SEED_VERSION) {
        const sessionUserId = parsed.sessionUserId ?? null;
        const fresh = createSeedState();
        fresh.sessionUserId = sessionUserId;
        saveState(fresh);
        return fresh;
      }
      return normalizeState(parsed);
    }
  } catch {
    /* ignore corrupt data */
  }
  const seed = createSeedState();
  saveState(seed);
  return seed;
}

export function saveState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState(): AppState {
  const sessionUserId = loadState().sessionUserId;
  const seed = createSeedState();
  seed.sessionUserId = sessionUserId;
  saveState(seed);
  return seed;
}

/** Force reload demo seed data (keeps session) */
export function reloadSeedData(): AppState {
  return resetState();
}

export function importState(json: string): { ok: boolean; message: string } {
  try {
    const parsed = JSON.parse(json) as Partial<AppState>;
    const current = loadState();
    const imported = normalizeState(parsed);
    imported.sessionUserId = current.sessionUserId;
    saveState(imported);
    return { ok: true, message: 'Data restored successfully from backup.' };
  } catch {
    return { ok: false, message: 'Invalid backup file.' };
  }
}

export function exportBackup(state: AppState): string {
  return JSON.stringify(state, null, 2);
}

export function addBackupRecord(state: AppState, filename: string, size: number): void {
  state.backupHistory.unshift({ filename, size, date: nowISO() });
  if (state.backupHistory.length > 20) state.backupHistory.pop();
}

export function logAudit(state: AppState, userId: number | null, action: string, details = ''): void {
  state.auditLogs.unshift({ id: uid(), userId, action, details, createdAt: nowISO() });
}

export function login(state: AppState, username: string, password: string): { ok: boolean; message?: string } {
  const user = state.users.find(
    (u) => (u.username === username || u.email === username) && u.status !== 'inactive'
  );
  if (!user || !verifyPassword(password, user.password)) {
    return { ok: false, message: 'Invalid username or password.' };
  }
  state.sessionUserId = user.id;
  logAudit(state, user.id, 'login', 'User logged in');
  return { ok: true };
}

export function logout(state: AppState): void {
  if (state.sessionUserId) logAudit(state, state.sessionUserId, 'logout', 'User logged out');
  state.sessionUserId = null;
}

export function registerMember(
  state: AppState,
  data: {
    username: string;
    email: string;
    password: string;
    fullName: string;
    phone?: string;
    address?: string;
    dateOfBirth?: string | null;
    occupation?: string;
  }
): { ok: boolean; message: string } {
  if (state.users.some((u) => u.username === data.username || u.email === data.email)) {
    return { ok: false, message: 'Username or email already exists.' };
  }
  const userId = uid();
  const memberId = uid();
  state.users.push({
    id: userId,
    username: data.username,
    email: data.email,
    password: hashPassword(data.password),
    fullName: data.fullName,
    phone: data.phone ?? '',
    role: 'member',
    branchId: null,
    status: 'pending',
    createdAt: nowISO(),
  });
  state.members.push({
    id: memberId,
    userId,
    memberNumber: `MEM-${String(userId).slice(-5).padStart(5, '0')}`,
    shareCapital: 0,
    savingsBalance: 0,
    address: data.address ?? '',
    dateOfBirth: data.dateOfBirth || null,
    occupation: data.occupation ?? '',
    status: 'pending',
    joinedAt: null,
    createdAt: nowISO(),
  });
  state.membershipApplications.push({
    id: uid(),
    userId,
    requirementsMet: false,
    officerNotes: '',
    reviewedBy: null,
    approvedBy: null,
    status: 'pending',
    createdAt: nowISO(),
  });
  logAudit(state, userId, 'register', 'New member registration submitted');
  return { ok: true, message: 'Registration successful! Await membership approval.' };
}

export function createStaffUser(
  state: AppState,
  data: {
    username: string;
    email: string;
    password: string;
    fullName: string;
    phone: string;
    role: import('@/types').UserRole;
    branchId: number | null;
    status: 'active' | 'inactive';
  },
  actorId: number
): void {
  state.users.push({
    id: uid(),
    username: data.username,
    email: data.email,
    password: hashPassword(data.password),
    fullName: data.fullName,
    phone: data.phone,
    role: data.role,
    branchId: data.branchId,
    status: data.status,
    createdAt: nowISO(),
  });
  logAudit(state, actorId, 'create_user', `Created user ${data.username} as ${data.role}`);
}

function applyLoanPayment(state: AppState, memberId: number, amount: number, recordedBy: number): void {
  const loan = state.loans.find(
    (l) => l.memberId === memberId && ['active', 'disbursed'].includes(l.status) && l.balance > 0
  );
  if (!loan) return;
  state.loanRepayments.unshift({
    id: uid(),
    loanId: loan.id,
    amount,
    paymentDate: nowISO().slice(0, 10),
    recordedBy,
    receiptNumber: generateReference('RCP'),
    createdAt: nowISO(),
  });
  loan.balance = Math.max(0, loan.balance - amount);
  if (loan.balance <= 0) {
    loan.balance = 0;
    loan.status = 'paid';
  }
}

export function approveTransaction(state: AppState, txnId: number, approved: boolean, actorId: number): void {
  const txn = state.transactions.find((t) => t.id === txnId);
  if (!txn || txn.status !== 'pending') return;

  if (approved) {
    const member = state.members.find((m) => m.id === txn.memberId);
    if (member) {
      if (txn.type === 'deposit') member.savingsBalance += txn.amount;
      else if (txn.type === 'withdrawal') member.savingsBalance -= txn.amount;
      else if (txn.type === 'share_capital') member.shareCapital += txn.amount;
      else if (txn.type === 'loan_disbursement') {
        const loan = state.loans.find((l) => l.memberId === txn.memberId && l.status === 'disbursed');
        if (loan) loan.status = 'active';
      } else if (txn.type === 'loan_payment') {
        applyLoanPayment(state, txn.memberId, txn.amount, txn.recordedBy ?? actorId);
      }
    }
    txn.status = 'completed';
  } else {
    txn.status = 'rejected';
  }
  txn.approvedBy = actorId;
  logAudit(state, actorId, 'approve_transaction', `Transaction #${txnId} ${txn.status}`);
}

export function createTransaction(
  state: AppState,
  data: {
    memberId: number;
    type: import('@/types').TransactionType;
    amount: number;
    description: string;
    recordedBy: number;
  }
): string {
  const ref = generateReference();
  state.transactions.unshift({
    id: uid(),
    memberId: data.memberId,
    type: data.type,
    amount: data.amount,
    description: data.description,
    referenceNumber: ref,
    recordedBy: data.recordedBy,
    approvedBy: null,
    status: 'pending',
    createdAt: nowISO(),
  });
  logAudit(state, data.recordedBy, 'record_payment', `${data.type} ${data.amount} ref ${ref}`);
  return ref;
}

function revertLoanPayment(loan: Loan, amount: number): void {
  loan.balance += amount;
  if (loan.status === 'paid' && loan.balance > 0) {
    loan.status = loan.disbursedAt ? 'active' : 'disbursed';
  }
}

function applyRepaymentToLoan(loan: Loan, amount: number): void {
  loan.balance = Math.max(0, loan.balance - amount);
  if (loan.balance <= 0) {
    loan.balance = 0;
    loan.status = 'paid';
  }
}

export function updateRepayment(
  state: AppState,
  repaymentId: number,
  data: { loanId: number; amount: number; paymentDate: string },
  actorId: number,
): boolean {
  const repayment = state.loanRepayments.find((r) => r.id === repaymentId);
  if (!repayment || data.amount <= 0) return false;

  const oldLoan = state.loans.find((l) => l.id === repayment.loanId);
  if (oldLoan) revertLoanPayment(oldLoan, repayment.amount);

  repayment.loanId = data.loanId;
  repayment.amount = data.amount;
  repayment.paymentDate = data.paymentDate;

  const newLoan = state.loans.find((l) => l.id === data.loanId);
  if (newLoan) applyRepaymentToLoan(newLoan, data.amount);

  logAudit(state, actorId, 'update_repayment', repayment.receiptNumber);
  return true;
}

export function deleteRepayment(state: AppState, repaymentId: number, actorId: number): boolean {
  const idx = state.loanRepayments.findIndex((r) => r.id === repaymentId);
  if (idx === -1) return false;

  const repayment = state.loanRepayments[idx];
  const loan = state.loans.find((l) => l.id === repayment.loanId);
  if (loan) revertLoanPayment(loan, repayment.amount);

  state.loanRepayments.splice(idx, 1);
  logAudit(state, actorId, 'delete_repayment', repayment.receiptNumber);
  return true;
}

export function updateActivity(
  state: AppState,
  activityId: number,
  data: { title: string; description: string; activityDate: string; status: ActivityStatus },
  actorId: number,
): boolean {
  const activity = state.activities.find((a) => a.id === activityId);
  if (!activity) return false;

  activity.title = data.title;
  activity.description = data.description;
  activity.activityDate = data.activityDate;
  activity.status = data.status;
  logAudit(state, actorId, 'update_activity', data.title);
  return true;
}

export function deleteActivity(state: AppState, activityId: number, actorId: number): boolean {
  const idx = state.activities.findIndex((a) => a.id === activityId);
  if (idx === -1) return false;

  const title = state.activities[idx].title;
  state.activities.splice(idx, 1);
  logAudit(state, actorId, 'delete_activity', title);
  return true;
}

export { verifyPassword, hashPassword, createSeedState };
