import { DollarSign, AlertCircle } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

export default function Savings() {
  const { getSetting, getMemberTransactions } = useData();
  const user = useSessionUser();
  const member = user?.member;

  const history = member
    ? getMemberTransactions(member.id).filter((t) => t.type === 'deposit')
    : [];

  return (
    <AppLayout role="member" title="Savings Account">
      <StatsGrid>
        <StatCard label="Current Balance" value={formatMoney(member?.savingsBalance ?? 0)} icon={DollarSign} color="success" />
        <StatCard label="Min Required" value={formatMoney(parseFloat(getSetting('min_savings', '500')))} icon={AlertCircle} color="info" />
      </StatsGrid>

      <PageCard title="Deposit History">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Reference</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.id}>
                  <td>{h.referenceNumber}</td>
                  <td>{formatMoney(h.amount)}</td>
                  <td><StatusBadge status={h.status} /></td>
                  <td>{formatDate(h.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
