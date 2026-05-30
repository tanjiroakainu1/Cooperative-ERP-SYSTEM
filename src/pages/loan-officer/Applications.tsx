import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Applications() {
  const { state, processLoan, recommendLoan, getUser, getMember } = useData();
  const user = useSessionUser();

  const loans = state.loans.filter((l) => ['pending', 'under_review', 'recommended'].includes(l.status));

  const handleProcess = (loanId: number) => {
    if (!user) return;
    processLoan(loanId, user.id);
  };

  const handleRecommend = (loanId: number) => {
    if (!user) return;
    recommendLoan(loanId, user.id);
  };

  return (
    <AppLayout role="loan_officer" title="Loan Applications">
      <PageCard title="Process & Recommend Loans">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Member</th><th>Amount</th><th>Term</th><th>Purpose</th><th>Savings</th><th>Share</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {loans.map((l) => {
                const member = getMember(l.memberId);
                const memberUser = member ? getUser(member.userId) : undefined;
                return (
                  <tr key={l.id}>
                    <td>{memberUser?.fullName}<br /><small>{member?.memberNumber}</small></td>
                    <td>{formatMoney(l.amount)}</td>
                    <td>{l.termMonths} mo</td>
                    <td>{l.purpose.slice(0, 50)}</td>
                    <td>{formatMoney(member?.savingsBalance ?? 0)}</td>
                    <td>{formatMoney(member?.shareCapital ?? 0)}</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td>
                      {l.status === 'pending' && (
                        <button type="button" onClick={() => handleProcess(l.id)} className="btn-primary btn-sm">Start Review</button>
                      )}
                      {l.status === 'under_review' && (
                        <button type="button" onClick={() => handleRecommend(l.id)} className="btn-success btn-sm">Recommend to Manager</button>
                      )}
                      {l.status === 'recommended' && (
                        <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-semibold text-sky-800">Awaiting Manager</span>
                      )}
                    </td>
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
