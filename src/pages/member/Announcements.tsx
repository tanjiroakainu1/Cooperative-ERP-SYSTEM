import { AppLayout, PageCard, EmptyState } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';
import { formatDate } from '@/lib/utils';

export default function Announcements() {
  const { state, getUser } = useData();

  const announcements = state.announcements.filter((a) => a.isActive);

  return (
    <AppLayout role="member" title="Announcements">
      <PageCard title="Cooperative Announcements">
        {announcements.length === 0 ? (
          <EmptyState message="No announcements at this time." />
        ) : (
          <div className="space-y-6">
            {announcements.map((a) => (
              <div key={a.id} className="border-b border-slate-100 pb-6 last:border-0">
                <h4 className="text-lg font-semibold text-coop-dark">{a.title}</h4>
                <p className="mt-2 whitespace-pre-wrap text-slate-600">{a.content}</p>
                <small className="mt-2 block text-slate-400">
                  Posted by {a.createdBy ? getUser(a.createdBy)?.fullName : 'Admin'} on {formatDate(a.createdAt)}
                </small>
              </div>
            ))}
          </div>
        )}
      </PageCard>
    </AppLayout>
  );
}
