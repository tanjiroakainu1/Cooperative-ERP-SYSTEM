import { Users, DollarSign, PieChart, FileText, TrendingUp } from 'lucide-react';
import { AppLayout } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Reports() {
  const { state } = useData();

  const report = {
    members: state.members.filter((m) => m.status === 'active').length,
    savings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
    share: state.members.reduce((s, m) => s + m.shareCapital, 0),
    loans: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
    repayments: state.loanRepayments.reduce((s, r) => s + r.amount, 0),
  };

  return (
    <AppLayout role="accountant" title="Accounting Reports">
      <StatsGrid>
        <StatCard label="Active Members" value={report.members} icon={Users} color="primary" />
        <StatCard label="Total Savings" value={formatMoney(report.savings)} icon={DollarSign} color="success" />
        <StatCard label="Share Capital" value={formatMoney(report.share)} icon={PieChart} color="info" />
        <StatCard label="Loan Portfolio" value={formatMoney(report.loans)} icon={FileText} color="warning" />
        <StatCard label="Repayments Collected" value={formatMoney(report.repayments)} icon={TrendingUp} color="accent" />
      </StatsGrid>
    </AppLayout>
  );
}
