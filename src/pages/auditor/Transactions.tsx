import { useSearchParams } from 'react-router-dom';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Transactions() {
  const { state, getUser, getMember } = useData();
  const [params, setParams] = useSearchParams();
  const filter = params.get('status') ?? '';

  const transactions = state.transactions
    .filter((t) => !filter || t.status === filter)
    .slice(0, 50);

  const setFilter = (status: string) => {
    if (status) params.set('status', status);
    else params.delete('status');
    setParams(params);
  };

  return (
    <AppLayout role="auditor" title="Review Transactions">
      <PageCard
        title="All Transactions"
        action={
          <div className="flex flex-wrap gap-1">
            <button type="button" onClick={() => setFilter('')} className="btn-outline btn-sm">All</button>
            <button type="button" onClick={() => setFilter('pending')} className="btn-warning btn-sm">Pending</button>
            <button type="button" onClick={() => setFilter('completed')} className="btn-success btn-sm">Completed</button>
            <button type="button" onClick={() => setFilter('rejected')} className="btn-danger btn-sm">Rejected</button>
          </div>
        }
      >
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Ref</th><th>Member</th><th>Type</th><th>Amount</th><th>Recorded By</th><th>Approved By</th><th>Status</th></tr>
            </thead>
            <tbody>
              {transactions.map((t) => {
                const member = getMember(t.memberId);
                const memberUser = member ? getUser(member.userId) : undefined;
                const recorder = t.recordedBy ? getUser(t.recordedBy) : undefined;
                const approver = t.approvedBy ? getUser(t.approvedBy) : undefined;
                return (
                  <tr key={t.id}>
                    <td>{t.referenceNumber}</td>
                    <td>{memberUser?.fullName}</td>
                    <td>{typeLabel(t.type)}</td>
                    <td>{formatMoney(t.amount)}</td>
                    <td>{recorder?.fullName ?? '—'}</td>
                    <td>{approver?.fullName ?? '—'}</td>
                    <td><StatusBadge status={t.status} /></td>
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
