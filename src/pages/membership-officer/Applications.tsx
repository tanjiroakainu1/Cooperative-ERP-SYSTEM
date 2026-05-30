import { FormEvent } from 'react';
import { AppLayout, PageCard, EmptyState, WorkflowSteps } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';

export default function Applications() {
  const { state, reviewApplication, getUser, getMemberByUserId } = useData();

  const user = useSessionUser();

  const apps = state.membershipApplications.filter((a) => ['pending', 'under_review'].includes(a.status));

  const handleSubmit = (e: FormEvent<HTMLFormElement>, appId: number) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    reviewApplication(appId, user.id, fd.get('requirementsMet') === 'on', String(fd.get('notes') ?? ''));
  };

  return (
    <AppLayout role="membership_officer" title="Membership Applications">
      <WorkflowSteps steps={['Member Registers', 'Officer Verifies', 'Manager Approves', 'Member Active']} activeIndex={1} />

      <PageCard
        title="Process Applications"
        action={<span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">{apps.length}</span>}
      >
        {apps.length === 0 ? (
          <EmptyState message="No pending applications." />
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr><th>Member #</th><th>Name</th><th>Details</th><th>Status</th><th>Verify & Forward</th></tr>
              </thead>
              <tbody>
                {apps.map((a) => {
                  const u = getUser(a.userId);
                  const m = getMemberByUserId(a.userId);
                  return (
                    <tr key={a.id}>
                      <td>{m?.memberNumber}</td>
                      <td>{u?.fullName}<br /><small className="text-slate-500">{u?.email}</small></td>
                      <td>{m?.occupation}<br /><small>{m?.address}</small></td>
                      <td><StatusBadge status={a.status} /></td>
                      <td>
                        <form onSubmit={(e) => handleSubmit(e, a.id)} className="space-y-1">
                          <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" name="requirementsMet" /> Requirements Met
                          </label>
                          <input name="notes" placeholder="Officer notes" className="form-input py-1 text-xs" />
                          <button type="submit" className="btn-primary btn-sm">Forward to Manager</button>
                        </form>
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
