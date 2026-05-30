import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDateTime } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Receipts() {
  const { state, getUser, getMember } = useData();
  const user = useSessionUser();

  const receipts = state.transactions
    .filter((t) => t.recordedBy === user?.id)
    .slice(0, 30);

  return (
    <AppLayout role="cashier" title="Receipts">
      <PageCard title="Issued Receipts">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Reference</th><th>Member</th><th>Type</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {receipts.map((r) => {
                const member = getMember(r.memberId);
                const memberUser = member ? getUser(member.userId) : undefined;
                return (
                  <tr key={r.id}>
                    <td><strong>{r.referenceNumber}</strong></td>
                    <td>{memberUser?.fullName}<br /><small>{member?.memberNumber}</small></td>
                    <td>{typeLabel(r.type)}</td>
                    <td>{formatMoney(r.amount)}</td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>{formatDateTime(r.createdAt)}</td>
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
