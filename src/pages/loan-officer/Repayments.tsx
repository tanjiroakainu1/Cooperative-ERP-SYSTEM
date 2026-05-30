import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney, formatDate } from '@/lib/utils';
import type { LoanRepayment } from '@/types';

export default function Repayments() {
  const { state, recordRepayment, updateRepayment, deleteRepayment, getUser, getMember } = useData();
  const user = useSessionUser();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<LoanRepayment | null>(null);

  const payableLoans = state.loans.filter((l) => ['active', 'disbursed', 'paid'].includes(l.status));
  const repayments = [...state.loanRepayments].sort(
    (a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime(),
  );

  const loanOptions = (currentLoanId?: number) =>
    payableLoans.filter((l) => l.id === currentLoanId || ['active', 'disbursed'].includes(l.status));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setError('');
    const fd = new FormData(e.currentTarget);
    const receipt = recordRepayment(Number(fd.get('loanId')), Number(fd.get('amount')), user.id);
    setMessage(receipt ? `Repayment recorded: ${receipt}` : 'Failed to record repayment.');
    e.currentTarget.reset();
  };

  const handleEdit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !editing) return;
    setError('');
    const fd = new FormData(e.currentTarget);
    const ok = updateRepayment(
      editing.id,
      {
        loanId: Number(fd.get('loanId')),
        amount: Number(fd.get('amount')),
        paymentDate: String(fd.get('paymentDate')),
      },
      user.id,
    );
    if (ok) {
      setMessage(`Repayment ${editing.receiptNumber} updated.`);
      setEditing(null);
    } else {
      setError('Failed to update repayment. Check amount and loan selection.');
    }
  };

  const handleDelete = (repayment: LoanRepayment) => {
    if (!user) return;
    const loan = state.loans.find((l) => l.id === repayment.loanId);
    const member = loan ? getMember(loan.memberId) : undefined;
    const memberUser = member ? getUser(member.userId) : undefined;
    if (
      !confirm(
        `Delete repayment ${repayment.receiptNumber} (${formatMoney(repayment.amount)} — ${memberUser?.fullName ?? 'Unknown'})? Loan balance will be adjusted.`,
      )
    ) {
      return;
    }
    setError('');
    const ok = deleteRepayment(repayment.id, user.id);
    if (ok) {
      setMessage(`Repayment ${repayment.receiptNumber} deleted.`);
      if (editing?.id === repayment.id) setEditing(null);
    } else {
      setError('Failed to delete repayment.');
    }
  };

  return (
    <AppLayout role="loan_officer" title="Loan Repayments">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <PageCard title="Record Repayment">
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <div>
            <label className="form-label">Loan</label>
            <select name="loanId" className="form-input" required>
              {loanOptions().map((l) => {
                const member = getMember(l.memberId);
                const memberUser = member ? getUser(member.userId) : undefined;
                return (
                  <option key={l.id} value={l.id}>
                    {member?.memberNumber} — {memberUser?.fullName} (Bal: {formatMoney(l.balance)})
                  </option>
                );
              })}
            </select>
          </div>
          <div><label className="form-label">Amount</label><input type="number" step="0.01" min="0.01" name="amount" className="form-input" required /></div>
          <div><button type="submit" className="btn-primary">Record Payment</button></div>
        </form>
      </PageCard>

      {editing && (
        <PageCard
          title={`Edit Repayment — ${editing.receiptNumber}`}
          action={
            <button type="button" onClick={() => setEditing(null)} className="btn-outline btn-sm">
              Cancel
            </button>
          }
        >
          <form onSubmit={handleEdit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
            <div>
              <label className="form-label">Loan</label>
              <select name="loanId" className="form-input" defaultValue={editing.loanId} required>
                {loanOptions(editing.loanId).map((l) => {
                  const member = getMember(l.memberId);
                  const memberUser = member ? getUser(member.userId) : undefined;
                  return (
                    <option key={l.id} value={l.id}>
                      {member?.memberNumber} — {memberUser?.fullName} (Bal: {formatMoney(l.balance)})
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label className="form-label">Amount</label>
              <input type="number" step="0.01" min="0.01" name="amount" className="form-input" defaultValue={editing.amount} required />
            </div>
            <div>
              <label className="form-label">Payment Date</label>
              <input type="date" name="paymentDate" className="form-input" defaultValue={editing.paymentDate} required />
            </div>
            <div><button type="submit" className="btn-primary">Save Changes</button></div>
          </form>
        </PageCard>
      )}

      <PageCard title="All Repayments">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Receipt</th><th>Member</th><th>Amount</th><th>Date</th><th>Recorded By</th><th>Actions</th></tr></thead>
            <tbody>
              {repayments.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-400">No repayments recorded yet.</td></tr>
              ) : (
                repayments.map((r) => {
                  const loan = state.loans.find((l) => l.id === r.loanId);
                  const member = loan ? getMember(loan.memberId) : undefined;
                  const memberUser = member ? getUser(member.userId) : undefined;
                  const recorder = r.recordedBy ? getUser(r.recordedBy) : undefined;
                  return (
                    <tr key={r.id}>
                      <td>{r.receiptNumber}</td>
                      <td>{memberUser?.fullName ?? '—'}</td>
                      <td>{formatMoney(r.amount)}</td>
                      <td>{formatDate(r.paymentDate)}</td>
                      <td>{recorder?.fullName ?? '—'}</td>
                      <td>
                        <div className="flex flex-wrap gap-1">
                          <button type="button" onClick={() => { setEditing(r); setMessage(''); setError(''); }} className="btn-outline btn-sm">
                            Edit
                          </button>
                          <button type="button" onClick={() => handleDelete(r)} className="btn-danger btn-sm">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
