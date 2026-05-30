import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Deposits() {
  const { state, recordTransaction, getActiveMembers, getUser } = useData();
  const user = useSessionUser();
  const [message, setMessage] = useState('');

  const activeMembers = getActiveMembers();
  const recent = state.transactions.filter((t) => t.type === 'deposit').slice(0, 10);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const ref = recordTransaction({
      memberId: Number(fd.get('memberId')),
      type: 'deposit',
      amount: Number(fd.get('amount')),
      description: 'Savings deposit',
      recordedBy: user.id,
    });
    setMessage(`Deposit recorded. Ref: ${ref}`);
    e.currentTarget.reset();
  };

  return (
    <AppLayout role="cashier" title="Deposits">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="New Deposit">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="form-label">Member</label>
              <select name="memberId" className="form-input" required>
                {activeMembers.map(({ member: m, user: u }) => (
                  <option key={m.id} value={m.id}>
                    {m.memberNumber} — {u.fullName} ({formatMoney(m.savingsBalance)})
                  </option>
                ))}
              </select>
            </div>
            <div><label className="form-label">Amount</label><input type="number" step="0.01" name="amount" className="form-input" required /></div>
            <button type="submit" className="btn-success">Process Deposit</button>
          </form>
        </PageCard>

        <PageCard title="Recent Deposits">
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                {recent.map((r) => {
                  const member = state.members.find((m) => m.id === r.memberId);
                  const u = member ? getUser(member.userId) : undefined;
                  return (
                    <tr key={r.id}>
                      <td>{u?.fullName}</td>
                      <td>{formatMoney(r.amount)}</td>
                      <td><StatusBadge status={r.status} /></td>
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
