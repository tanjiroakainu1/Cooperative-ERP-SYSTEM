import { AppLayout, PageCard, EmptyState } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Transactions() {
  const { state, approveTxn, getUser, getMember } = useData();
  const user = useSessionUser();

  const pending = state.transactions.filter((t) => t.status === 'pending');

  const handleAction = (txnId: number, approved: boolean) => {
    if (!user) return;
    approveTxn(txnId, approved, user.id);
  };

  return (
    <AppLayout role="cooperative_manager" title="Approve Transactions">
      <PageCard
        title="Pending Transactions"
        action={<span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">{pending.length}</span>}
      >
        {pending.length === 0 ? (
          <EmptyState message="All transactions have been processed." />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Ref #</th><th>Member</th><th>Type</th><th>Amount</th><th>Description</th><th>Recorded By</th><th>Action</th></tr>
              </thead>
              <tbody>
                {pending.map((t) => {
                  const member = getMember(t.memberId);
                  const memberUser = member ? getUser(member.userId) : undefined;
                  const recorder = t.recordedBy ? getUser(t.recordedBy) : undefined;
                  return (
                    <tr key={t.id}>
                      <td>{t.referenceNumber}</td>
                      <td>{memberUser?.fullName}</td>
                      <td>{typeLabel(t.type)}</td>
                      <td>{formatMoney(t.amount)}</td>
                      <td>{t.description}</td>
                      <td>{recorder?.fullName ?? '—'}</td>
                      <td>
                        <div className="flex gap-1">
                          <button type="button" onClick={() => handleAction(t.id, true)} className="btn-success btn-sm">Approve</button>
                          <button type="button" onClick={() => handleAction(t.id, false)} className="btn-danger btn-sm">Reject</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </PageCard>
    </AppLayout>
  );
}
