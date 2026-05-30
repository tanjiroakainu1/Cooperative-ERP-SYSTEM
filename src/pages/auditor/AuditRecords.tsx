import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function AuditRecords() {
  const { state, getUser, getMember } = useData();

  const records = state.transactions.slice(0, 30);
  const loanAudit = state.loans.slice(0, 15);

  return (
    <AppLayout role="auditor" title="Audit Records">
      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Transaction Audit Trail">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Ref</th><th>Member</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {records.map((r) => {
                  const member = getMember(r.memberId);
                  const memberUser = member ? getUser(member.userId) : undefined;
                  return (
                    <tr key={r.id}>
                      <td>{r.referenceNumber}</td>
                      <td>{memberUser?.fullName}</td>
                      <td>{formatMoney(r.amount)}</td>
                      <td><StatusBadge status={r.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </PageCard>

        <PageCard title="Loan Audit Trail">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Member</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {loanAudit.map((l) => {
                  const member = getMember(l.memberId);
                  const memberUser = member ? getUser(member.userId) : undefined;
                  return (
                    <tr key={l.id}>
                      <td>{memberUser?.fullName}</td>
                      <td>{formatMoney(l.amount)}</td>
                      <td><StatusBadge status={l.status} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </PageCard>
      </div>
    </AppLayout>
  );
}
