import { DollarSign, PieChart, FileText } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function LoansSavings() {
  const { state, approveLoan, getUser, getMember } = useData();
  const user = useSessionUser();

  const loans = state.loans.filter((l) => ['recommended', 'under_review', 'pending'].includes(l.status));
  const totalSavings = state.members.reduce((s, m) => s + m.savingsBalance, 0);
  const totalShare = state.members.reduce((s, m) => s + m.shareCapital, 0);
  const topSavers = [...state.members]
    .filter((m) => m.status === 'active')
    .sort((a, b) => b.savingsBalance - a.savingsBalance)
    .slice(0, 10);

  const handleLoan = (loanId: number, approved: boolean) => {
    if (!user) return;
    approveLoan(loanId, user.id, approved);
  };

  return (
    <AppLayout role="cooperative_manager" title="Loans & Savings">
      <StatsGrid>
        <StatCard label="Total Savings" value={formatMoney(totalSavings)} icon={DollarSign} color="success" />
        <StatCard label="Total Share Capital" value={formatMoney(totalShare)} icon={PieChart} color="primary" />
        <StatCard label="Loans Pending Approval" value={loans.length} icon={FileText} color="warning" />
      </StatsGrid>

      <PageCard title="Loan Applications for Approval">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Member</th><th>Amount</th><th>Term</th><th>Rate</th><th>Purpose</th><th>Officer</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {loans.map((l) => {
                const member = getMember(l.memberId);
                const memberUser = member ? getUser(member.userId) : undefined;
                const officer = l.recommendedBy ? getUser(l.recommendedBy) : undefined;
                return (
                  <tr key={l.id}>
                    <td>{memberUser?.fullName}<br /><small>{member?.memberNumber}</small></td>
                    <td>{formatMoney(l.amount)}</td>
                    <td>{l.termMonths} mo</td>
                    <td>{l.interestRate}%</td>
                    <td>{l.purpose.slice(0, 40)}</td>
                    <td>{officer?.fullName ?? '—'}</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td>
                      <div className="flex gap-1">
                        <button type="button" onClick={() => handleLoan(l.id, true)} className="btn-success btn-sm">Approve</button>
                        <button type="button" onClick={() => handleLoan(l.id, false)} className="btn-danger btn-sm">Reject</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </PageCard>

      <PageCard title="Top Savers">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Member</th><th>Savings</th><th>Share Capital</th></tr></thead>
            <tbody>
              {topSavers.map((s) => {
                const u = getUser(s.userId);
                return (
                  <tr key={s.id}>
                    <td>{u?.fullName}</td>
                    <td>{formatMoney(s.savingsBalance)}</td>
                    <td>{formatMoney(s.shareCapital)}</td>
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
