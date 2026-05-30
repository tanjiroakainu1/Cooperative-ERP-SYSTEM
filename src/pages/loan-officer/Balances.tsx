import { DollarSign, FileText } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Balances() {
  const { state, getUser: getUserFn, getMember: getMemberFn } = useData();

  const loans = state.loans.filter((l) => ['active', 'disbursed', 'approved', 'paid'].includes(l.status));

  const totalPaid = (loanId: number) =>
    state.loanRepayments.filter((r) => r.loanId === loanId).reduce((s, r) => s + r.amount, 0);

  const totalBalance = loans.reduce((s, l) => s + l.balance, 0);
  const activeCount = loans.filter((l) => ['active', 'disbursed'].includes(l.status)).length;

  return (
    <AppLayout role="loan_officer" title="Loan Balances">
      <StatsGrid>
        <StatCard label="Total Outstanding" value={formatMoney(totalBalance)} icon={DollarSign} color="danger" />
        <StatCard label="Active Loans" value={activeCount} icon={FileText} color="primary" />
      </StatsGrid>

      <PageCard title="Loan Balance Summary">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Member</th><th>Original</th><th>Paid</th><th>Balance</th><th>Monthly</th><th>Status</th></tr></thead>
            <tbody>
              {loans.map((l) => {
                const member = getMemberFn(l.memberId);
                const memberUser = member ? getUserFn(member.userId) : undefined;
                return (
                  <tr key={l.id}>
                    <td>{memberUser?.fullName}<br /><small>{member?.memberNumber}</small></td>
                    <td>{formatMoney(l.amount)}</td>
                    <td>{formatMoney(totalPaid(l.id))}</td>
                    <td><strong>{formatMoney(l.balance)}</strong></td>
                    <td>{formatMoney(l.monthlyPayment)}</td>
                    <td><StatusBadge status={l.status} /></td>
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
