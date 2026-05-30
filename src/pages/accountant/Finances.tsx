import { DollarSign, PieChart, FileText, TrendingUp } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Finances() {
  const { state, getUser: getUserFn, getMember: getMemberFn } = useData();

  const assets = {
    cashSavings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
    shareCapital: state.members.reduce((s, m) => s + m.shareCapital, 0),
    loansReceivable: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).reduce((s, l) => s + l.balance, 0),
  };
  const total = assets.cashSavings + assets.shareCapital + assets.loansReceivable;

  const recentTxn = state.transactions.filter((t) => t.status === 'completed').slice(0, 15);

  return (
    <AppLayout role="accountant" title="Cooperative Finances">
      <StatsGrid>
        <StatCard label="Cash & Savings" value={formatMoney(assets.cashSavings)} icon={DollarSign} color="success" />
        <StatCard label="Share Capital" value={formatMoney(assets.shareCapital)} icon={PieChart} color="primary" />
        <StatCard label="Loans Receivable" value={formatMoney(assets.loansReceivable)} icon={FileText} color="warning" />
        <StatCard label="Total Assets" value={formatMoney(total)} icon={TrendingUp} color="accent" />
      </StatsGrid>

      <PageCard title="Recent Completed Transactions">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Ref</th><th>Member</th><th>Type</th><th>Amount</th><th>Date</th></tr></thead>
            <tbody>
              {recentTxn.map((t) => {
                const member = getMemberFn(t.memberId);
                const memberUser = member ? getUserFn(member.userId) : undefined;
                return (
                  <tr key={t.id}>
                    <td>{t.referenceNumber}</td>
                    <td>{memberUser?.fullName}</td>
                    <td>{typeLabel(t.type)}</td>
                    <td>{formatMoney(t.amount)}</td>
                    <td>{formatDate(t.createdAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
