import { DollarSign, PieChart } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Statements() {
  const { getMemberTransactions, getMemberLoans } = useData();
  const user = useSessionUser();
  const member = user?.member;

  const history = member
    ? getMemberTransactions(member.id).filter((t) => t.status === 'completed')
    : [];
  const loanHistory = member ? getMemberLoans(member.id) : [];

  return (
    <AppLayout role="member" title="Account Statement">
      <PageCard
        title={`Account Statement — ${member?.memberNumber ?? ''}`}
        action={<button type="button" onClick={() => window.print()} className="btn-outline btn-sm">Print / Download</button>}
      >
        <StatsGrid>
          <StatCard label="Savings" value={formatMoney(member?.savingsBalance ?? 0)} icon={DollarSign} color="success" />
          <StatCard label="Share Capital" value={formatMoney(member?.shareCapital ?? 0)} icon={PieChart} color="primary" />
        </StatsGrid>

        <h4 className="mb-3 mt-6 font-semibold text-coop-dark">Transaction History</h4>
        <div className="table-wrap mb-6">
          <table className="data-table">
            <thead><tr><th>Date</th><th>Ref</th><th>Type</th><th>Amount</th></tr></thead>
            <tbody>
              {history.map((t) => (
                <tr key={t.id}>
                  <td>{formatDate(t.createdAt)}</td>
                  <td>{t.referenceNumber}</td>
                  <td>{typeLabel(t.type)}</td>
                  <td>{formatMoney(t.amount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h4 className="mb-3 font-semibold text-coop-dark">Loan History</h4>
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Date</th><th>Amount</th><th>Balance</th><th>Status</th></tr></thead>
            <tbody>
              {loanHistory.map((l) => (
                <tr key={l.id}>
                  <td>{formatDate(l.createdAt)}</td>
                  <td>{formatMoney(l.amount)}</td>
                  <td>{formatMoney(l.balance)}</td>
                  <td><StatusBadge status={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
