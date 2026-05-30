import { Link } from 'react-router-dom';
import { FileText, TrendingUp, DollarSign, AlertCircle } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Dashboard() {
  const { state } = useData();

  const stats = {
    pending: state.loans.filter((l) => ['pending', 'under_review'].includes(l.status)).length,
    active: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).length,
    portfolio: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
    overdue: 0,
  };

  return (
    <AppLayout role="loan_officer" title="Loan Officer Dashboard">
      <StatsGrid>
        <StatCard label="Pending Applications" value={stats.pending} icon={FileText} color="warning" />
        <StatCard label="Active Loans" value={stats.active} icon={TrendingUp} color="primary" />
        <StatCard label="Portfolio Balance" value={formatMoney(stats.portfolio)} icon={DollarSign} color="success" />
        <StatCard label="Overdue Accounts" value={stats.overdue} icon={AlertCircle} color="danger" />
      </StatsGrid>

      <PageCard title="Loan Workflow">
        <div className="action-row">
          <Link to="/loan-officer/applications" className="btn-primary">Process Applications</Link>
          <Link to="/loan-officer/repayments" className="btn-success">Monitor Repayments</Link>
          <Link to="/loan-officer/balances" className="btn-outline">View Balances</Link>
        </div>
      </PageCard>
    </AppLayout>
  );
}
