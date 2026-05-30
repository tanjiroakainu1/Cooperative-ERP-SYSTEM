import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Withdrawals() {
  const { recordTransaction, getActiveMembers, getMember } = useData();
  const user = useSessionUser();
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const members = getActiveMembers().filter(({ member: m }) => m.savingsBalance > 0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const memberId = Number(fd.get('memberId'));
    const amount = Number(fd.get('amount'));
    const member = getMember(memberId);

    if (!member || amount > member.savingsBalance) {
      setError('Insufficient savings balance.');
      setMessage('');
      return;
    }

    const ref = recordTransaction({
      memberId,
      type: 'withdrawal',
      amount,
      description: 'Savings withdrawal',
      recordedBy: user.id,
    });
    setMessage(`Withdrawal submitted for approval. Ref: ${ref}`);
    setError('');
    e.currentTarget.reset();
  };

  return (
    <AppLayout role="cashier" title="Withdrawals">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <PageCard title="Process Withdrawal">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label">Member</label>
              <select name="memberId" className="form-input" required>
                {members.map(({ member: m, user: u }) => (
                  <option key={m.id} value={m.id}>
                    {m.memberNumber} — {u.fullName} (Bal: {formatMoney(m.savingsBalance)})
                  </option>
                ))}
              </select>
            </div>
            <div><label className="form-label">Amount</label><input type="number" step="0.01" name="amount" className="form-input" required /></div>
          </div>
          <button type="submit" className="btn-warning">Submit Withdrawal</button>
        </form>
      </PageCard>
    </AppLayout>
  );
}
