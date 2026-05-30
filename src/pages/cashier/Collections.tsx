import { List, DollarSign } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney, todayISO } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Collections() {
  const { state, getUser: getUserFn, getMember: getMemberFn } = useData();

  const today = todayISO();
  const todayTxns = state.transactions.filter((t) => t.createdAt.startsWith(today));
  const totalToday = todayTxns.reduce((s, t) => s + t.amount, 0);

  return (
    <AppLayout role="cashier" title="Daily Collections">
      <StatsGrid>
        <StatCard label="Transactions Today" value={todayTxns.length} icon={List} color="primary" />
        <StatCard label="Total Collected" value={formatMoney(totalToday)} icon={DollarSign} color="success" />
      </StatsGrid>

      <PageCard title="Today's Collection Log">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Ref</th><th>Member</th><th>Type</th><th>Amount</th><th>Status</th><th>Time</th></tr></thead>
            <tbody>
              {todayTxns.map((t) => {
                const member = getMemberFn(t.memberId);
                const memberUser = member ? getUserFn(member.userId) : undefined;
                return (
                  <tr key={t.id}>
                    <td>{t.referenceNumber}</td>
                    <td>{memberUser?.fullName}</td>
                    <td>{typeLabel(t.type)}</td>
                    <td>{formatMoney(t.amount)}</td>
                    <td><StatusBadge status={t.status} /></td>
                    <td>{new Date(t.createdAt).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })}</td>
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
