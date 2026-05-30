import { Link } from 'react-router-dom';
import { Users, ClipboardList, FileText, Repeat, DollarSign, TrendingUp } from 'lucide-react';
import { AppLayout, PageCard, WorkflowSteps } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney, formatDateTime } from '@/lib/utils';

export default function Dashboard() {
  const { state, getUser, pendingCounts } = useData();
  const counts = pendingCounts();

  const stats = {
    members: state.members.filter((m) => m.status === 'active').length,
    totalSavings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
    loanPortfolio: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
  };

  const recentActivity = state.auditLogs.slice(0, 6);

  return (
    <AppLayout role="cooperative_manager" title="Manager Dashboard">
      <WorkflowSteps
        steps={['Member Applies', 'Officer Reviews', 'Manager Approves', 'Cashier Processes', 'Accountant Records']}
        activeIndex={2}
      />

      <StatsGrid>
        <StatCard label="Active Members" value={stats.members} icon={Users} color="primary" />
        <StatCard label="Pending Applications" value={counts.applications} icon={ClipboardList} color="warning" />
        <StatCard label="Loans Awaiting Approval" value={counts.loans} icon={FileText} color="danger" />
        <StatCard label="Pending Transactions" value={counts.transactions} icon={Repeat} color="info" />
        <StatCard label="Total Savings" value={formatMoney(stats.totalSavings)} icon={DollarSign} color="success" />
        <StatCard label="Loan Portfolio" value={formatMoney(stats.loanPortfolio)} icon={TrendingUp} color="accent" />
      </StatsGrid>

      <div className="page-grid-2">
        <PageCard title="Quick Actions">
          <div className="action-row">
            <Link to="/cooperative-manager/applications" className="btn-primary">Review Applications</Link>
            <Link to="/cooperative-manager/loans-savings" className="btn-warning">Approve Loans</Link>
            <Link to="/cooperative-manager/transactions" className="btn-outline bg-sky-50 text-sky-700 border-sky-200">Approve Transactions</Link>
            <Link to="/cooperative-manager/activities" className="btn-outline">Manage Activities</Link>
          </div>
        </PageCard>
        <PageCard title="Recent Activity">
          <ul className="space-y-3">
            {recentActivity.map((a) => (
              <li key={a.id} className="border-l-2 border-coop/30 pl-3">
                <strong>{getUser(a.userId ?? 0)?.fullName ?? 'System'}</strong> — {a.action}
                <br /><time className="text-xs text-slate-400">{formatDateTime(a.createdAt)}</time>
              </li>
            ))}
          </ul>
        </PageCard>
      </div>
    </AppLayout>
  );
}
