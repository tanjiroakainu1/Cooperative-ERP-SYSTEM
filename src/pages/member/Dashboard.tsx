import { Link } from 'react-router-dom';
import { DollarSign, PieChart, FileText, User } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

export default function Dashboard() {
  const { state, getMemberLoans } = useData();
  const user = useSessionUser();
  const member = user?.member;

  const loanCount = member
    ? getMemberLoans(member.id).filter((l) => ['active', 'disbursed'].includes(l.status)).length
    : 0;

  const announcements = state.announcements.filter((a) => a.isActive).slice(0, 3);

  return (
    <AppLayout role="member" title="Member Dashboard">
      {member?.status === 'pending' && (
        <div className="mb-4 rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-800">
          Your membership application is pending approval. You will be notified once approved.
        </div>
      )}

      <StatsGrid>
        <StatCard label="Savings Balance" value={formatMoney(member?.savingsBalance ?? 0)} icon={DollarSign} color="success" />
        <StatCard label="Share Capital" value={formatMoney(member?.shareCapital ?? 0)} icon={PieChart} color="primary" />
        <StatCard label="Active Loans" value={loanCount} icon={FileText} color="warning" />
        <StatCard label="Member #" value={member?.memberNumber ?? '—'} icon={User} color="info" />
      </StatsGrid>

      <div className="page-grid-2">
        <PageCard title="Quick Actions">
          <div className="action-row">
            <Link to="/member/apply-loan" className="btn-primary">Apply for Loan</Link>
            <Link to="/member/savings" className="btn-success">View Savings</Link>
            <Link to="/member/statements" className="btn-outline">Download Statement</Link>
          </div>
        </PageCard>
        <PageCard title="Announcements">
          {announcements.length === 0 ? (
            <p className="text-slate-500">No announcements at this time.</p>
          ) : (
            <div className="space-y-4">
              {announcements.map((a) => (
                <div key={a.id} className="border-b border-slate-100 pb-4 last:border-0">
                  <strong>{a.title}</strong>
                  <p className="text-sm text-slate-600">{a.content}</p>
                  <small className="text-slate-400">{formatDate(a.createdAt)}</small>
                </div>
              ))}
            </div>
          )}
        </PageCard>
      </div>
    </AppLayout>
  );
}
