import { Link } from 'react-router-dom';
import { DollarSign, PieChart, FileText, TrendingUp } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Dashboard() {
  const { state } = useData();

  const stats = {
    savings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
    share: state.members.reduce((s, m) => s + m.shareCapital, 0),
    loansOut: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
    completedTxn: state.transactions.filter((t) => t.status === 'completed').reduce((s, t) => s + t.amount, 0),
  };

  return (
    <AppLayout role="accountant" title="Accountant Dashboard">
      <StatsGrid>
        <StatCard label="Total Savings" value={formatMoney(stats.savings)} icon={DollarSign} color="success" />
        <StatCard label="Share Capital" value={formatMoney(stats.share)} icon={PieChart} color="primary" />
        <StatCard label="Loans Outstanding" value={formatMoney(stats.loansOut)} icon={FileText} color="warning" />
        <StatCard label="Transaction Volume" value={formatMoney(stats.completedTxn)} icon={TrendingUp} color="info" />
      </StatsGrid>

      <PageCard title="Quick Links">
        <div className="action-row">
          <Link to="/accountant/finances" className="btn-primary">Finances</Link>
          <Link to="/accountant/statements" className="btn-outline">Statements</Link>
          <Link to="/accountant/budgets" className="btn-outline">Budgets</Link>
        </div>
      </PageCard>
    </AppLayout>
  );
}
