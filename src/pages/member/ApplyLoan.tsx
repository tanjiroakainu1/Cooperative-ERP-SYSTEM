import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';

export default function ApplyLoan() {
  const { applyLoan, getSetting, getMemberLoans } = useData();
  const user = useSessionUser();
  const member = user?.member;
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const myLoans = member ? getMemberLoans(member.id) : [];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !member) return;
    if (member.status !== 'active') {
      setError('Your membership must be active to apply for a loan.');
      return;
    }
    const fd = new FormData(e.currentTarget);
    applyLoan(member.id, Number(fd.get('amount')), Number(fd.get('termMonths')), String(fd.get('purpose')), user.id);
    setMessage('Loan application submitted! Loan Officer will review it.');
    setError('');
    e.currentTarget.reset();
  };

  return (
    <AppLayout role="member" title="Apply for Loan">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Loan Application">
          {member?.status !== 'active' ? (
            <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50 p-3 text-sm text-amber-800">
              Membership must be active before applying for loans.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div><label className="form-label">Loan Amount (₱)</label><input type="number" step="0.01" name="amount" className="form-input" required min={1000} /></div>
              <div><label className="form-label">Term (Months)</label><input type="number" name="termMonths" className="form-input" required min={1} max={60} defaultValue={12} /></div>
              <div><label className="form-label">Purpose</label><textarea name="purpose" className="form-input" rows={3} required /></div>
              <p className="text-sm text-slate-500">Interest rate: {getSetting('interest_rate_default')}% — Flow: Loan Officer → Manager → Cashier</p>
              <button type="submit" className="btn-primary">Submit Application</button>
            </form>
          )}
        </PageCard>

        <PageCard title="My Loan Applications">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Amount</th><th>Term</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {myLoans.map((l) => (
                  <tr key={l.id}>
                    <td>{formatMoney(l.amount)}</td>
                    <td>{l.termMonths} mo</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td>{formatDate(l.createdAt)}</td>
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
