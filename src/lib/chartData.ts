import type { AppState, SessionUser, UserRole } from '@/types';
import { ROLES } from '@/lib/constants';
import { candyColor } from '@/lib/chartTheme';

export interface ChartPoint {
  name: string;
  value: number;
  fill?: string;
}

export interface RoleChartConfig {
  id: string;
  title: string;
  subtitle: string;
  type: 'bar' | 'pie' | 'area' | 'line' | 'radial';
  data: ChartPoint[];
}

function withColors(data: ChartPoint[]): ChartPoint[] {
  return data.map((d, i) => ({ ...d, fill: d.fill ?? candyColor(i) }));
}

function countByStatus<T extends { status: string }>(items: T[], labels?: Record<string, string>): ChartPoint[] {
  const counts: Record<string, number> = {};
  items.forEach((item) => {
    counts[item.status] = (counts[item.status] ?? 0) + 1;
  });
  return withColors(
    Object.entries(counts).map(([status, value]) => ({
      name: labels?.[status] ?? status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      value,
    })),
  );
}

function sumByType(state: AppState): ChartPoint[] {
  const types: Record<string, number> = {};
  state.transactions.forEach((t) => {
    const label = t.type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    types[label] = (types[label] ?? 0) + t.amount;
  });
  return withColors(Object.entries(types).map(([name, value]) => ({ name, value })));
}

function usersByRole(state: AppState): ChartPoint[] {
  const counts: Record<string, number> = {};
  state.users.forEach((u) => {
    const label = ROLES[u.role]?.label ?? u.role;
    counts[label] = (counts[label] ?? 0) + 1;
  });
  return withColors(Object.entries(counts).map(([name, value]) => ({ name, value })));
}

function repaymentTrend(state: AppState): ChartPoint[] {
  const months: Record<string, number> = {};
  state.loanRepayments.forEach((r) => {
    const key = r.paymentDate.slice(0, 7);
    months[key] = (months[key] ?? 0) + r.amount;
  });
  return withColors(
    Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([name, value]) => ({ name, value })),
  );
}

function auditTrend(state: AppState): ChartPoint[] {
  const months: Record<string, number> = {};
  state.auditLogs.forEach((log) => {
    const key = log.createdAt.slice(0, 7);
    months[key] = (months[key] ?? 0) + 1;
  });
  return withColors(
    Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([name, value]) => ({ name, value })),
  );
}

function budgetChart(state: AppState): ChartPoint[] {
  return withColors(
    state.budgets.map((b) => ({
      name: b.category,
      value: Math.round((b.spent / Math.max(b.allocated, 1)) * 100),
    })),
  );
}

function memberFinanceChart(memberId: number, state: AppState): ChartPoint[] {
  const member = state.members.find((m) => m.id === memberId);
  if (!member) return withColors([{ name: 'No Data', value: 0 }]);
  const loanBal = state.loans
    .filter((l) => l.memberId === memberId && ['active', 'disbursed'].includes(l.status))
    .reduce((s, l) => s + l.balance, 0);
  return withColors([
    { name: 'Savings', value: member.savingsBalance },
    { name: 'Share Capital', value: member.shareCapital },
    { name: 'Loan Balance', value: loanBal },
  ]);
}

function pendingPipeline(state: AppState): ChartPoint[] {
  return withColors([
    { name: 'Applications', value: state.membershipApplications.filter((a) => ['pending', 'under_review'].includes(a.status)).length },
    { name: 'Loans', value: state.loans.filter((l) => ['pending', 'under_review', 'recommended'].includes(l.status)).length },
    { name: 'Transactions', value: state.transactions.filter((t) => t.status === 'pending').length },
  ]);
}

function collectionsChart(state: AppState): ChartPoint[] {
  return withColors([
    { name: 'Deposits', value: state.transactions.filter((t) => t.type === 'deposit' && t.status === 'completed').reduce((s, t) => s + t.amount, 0) },
    { name: 'Withdrawals', value: state.transactions.filter((t) => t.type === 'withdrawal' && t.status === 'completed').reduce((s, t) => s + t.amount, 0) },
    { name: 'Loan Payments', value: state.loanRepayments.reduce((s, r) => s + r.amount, 0) },
    { name: 'Share Capital', value: state.transactions.filter((t) => t.type === 'share_capital' && t.status === 'completed').reduce((s, t) => s + t.amount, 0) },
  ]);
}

function savingsByMember(state: AppState): ChartPoint[] {
  return withColors(
    state.members
      .filter((m) => m.status === 'active')
      .slice(0, 6)
      .map((m) => {
        const user = state.users.find((u) => u.id === m.userId);
        return { name: user?.fullName.split(' ')[0] ?? m.memberNumber, value: m.savingsBalance };
      }),
  );
}

function activityStatusChart(state: AppState): ChartPoint[] {
  return countByStatus(state.activities);
}

function auditActionsChart(state: AppState): ChartPoint[] {
  const actions: Record<string, number> = {};
  state.auditLogs.forEach((log) => {
    const label = log.action.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    actions[label] = (actions[label] ?? 0) + 1;
  });
  return withColors(
    Object.entries(actions)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([name, value]) => ({ name, value })),
  );
}

function portfolioRadial(state: AppState): ChartPoint[] {
  const active = state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0);
  const paid = state.loans.filter((l) => l.status === 'paid').reduce((s, l) => s + l.amount, 0);
  const pending = state.loans.filter((l) => ['pending', 'under_review', 'recommended', 'approved'].includes(l.status)).reduce((s, l) => s + l.amount, 0);
  return withColors([
    { name: 'Active', value: active },
    { name: 'Paid Off', value: paid },
    { name: 'Pipeline', value: pending },
  ]);
}

export function buildRoleCharts(role: UserRole, state: AppState, user: SessionUser | null): RoleChartConfig[] {
  const commonFinancial = (): RoleChartConfig[] => [
    { id: 'collections', title: 'Cash Flow Mix', subtitle: 'Deposits, withdrawals & repayments', type: 'pie', data: collectionsChart(state) },
    { id: 'repayments', title: 'Repayment Trend', subtitle: 'Monthly collections', type: 'area', data: repaymentTrend(state) },
    { id: 'pipeline', title: 'Approval Pipeline', subtitle: 'Pending items', type: 'bar', data: pendingPipeline(state) },
  ];

  switch (role) {
    case 'super_admin':
      return [
        { id: 'users', title: 'Users by Role', subtitle: 'System access breakdown', type: 'pie', data: usersByRole(state) },
        { id: 'loans', title: 'Loan Status', subtitle: 'Portfolio health', type: 'bar', data: countByStatus(state.loans) },
        { id: 'audit', title: 'System Activity', subtitle: 'Audit log trend', type: 'line', data: auditTrend(state) },
        { id: 'portfolio', title: 'Portfolio Pulse', subtitle: 'Active vs paid vs pipeline', type: 'radial', data: portfolioRadial(state) },
      ];
    case 'cooperative_manager':
      return [
        ...commonFinancial(),
        { id: 'activities', title: 'Activity Status', subtitle: 'Cooperative events', type: 'pie', data: activityStatusChart(state) },
        { id: 'savings', title: 'Top Savers', subtitle: 'Active member savings', type: 'bar', data: savingsByMember(state) },
      ];
    case 'membership_officer':
      return [
        { id: 'members', title: 'Member Status', subtitle: 'Membership breakdown', type: 'pie', data: countByStatus(state.members) },
        { id: 'apps', title: 'Applications', subtitle: 'Review pipeline', type: 'bar', data: countByStatus(state.membershipApplications) },
        { id: 'savings', title: 'Member Savings', subtitle: 'Top active savers', type: 'area', data: savingsByMember(state) },
        { id: 'pipeline', title: 'Pending Queue', subtitle: 'Items needing action', type: 'radial', data: pendingPipeline(state) },
      ];
    case 'loan_officer':
      return [
        { id: 'loans', title: 'Loan Pipeline', subtitle: 'Status distribution', type: 'bar', data: countByStatus(state.loans) },
        { id: 'repayments', title: 'Repayment Wave', subtitle: 'Monthly inflow', type: 'area', data: repaymentTrend(state) },
        { id: 'portfolio', title: 'Portfolio Split', subtitle: 'Balance overview', type: 'radial', data: portfolioRadial(state) },
        { id: 'savings', title: 'Borrower Savings', subtitle: 'Linked member balances', type: 'line', data: savingsByMember(state) },
      ];
    case 'cashier':
      return [
        { id: 'txn-types', title: 'Transaction Volume', subtitle: 'By type (₱)', type: 'pie', data: sumByType(state) },
        { id: 'collections', title: 'Daily Collections', subtitle: 'Cash movement', type: 'bar', data: collectionsChart(state) },
        { id: 'pending', title: 'Pending Approvals', subtitle: 'Awaiting manager', type: 'radial', data: pendingPipeline(state) },
        { id: 'repayments', title: 'Loan Payments', subtitle: 'Repayment trend', type: 'line', data: repaymentTrend(state) },
      ];
    case 'accountant':
      return [
        { id: 'budgets', title: 'Budget Usage', subtitle: '% spent by category', type: 'bar', data: budgetChart(state) },
        { id: 'collections', title: 'Revenue Streams', subtitle: 'Financial inflows', type: 'pie', data: collectionsChart(state) },
        { id: 'txn', title: 'Transaction Mix', subtitle: 'Volume by type', type: 'area', data: sumByType(state) },
        { id: 'portfolio', title: 'Loan Book', subtitle: 'Portfolio segments', type: 'radial', data: portfolioRadial(state) },
      ];
    case 'auditor':
      return [
        { id: 'audit', title: 'Audit Activity', subtitle: 'Monthly log volume', type: 'area', data: auditTrend(state) },
        { id: 'actions', title: 'Top Actions', subtitle: 'Most logged events', type: 'bar', data: auditActionsChart(state) },
        { id: 'txn', title: 'Transaction Status', subtitle: 'Compliance view', type: 'pie', data: countByStatus(state.transactions) },
        { id: 'loans', title: 'Loan Compliance', subtitle: 'Status overview', type: 'radial', data: countByStatus(state.loans) },
      ];
    case 'member':
      return [
        {
          id: 'my-finance',
          title: 'My Finances',
          subtitle: user?.member ? 'Personal balances' : 'Your account',
          type: 'pie',
          data: user?.member ? memberFinanceChart(user.member.id, state) : withColors([{ name: 'Savings', value: 0 }]),
        },
        {
          id: 'my-txn',
          title: 'My Transactions',
          subtitle: 'Activity by type',
          type: 'bar',
          data: user?.member
            ? withColors(
                Object.entries(
                  state.transactions
                    .filter((t) => t.memberId === user.member!.id)
                    .reduce<Record<string, number>>((acc, t) => {
                      const label = t.type.replace(/_/g, ' ');
                      acc[label] = (acc[label] ?? 0) + 1;
                      return acc;
                    }, {}),
                ).map(([name, value]) => ({ name: name.replace(/\b\w/g, (c) => c.toUpperCase()), value })),
              )
            : withColors([{ name: 'None', value: 0 }]),
        },
        {
          id: 'my-loans',
          title: 'My Loan Status',
          subtitle: 'Application pipeline',
          type: 'radial',
          data: user?.member ? countByStatus(state.loans.filter((l) => l.memberId === user.member!.id)) : withColors([{ name: 'No Loans', value: 1 }]),
        },
        { id: 'announce', title: 'Coop Pulse', subtitle: 'System activity', type: 'line', data: auditTrend(state) },
      ];
    default:
      return commonFinancial();
  }
}
