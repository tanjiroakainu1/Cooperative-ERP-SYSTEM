import { FormEvent, useState } from 'react';
import { AppLayout, PageCard, EmptyState } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';

export default function Applications() {
  const { state, approveMembership, getUser, getMemberByUserId } = useData();
  const user = useSessionUser();
  const [notes, setNotes] = useState<Record<number, string>>({});

  const apps = state.membershipApplications.filter((a) => ['under_review', 'pending'].includes(a.status));

  const handleAction = (appId: number, approved: boolean) => {
    if (!user) return;
    approveMembership(appId, user.id, approved, notes[appId] ?? '');
  };

  return (
    <AppLayout role="cooperative_manager" title="Member Applications">
      <PageCard
        title="Applications Awaiting Manager Approval"
        action={<span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">{apps.length} pending</span>}
      >
        {apps.length === 0 ? (
          <EmptyState message="No applications pending your approval." />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Member #</th><th>Name</th><th>Contact</th><th>Reviewed By</th><th>Requirements</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {apps.map((a) => {
                  const u = getUser(a.userId);
                  const m = getMemberByUserId(a.userId);
                  const reviewer = a.reviewedBy ? getUser(a.reviewedBy) : undefined;
                  return (
                    <tr key={a.id}>
                      <td>{m?.memberNumber ?? '—'}</td>
                      <td>{u?.fullName}<br /><small className="text-slate-500">{u?.email}</small></td>
                      <td><small>{u?.phone}</small></td>
                      <td>{reviewer?.fullName ?? '—'}</td>
                      <td><StatusBadge status={a.requirementsMet ? 'approved' : 'pending'} /></td>
                      <td><StatusBadge status={a.status} /></td>
                      <td>
                        <div className="flex flex-wrap items-center gap-1">
                          <input
                            placeholder="Notes"
                            className="form-input w-28 py-1 text-xs"
                            value={notes[a.id] ?? ''}
                            onChange={(e) => setNotes({ ...notes, [a.id]: e.target.value })}
                          />
                          <button type="button" onClick={() => handleAction(a.id, true)} className="btn-success btn-sm">Approve</button>
                          <button type="button" onClick={() => handleAction(a.id, false)} className="btn-danger btn-sm">Reject</button>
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
