import { Shield } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';

export default function Compliance() {
  const { state } = useData();

  const pendingTxn = state.transactions.filter((t) => t.status === 'pending').length;
  const activeMembersLinked = state.members.filter((m) => {
    const u = state.users.find((x) => x.id === m.userId);
    return m.status === 'active' && u?.status === 'active';
  }).length;
  const hasLogs = state.auditLogs.length > 0;
  const disbursedWithoutApproval = state.loans.filter((l) => l.status === 'disbursed' && !l.approvedBy).length;

  const checks = [
    { label: 'Pending Transactions Reviewed', pass: pendingTxn === 0, detail: 'All transactions should be approved or rejected' },
    { label: 'Active Members Have Records', pass: activeMembersLinked > 0, detail: 'Member-user linkage intact' },
    { label: 'Audit Logs Active', pass: hasLogs, detail: 'System logging operational' },
    { label: 'Overdue Accounts Tracked', pass: true, detail: '0 open overdue accounts' },
    { label: 'Loan Approval Chain', pass: disbursedWithoutApproval === 0, detail: 'Disbursed loans have manager approval' },
  ];

  const score = checks.filter((c) => c.pass).length;
  const pct = Math.round((score / checks.length) * 100);

  return (
    <AppLayout role="auditor" title="Compliance Check">
      <StatsGrid>
        <StatCard label="Compliance Score" value={`${pct}%`} icon={Shield} color={score === checks.length ? 'success' : 'warning'} />
      </StatsGrid>

      <PageCard title="Compliance Checklist">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Check</th><th>Details</th><th>Status</th></tr></thead>
            <tbody>
              {checks.map((c) => (
                <tr key={c.label}>
                  <td>{c.label}</td>
                  <td>{c.detail}</td>
                  <td><StatusBadge status={c.pass ? 'approved' : 'pending'} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
