import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';
import type { TransactionType } from '@/types';

export default function Payments() {
  const { recordTransaction, disburseLoan, getActiveMembers, getApprovedLoans, loanWithMember } = useData();
  const user = useSessionUser();
  const [message, setMessage] = useState('');

  const activeMembers = getActiveMembers();
  const approvedLoans = getApprovedLoans();

  const handlePayment = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    const ref = recordTransaction({
      memberId: Number(fd.get('memberId')),
      type: fd.get('type') as TransactionType,
      amount: Number(fd.get('amount')),
      description: String(fd.get('description')),
      recordedBy: user.id,
    });
    setMessage(`Payment recorded. Ref: ${ref}`);
    e.currentTarget.reset();
  };

  const handleDisburse = (loanId: number) => {
    if (!user) return;
    disburseLoan(loanId, user.id);
    setMessage(`Loan #${loanId} disbursed. Pending manager approval.`);
  };

  return (
    <AppLayout role="cashier" title="Receive Payments">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Record Payment">
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="form-label">Member</label>
              <select name="memberId" className="form-input" required>
                {activeMembers.map(({ member: m, user: u }) => (
                  <option key={m.id} value={m.id}>{m.memberNumber} — {u.fullName}</option>
                ))}
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label">Type</label>
                <select name="type" className="form-input">
                  <option value="deposit">Deposit</option>
                  <option value="loan_payment">Loan Payment</option>
                  <option value="share_capital">Share Capital</option>
                  <option value="fee">Fee</option>
                </select>
              </div>
              <div><label className="form-label">Amount</label><input type="number" step="0.01" name="amount" className="form-input" required /></div>
            </div>
            <div><label className="form-label">Description</label><input name="description" className="form-input" /></div>
            <button type="submit" className="btn-primary">Record Payment</button>
          </form>
        </PageCard>

        <PageCard title="Disburse Approved Loans">
          {approvedLoans.length === 0 ? (
            <p className="text-slate-500">No approved loans awaiting disbursement.</p>
          ) : (
            <div className="space-y-2">
              {approvedLoans.map((l) => {
                const linked = loanWithMember(l.id);
                return (
                  <div key={l.id} className="flex items-center justify-between gap-2">
                    <span>{linked?.user?.fullName} — {formatMoney(l.amount)}</span>
                    <button type="button" onClick={() => handleDisburse(l.id)} className="btn-success btn-sm">Disburse</button>
                  </div>
                );
              })}
            </div>
          )}
        </PageCard>
      </div>
    </AppLayout>
  );
}
