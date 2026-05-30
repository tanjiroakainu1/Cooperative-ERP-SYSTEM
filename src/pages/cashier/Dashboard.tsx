import { Link } from 'react-router-dom';
import { Repeat, DollarSign, Clock, FileText } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, todayISO } from '@/lib/utils';

export default function Dashboard() {
  const { state } = useData();
  const user = useSessionUser();

  const today = todayISO();
  const myToday = state.transactions.filter((t) => t.createdAt.startsWith(today) && t.recordedBy === user?.id);
  const todayCompleted = state.transactions.filter((t) => t.createdAt.startsWith(today) && t.status === 'completed');

  const stats = {
    todayTxn: myToday.length,
    todayAmount: todayCompleted.reduce((s, t) => s + t.amount, 0),
    pending: state.transactions.filter((t) => t.status === 'pending').length,
    approvedLoans: state.loans.filter((l) => l.status === 'approved').length,
  };

  return (
    <AppLayout role="cashier" title="Cashier Dashboard">
      <StatsGrid>
        <StatCard label="My Transactions Today" value={stats.todayTxn} icon={Repeat} color="primary" />
        <StatCard label="Collections Today" value={formatMoney(stats.todayAmount)} icon={DollarSign} color="success" />
        <StatCard label="Pending Approval" value={stats.pending} icon={Clock} color="warning" />
        <StatCard label="Loans to Disburse" value={stats.approvedLoans} icon={FileText} color="info" />
      </StatsGrid>

      <PageCard title="Quick Actions">
        <div className="action-row">
          <Link to="/cashier/payments" className="btn-primary">Receive Payments</Link>
          <Link to="/cashier/deposits" className="btn-success">Deposits</Link>
          <Link to="/cashier/withdrawals" className="btn-warning">Withdrawals</Link>
          <Link to="/cashier/receipts" className="btn-outline">View Receipts</Link>
        </div>
      </PageCard>
    </AppLayout>
  );
}
