import { Link } from 'react-router-dom';
import { Users, UserCheck, Map, FileText, ClipboardList, DollarSign } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney, formatDateTime } from '@/lib/utils';

export default function Dashboard() {
  const { state, getUser, getSetting, getSystemStats, pendingCounts } = useData();

  const stats = getSystemStats();
  const pending = pendingCounts();

  const recentLogs = state.auditLogs.slice(0, 8);

  return (
    <AppLayout role="super_admin" title="Dashboard">
      <StatsGrid>
        <StatCard label="Total Users" value={state.users.length} icon={Users} color="primary" />
        <StatCard label="Active Members" value={stats.activeMembers} icon={UserCheck} color="success" />
        <StatCard label="Active Branches" value={state.branches.filter((b) => b.status === 'active').length} icon={Map} color="info" />
        <StatCard label="Loan Portfolio" value={formatMoney(stats.loanPortfolio)} icon={FileText} color="warning" />
        <StatCard label="Pending Applications" value={pending.applications} icon={ClipboardList} color="danger" />
        <StatCard label="Total Savings" value={formatMoney(stats.totalSavings)} icon={DollarSign} color="accent" />
      </StatsGrid>

      <div className="page-grid-2">
        <PageCard title="System Overview">
          <p><strong>Cooperative:</strong> {getSetting('cooperative_name')}</p>
          <p><strong>Default Interest Rate:</strong> {getSetting('interest_rate_default')}%</p>
          <p><strong>Min Share Capital:</strong> {formatMoney(parseFloat(getSetting('min_share_capital', '1000')))}</p>
          <div className="mt-4 action-row">
            <Link to="/super-admin/users" className="btn-primary btn-sm">Manage Users</Link>
            <Link to="/super-admin/settings" className="btn-outline btn-sm">Settings</Link>
            <Link to="/super-admin/backup" className="btn-outline btn-sm">Backup</Link>
          </div>
        </PageCard>
        <PageCard title="Recent System Activity">
          <ul className="space-y-4">
            {recentLogs.map((log) => (
              <li key={log.id} className="border-l-2 border-coop/30 pl-4">
                <strong>{getUser(log.userId ?? 0)?.fullName ?? 'System'}</strong> — {log.action}
                <br /><small className="text-slate-500">{log.details}</small>
                <br /><time className="text-xs text-slate-400">{formatDateTime(log.createdAt)}</time>
              </li>
            ))}
          </ul>
        </PageCard>
      </div>
    </AppLayout>
  );
}
