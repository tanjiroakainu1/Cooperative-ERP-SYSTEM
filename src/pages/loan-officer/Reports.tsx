import { TrendingUp, DollarSign, FileText, AlertCircle } from 'lucide-react';
import { AppLayout } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Reports() {
  const { state } = useData();

  const summary = {
    disbursed: state.loans.filter((l) => ['active', 'disbursed', 'paid'].includes(l.status)).reduce((s, l) => s + l.amount, 0),
    collected: state.loanRepayments.reduce((s, r) => s + r.amount, 0),
    outstanding: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
    defaulted: state.loans.filter((l) => l.status === 'defaulted').length,
  };

  return (
    <AppLayout role="loan_officer" title="Loan Reports">
      <StatsGrid>
        <StatCard label="Total Disbursed" value={formatMoney(summary.disbursed)} icon={TrendingUp} color="primary" />
        <StatCard label="Total Collected" value={formatMoney(summary.collected)} icon={DollarSign} color="success" />
        <StatCard label="Outstanding" value={formatMoney(summary.outstanding)} icon={FileText} color="warning" />
        <StatCard label="Defaulted" value={summary.defaulted} icon={AlertCircle} color="danger" />
      </StatsGrid>
    </AppLayout>
  );
}
