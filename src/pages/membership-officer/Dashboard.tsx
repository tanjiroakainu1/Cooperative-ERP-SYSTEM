import { Link } from 'react-router-dom';
import { Users, UserCheck, ClipboardList, UserPlus } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';

export default function Dashboard() {
  const { state, getUser: getUserFn } = useData();

  const stats = {
    total: state.members.length,
    active: state.members.filter((m) => m.status === 'active').length,
    pending: state.membershipApplications.filter((a) => ['pending', 'under_review'].includes(a.status)).length,
    thisMonth: state.members.filter((m) => {
      const d = new Date(m.createdAt);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length,
  };

  const recentApps = state.membershipApplications.slice(0, 5);

  return (
    <AppLayout role="membership_officer" title="Membership Dashboard">
      <StatsGrid>
        <StatCard label="Total Members" value={stats.total} icon={Users} color="primary" />
        <StatCard label="Active Members" value={stats.active} icon={UserCheck} color="success" />
        <StatCard label="Pending Applications" value={stats.pending} icon={ClipboardList} color="warning" />
        <StatCard label="New This Month" value={stats.thisMonth} icon={UserPlus} color="info" />
      </StatsGrid>

      <div className="page-grid-2">
        <PageCard title="Quick Actions">
          <div className="action-row">
            <Link to="/membership-officer/register-member" className="btn-primary">Register Member</Link>
            <Link to="/membership-officer/applications" className="btn-warning">Process Applications</Link>
            <Link to="/membership-officer/members" className="btn-outline">View Records</Link>
          </div>
        </PageCard>
        <PageCard title="Recent Applications">
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                {recentApps.map((a) => (
                  <tr key={a.id}>
                    <td>{getUserFn(a.userId)?.fullName}</td>
                    <td><StatusBadge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageCard>
      </div>
    </AppLayout>
  );
}
