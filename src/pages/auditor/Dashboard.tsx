import { Link } from 'react-router-dom';
import { List, FileText, Clock, AlertCircle } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { todayISO } from '@/lib/utils';

export default function Dashboard() {
  const { state } = useData();

  const today = todayISO();
  const stats = {
    logsToday: state.auditLogs.filter((l) => l.createdAt.startsWith(today)).length,
    totalLogs: state.auditLogs.length,
    pendingTxn: state.transactions.filter((t) => t.status === 'pending').length,
    overdue: 0,
  };

  return (
    <AppLayout role="auditor" title="Auditor Dashboard">
      <StatsGrid>
        <StatCard label="Logs Today" value={stats.logsToday} icon={List} color="primary" />
        <StatCard label="Total Audit Logs" value={stats.totalLogs} icon={FileText} color="info" />
        <StatCard label="Pending Transactions" value={stats.pendingTxn} icon={Clock} color="warning" />
        <StatCard label="Open Overdue" value={stats.overdue} icon={AlertCircle} color="danger" />
      </StatsGrid>

      <PageCard title="Quick Actions">
        <div className="action-row">
          <Link to="/auditor/audit-records" className="btn-primary">Audit Records</Link>
          <Link to="/auditor/transactions" className="btn-outline">Review Transactions</Link>
          <Link to="/auditor/compliance" className="btn-outline">Compliance</Link>
          <Link to="/auditor/logs" className="btn-outline">System Logs</Link>
        </div>
      </PageCard>
    </AppLayout>
  );
}
