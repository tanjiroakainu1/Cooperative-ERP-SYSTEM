import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  ActivityStatus,
  AppState,
  Member,
  SessionUser,
  TransactionType,
  User,
  UserRole,
  UserStatus,
} from '@/types';
import {
  addBackupRecord,
  approveTransaction,
  createStaffUser,
  createTransaction,
  deleteActivity as storeDeleteActivity,
  deleteRepayment as storeDeleteRepayment,
  exportBackup,
  importState,
  loadState,
  logAudit,
  login as storeLogin,
  logout as storeLogout,
  registerMember,
  resetState,
  saveState,
  STORAGE_KEY,
  updateActivity as storeUpdateActivity,
  updateRepayment as storeUpdateRepayment,
} from '@/lib/store';
import {
  getActiveMembers,
  getApprovedLoans,
  getMemberById,
  getMemberByUserId,
  getMemberLoans,
  getMemberTransactions,
  getPendingCounts,
  getSystemStats,
  getUserById,
  loanWithMember,
  memberWithUser,
  transactionWithMember,
} from '@/lib/selectors';
import { generateReference, nowISO, uid } from '@/lib/utils';

interface DataContextValue {
  state: AppState;
  refresh: () => void;
  reset: () => void;
  getUser: (id: number) => User | undefined;
  getMember: (id: number) => Member | undefined;
  getMemberByUserId: (userId: number) => Member | undefined;
  getSetting: (key: string, fallback?: string) => string;
  getActiveMembers: () => ReturnType<typeof getActiveMembers>;
  getApprovedLoans: () => ReturnType<typeof getApprovedLoans>;
  getMemberTransactions: (memberId: number) => ReturnType<typeof getMemberTransactions>;
  getMemberLoans: (memberId: number) => ReturnType<typeof getMemberLoans>;
  getSystemStats: () => ReturnType<typeof getSystemStats>;
  loanWithMember: (loanId: number) => ReturnType<typeof loanWithMember> | null;
  transactionWithMember: (txnId: number) => ReturnType<typeof transactionWithMember> | null;
  memberWithUser: (memberId: number) => ReturnType<typeof memberWithUser>;
  login: (username: string, password: string) => { ok: boolean; message?: string; role?: UserRole };
  logout: () => void;
  register: (data: Parameters<typeof registerMember>[1]) => { ok: boolean; message: string };
  createUser: (data: Parameters<typeof createStaffUser>[1]) => void;
  updateUserStatus: (userId: number, status: UserStatus) => void;
  createBranch: (name: string, address: string, phone: string) => void;
  toggleBranch: (branchId: number) => void;
  updateSettings: (settings: Record<string, string>) => void;
  reviewApplication: (appId: number, officerId: number, requirementsMet: boolean, notes: string) => void;
  approveMembership: (appId: number, managerId: number, approved: boolean, notes?: string) => void;
  processLoan: (loanId: number, officerId: number) => void;
  recommendLoan: (loanId: number, officerId: number) => void;
  approveLoan: (loanId: number, managerId: number, approved: boolean) => void;
  disburseLoan: (loanId: number, cashierId: number) => void;
  applyLoan: (memberId: number, amount: number, termMonths: number, purpose: string, userId: number) => void;
  recordRepayment: (loanId: number, amount: number, recordedBy: number) => string;
  updateRepayment: (repaymentId: number, data: { loanId: number; amount: number; paymentDate: string }, actorId: number) => boolean;
  deleteRepayment: (repaymentId: number, actorId: number) => boolean;
  recordTransaction: (data: { memberId: number; type: TransactionType; amount: number; description: string; recordedBy: number }) => string;
  approveTxn: (txnId: number, approved: boolean, actorId: number) => void;
  createActivity: (title: string, description: string, date: string, createdBy: number, status?: ActivityStatus) => void;
  updateActivity: (id: number, data: { title: string; description: string; activityDate: string; status: ActivityStatus }, actorId: number) => boolean;
  updateActivityStatus: (id: number, status: ActivityStatus) => void;
  deleteActivity: (id: number, actorId: number) => boolean;
  createBudget: (category: string, allocated: number, year: number) => void;
  updateBudgetSpent: (budgetId: number, spent: number) => void;
  updateMember: (memberId: number, data: Partial<Member>) => void;
  updateProfile: (userId: number, data: { fullName: string; phone: string; address?: string; occupation?: string; dateOfBirth?: string | null }) => void;
  createBackup: () => { filename: string; data: string };
  importBackup: (json: string) => { ok: boolean; message: string };
  getBackup: () => string;
  pendingCounts: () => ReturnType<typeof getPendingCounts>;
}

const DataContext = createContext<DataContextValue | null>(null);

function mutate(state: AppState): AppState {
  saveState(state);
  return { ...state };
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());

  const refresh = useCallback(() => setState({ ...loadState() }), []);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refresh]);

  const update = useCallback((fn: (s: AppState) => void) => {
    const next = loadState();
    fn(next);
    setState(mutate(next));
  }, []);

  const value = useMemo<DataContextValue>(() => ({
    state,
    refresh,
    reset: () => setState(resetState()),

    getUser: (id) => getUserById(state, id),
    getMember: (id) => getMemberById(state, id),
    getMemberByUserId: (userId) => getMemberByUserId(state, userId),
    getSetting: (key, fallback = '') => state.settings[key] ?? fallback,
    getActiveMembers: () => getActiveMembers(state),
    getApprovedLoans: () => getApprovedLoans(state),
    getMemberTransactions: (memberId) => getMemberTransactions(state, memberId),
    getMemberLoans: (memberId) => getMemberLoans(state, memberId),
    getSystemStats: () => getSystemStats(state),
    loanWithMember: (loanId) => {
      const loan = state.loans.find((l) => l.id === loanId);
      return loan ? loanWithMember(state, loan) : null;
    },
    transactionWithMember: (txnId) => {
      const txn = state.transactions.find((t) => t.id === txnId);
      return txn ? transactionWithMember(state, txn) : null;
    },
    memberWithUser: (memberId) => memberWithUser(state, memberId),

    login: (username, password) => {
      const s = loadState();
      const result = storeLogin(s, username, password);
      if (result.ok) {
        setState(mutate(s));
        const user = s.users.find((u) => u.id === s.sessionUserId);
        return { ok: true, role: user?.role };
      }
      return result;
    },

    logout: () => update((s) => storeLogout(s)),

    register: (data) => {
      const s = loadState();
      const result = registerMember(s, data);
      if (result.ok) setState(mutate(s));
      return result;
    },

    createUser: (data) => {
      update((s) => {
        if (!s.sessionUserId) return;
        createStaffUser(s, data, s.sessionUserId);
      });
    },

    updateUserStatus: (userId, status) => {
      update((s) => {
        const u = s.users.find((x) => x.id === userId);
        if (u) u.status = status;
        if (s.sessionUserId) logAudit(s, s.sessionUserId, 'update_user_status', `User #${userId} → ${status}`);
      });
    },

    createBranch: (name, address, phone) => {
      update((s) => {
        s.branches.push({ id: uid(), name, address, phone, status: 'active' });
        if (s.sessionUserId) logAudit(s, s.sessionUserId, 'create_branch', name);
      });
    },

    toggleBranch: (branchId) => {
      update((s) => {
        const b = s.branches.find((x) => x.id === branchId);
        if (b) b.status = b.status === 'active' ? 'inactive' : 'active';
      });
    },

    updateSettings: (settings) => {
      update((s) => {
        Object.assign(s.settings, settings);
        if (s.sessionUserId) logAudit(s, s.sessionUserId, 'update_settings', 'Settings updated');
      });
    },

    reviewApplication: (appId, officerId, requirementsMet, notes) => {
      update((s) => {
        const app = s.membershipApplications.find((a) => a.id === appId);
        if (!app) return;
        app.status = 'under_review';
        app.reviewedBy = officerId;
        app.requirementsMet = requirementsMet;
        app.officerNotes = notes;
        logAudit(s, officerId, 'review_application', `Application #${appId} forwarded`);
      });
    },

    approveMembership: (appId, managerId, approved, notes = '') => {
      update((s) => {
        const app = s.membershipApplications.find((a) => a.id === appId);
        if (!app) return;
        app.status = approved ? 'approved' : 'rejected';
        app.approvedBy = managerId;
        if (notes) app.officerNotes = notes;
        const user = s.users.find((u) => u.id === app.userId);
        const member = s.members.find((m) => m.userId === app.userId);
        if (approved && user && member) {
          user.status = 'active';
          member.status = 'active';
          member.joinedAt = nowISO();
        }
        logAudit(s, managerId, approved ? 'approve_membership' : 'reject_membership', `Application #${appId}`);
      });
    },

    processLoan: (loanId, officerId) => {
      update((s) => {
        const loan = s.loans.find((l) => l.id === loanId);
        if (!loan) return;
        loan.status = 'under_review';
        loan.processedBy = officerId;
        loan.interestRate = parseFloat(s.settings.interest_rate_default || '5');
        logAudit(s, officerId, 'process_loan', `Loan #${loanId}`);
      });
    },

    recommendLoan: (loanId, officerId) => {
      update((s) => {
        const loan = s.loans.find((l) => l.id === loanId);
        if (!loan) return;
        loan.status = 'recommended';
        loan.recommendedBy = officerId;
        loan.monthlyPayment = (loan.amount * (1 + loan.interestRate / 100)) / Math.max(loan.termMonths, 1);
        logAudit(s, officerId, 'recommend_loan', `Loan #${loanId} recommended`);
      });
    },

    approveLoan: (loanId, managerId, approved) => {
      update((s) => {
        const loan = s.loans.find((l) => l.id === loanId);
        if (!loan) return;
        loan.status = approved ? 'approved' : 'rejected';
        loan.approvedBy = managerId;
        logAudit(s, managerId, approved ? 'approve_loan' : 'reject_loan', `Loan #${loanId}`);
      });
    },

    disburseLoan: (loanId, cashierId) => {
      update((s) => {
        const loan = s.loans.find((l) => l.id === loanId && l.status === 'approved');
        if (!loan) return;
        loan.status = 'disbursed';
        loan.disbursedBy = cashierId;
        loan.disbursedAt = nowISO();
        createTransaction(s, {
          memberId: loan.memberId,
          type: 'loan_disbursement',
          amount: loan.amount,
          description: `Loan disbursement #${loanId}`,
          recordedBy: cashierId,
        });
        logAudit(s, cashierId, 'disburse_loan', `Loan #${loanId}`);
      });
    },

    applyLoan: (memberId, amount, termMonths, purpose, userId) => {
      update((s) => {
        const rate = parseFloat(s.settings.interest_rate_default || '5');
        s.loans.unshift({
          id: uid(),
          memberId,
          amount,
          interestRate: rate,
          termMonths,
          purpose,
          balance: amount,
          monthlyPayment: (amount * (1 + rate / 100)) / Math.max(termMonths, 1),
          status: 'pending',
          processedBy: null,
          recommendedBy: null,
          approvedBy: null,
          disbursedBy: null,
          createdAt: nowISO(),
          disbursedAt: null,
        });
        logAudit(s, userId, 'loan_application', `Applied for ${amount}`);
      });
    },

    recordRepayment: (loanId, amount, recordedBy) => {
      const s = loadState();
      const loan = s.loans.find((l) => l.id === loanId);
      if (!loan) return '';
      const receipt = generateReference('RCP');
      s.loanRepayments.unshift({
        id: uid(),
        loanId,
        amount,
        paymentDate: nowISO().slice(0, 10),
        recordedBy,
        receiptNumber: receipt,
        createdAt: nowISO(),
      });
      loan.balance = Math.max(0, loan.balance - amount);
      if (loan.balance <= 0) {
        loan.balance = 0;
        loan.status = 'paid';
      }
      logAudit(s, recordedBy, 'record_repayment', receipt);
      setState(mutate(s));
      return receipt;
    },

    updateRepayment: (repaymentId, data, actorId) => {
      let ok = false;
      update((s) => {
        ok = storeUpdateRepayment(s, repaymentId, data, actorId);
      });
      return ok;
    },

    deleteRepayment: (repaymentId, actorId) => {
      let ok = false;
      update((s) => {
        ok = storeDeleteRepayment(s, repaymentId, actorId);
      });
      return ok;
    },

    recordTransaction: (data) => {
      const s = loadState();
      const ref = createTransaction(s, data);
      setState(mutate(s));
      return ref;
    },

    approveTxn: (txnId, approved, actorId) => {
      update((s) => approveTransaction(s, txnId, approved, actorId));
    },

    createActivity: (title, description, date, createdBy, status = 'planned') => {
      update((s) => {
        s.activities.unshift({
          id: uid(),
          title,
          description,
          activityDate: date,
          status,
          createdBy,
          createdAt: nowISO(),
        });
      });
    },

    updateActivity: (id, data, actorId) => {
      let ok = false;
      update((s) => {
        ok = storeUpdateActivity(s, id, data, actorId);
      });
      return ok;
    },

    updateActivityStatus: (id, status) => {
      update((s) => {
        const a = s.activities.find((x) => x.id === id);
        if (a) a.status = status;
      });
    },

    deleteActivity: (id, actorId) => {
      let ok = false;
      update((s) => {
        ok = storeDeleteActivity(s, id, actorId);
      });
      return ok;
    },

    createBudget: (category, allocated, year) => {
      update((s) => {
        s.budgets.push({ id: uid(), category, allocated, spent: 0, year });
      });
    },

    updateBudgetSpent: (budgetId, spent) => {
      update((s) => {
        const b = s.budgets.find((x) => x.id === budgetId);
        if (b) b.spent = spent;
      });
    },

    updateMember: (memberId, data) => {
      update((s) => {
        const m = s.members.find((x) => x.id === memberId);
        if (m) Object.assign(m, data);
      });
    },

    updateProfile: (userId, data) => {
      update((s) => {
        const u = s.users.find((x) => x.id === userId);
        const m = s.members.find((x) => x.userId === userId);
        if (u) {
          u.fullName = data.fullName;
          u.phone = data.phone;
        }
        if (m) {
          if (data.address !== undefined) m.address = data.address;
          if (data.occupation !== undefined) m.occupation = data.occupation;
          if (data.dateOfBirth !== undefined) m.dateOfBirth = data.dateOfBirth;
        }
        logAudit(s, userId, 'update_profile', 'Profile updated');
      });
    },

    createBackup: () => {
      const s = loadState();
      const data = exportBackup(s);
      const filename = `coop_backup_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.json`;
      addBackupRecord(s, filename, new Blob([data]).size);
      setState(mutate(s));
      return { filename, data };
    },

    importBackup: (json) => {
      const result = importState(json);
      if (result.ok) refresh();
      return result;
    },

    getBackup: () => exportBackup(loadState()),

    pendingCounts: () => getPendingCounts(state),
  }), [state, refresh, update]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

export function useSessionUser(): SessionUser | null {
  const { state } = useData();
  if (!state.sessionUserId) return null;
  const user = state.users.find((u) => u.id === state.sessionUserId);
  if (!user) return null;
  const branch = state.branches.find((b) => b.id === user.branchId);
  const member = getMemberByUserId(state, user.id);
  return { ...user, branchName: branch?.name, member };
}
