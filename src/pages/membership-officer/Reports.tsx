import { Users } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatDate } from '@/lib/utils';
import type { MemberStatus } from '@/types';

export default function Reports() {
  const { state, getUser: getUserFn } = useData();

  const statusCounts = (['pending', 'active', 'inactive', 'suspended'] as MemberStatus[]).map((status) => ({
    status,
    count: state.members.filter((m) => m.status === status).length,
  })).filter((s) => s.count > 0);

  const recent = [...state.members].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 15);

  return (
    <AppLayout role="membership_officer" title="Member Reports">
      <StatsGrid>
        {statusCounts.map(({ status, count }) => (
          <StatCard
            key={status}
            label={status.charAt(0).toUpperCase() + status.slice(1)}
            value={count}
            icon={Users}
            color={status === 'active' ? 'success' : 'warning'}
          />
        ))}
      </StatsGrid>

      <PageCard title="Member Registry">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Member #</th><th>Name</th><th>Joined</th><th>Status</th></tr></thead>
            <tbody>
              {recent.map((m) => (
                <tr key={m.id}>
                  <td>{m.memberNumber}</td>
                  <td>{getUserFn(m.userId)?.fullName}</td>
                  <td>{formatDate(m.joinedAt)}</td>
                  <td><StatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
