import type { AppState, Loan, Member, MembershipApplication, Transaction, User } from '@/types';

export function getUserById(state: AppState, id: number): User | undefined {
  return state.users.find((u) => u.id === id);
}

export function getMemberById(state: AppState, id: number): Member | undefined {
  return state.members.find((m) => m.id === id);
}

export function getMemberByUserId(state: AppState, userId: number): Member | undefined {
  return state.members.find((m) => m.userId === userId);
}

export function getBranchName(state: AppState, branchId: number | null): string | undefined {
  if (!branchId) return undefined;
  return state.branches.find((b) => b.id === branchId)?.name;
}

export function memberWithUser(state: AppState, memberId: number) {
  const member = getMemberById(state, memberId);
  if (!member) return null;
  const user = getUserById(state, member.userId);
  return { member, user };
}

export function applicationWithMember(state: AppState, app: MembershipApplication) {
  const user = getUserById(state, app.userId);
  const member = getMemberByUserId(state, app.userId);
  const reviewer = app.reviewedBy ? getUserById(state, app.reviewedBy) : undefined;
  const approver = app.approvedBy ? getUserById(state, app.approvedBy) : undefined;
  return { app, user, member, reviewer, approver };
}

export function loanWithMember(state: AppState, loan: Loan) {
  const member = getMemberById(state, loan.memberId);
  const user = member ? getUserById(state, member.userId) : undefined;
  const processor = loan.processedBy ? getUserById(state, loan.processedBy) : undefined;
  const recommender = loan.recommendedBy ? getUserById(state, loan.recommendedBy) : undefined;
  const approver = loan.approvedBy ? getUserById(state, loan.approvedBy) : undefined;
  const totalPaid = state.loanRepayments
    .filter((r) => r.loanId === loan.id)
    .reduce((sum, r) => sum + r.amount, 0);
  return { loan, member, user, processor, recommender, approver, totalPaid };
}

export function transactionWithMember(state: AppState, txn: Transaction) {
  const linked = memberWithUser(state, txn.memberId);
  const recordedBy = txn.recordedBy ? getUserById(state, txn.recordedBy) : undefined;
  const approvedBy = txn.approvedBy ? getUserById(state, txn.approvedBy) : undefined;
  return { txn, ...linked, recordedBy, approvedBy };
}

export function getPendingCounts(state: AppState) {
  return {
    applications: state.membershipApplications.filter((a) => ['pending', 'under_review'].includes(a.status)).length,
    loans: state.loans.filter((l) => ['pending', 'under_review', 'recommended'].includes(l.status)).length,
    transactions: state.transactions.filter((t) => t.status === 'pending').length,
  };
}

export function getSystemStats(state: AppState) {
  const activeMembers = state.members.filter((m) => m.status === 'active').length;
  const totalSavings = state.members.reduce((s, m) => s + m.savingsBalance, 0);
  const totalShare = state.members.reduce((s, m) => s + m.shareCapital, 0);
  const loanPortfolio = state.loans
    .filter((l) => ['active', 'disbursed'].includes(l.status))
    .reduce((s, l) => s + l.balance, 0);
  const completedTxnVolume = state.transactions
    .filter((t) => t.status === 'completed')
    .reduce((s, t) => s + t.amount, 0);
  return { activeMembers, totalSavings, totalShare, loanPortfolio, completedTxnVolume };
}

export function getMemberTransactions(state: AppState, memberId: number) {
  return state.transactions.filter((t) => t.memberId === memberId);
}

export function getMemberLoans(state: AppState, memberId: number) {
  return state.loans.filter((l) => l.memberId === memberId);
}

export function getActiveMembers(state: AppState) {
  return state.members
    .filter((m) => m.status === 'active')
    .map((m) => ({ member: m, user: getUserById(state, m.userId)! }))
    .filter((x) => x.user);
}

export function getApprovedLoans(state: AppState) {
  return state.loans.filter((l) => l.status === 'approved');
}
