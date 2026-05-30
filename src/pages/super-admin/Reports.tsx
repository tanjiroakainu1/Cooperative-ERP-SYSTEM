import { Users, DollarSign, PieChart, FileText, AlertCircle, Repeat } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';
import { ROLES } from '@/lib/constants';
import type { UserRole } from '@/types';
import { todayISO } from '@/lib/utils';

export default function Reports() {
  const { state, getUser, getMember } = useData();

  const report = {
    totalMembers: state.members.filter((m) => m.status === 'active').length,
    totalSavings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
    totalShare: state.members.reduce((s, m) => s + m.shareCapital, 0),
    totalLoans: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.amount, 0),
    transactionsToday: state.transactions.filter((t) => t.createdAt.startsWith(todayISO())).length,
  };

  const byRole = (Object.keys(ROLES) as UserRole[]).map((role) => ({
    role,
    count: state.users.filter((u) => u.role === role).length,
  })).filter((r) => r.count > 0);

  const recentLoans = state.loans.slice(0, 10);

  return (
    <AppLayout role="super_admin" title="System Reports">
      <StatsGrid>
        <StatCard label="Active Members" value={report.totalMembers} icon={Users} color="primary" />
        <StatCard label="Total Savings" value={formatMoney(report.totalSavings)} icon={DollarSign} color="success" />
        <StatCard label="Share Capital" value={formatMoney(report.totalShare)} icon={PieChart} color="info" />
        <StatCard label="Outstanding Loans" value={formatMoney(report.totalLoans)} icon={FileText} color="warning" />
        <StatCard label="Overdue Accounts" value={0} icon={AlertCircle} color="danger" />
        <StatCard label="Transactions Today" value={report.transactionsToday} icon={Repeat} color="accent" />
      </StatsGrid>

      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Users by Role">
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                {byRole.map(({ role, count }) => (
                  <tr key={role}><td>{ROLES[role].label}</td><td><strong>{count}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageCard>
        <PageCard title="Recent Loans">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Member</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {recentLoans.map((l) => {
                  const member = getMember(l.memberId);
                  const user = member ? getUser(member.userId) : undefined;
                  return (
                    <tr key={l.id}>
                      <td>{user?.fullName ?? '—'}</td>
                      <td>{formatMoney(l.amount)}</td>
                      <td><StatusBadge status={l.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </PageCard>
      </div>
    </AppLayout>
  );
}
