import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Transactions() {
  const { getMemberTransactions } = useData();
  const user = useSessionUser();
  const member = user?.member;

  const history = member ? getMemberTransactions(member.id).slice(0, 30) : [];

  return (
    <AppLayout role="member" title="Transaction History">
      <PageCard title="My Transactions">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Reference</th><th>Type</th><th>Amount</th><th>Description</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {history.map((t) => (
                <tr key={t.id}>
                  <td>{t.referenceNumber}</td>
                  <td>{typeLabel(t.type)}</td>
                  <td>{formatMoney(t.amount)}</td>
                  <td>{t.description}</td>
                  <td><StatusBadge status={t.status} /></td>
                  <td>{formatDate(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
