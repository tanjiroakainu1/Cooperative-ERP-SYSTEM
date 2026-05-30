import { FormEvent } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Budgets() {
  const { state, createBudget, updateBudgetSpent } = useData();

  const handleCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    createBudget(String(fd.get('category')), Number(fd.get('allocated')), Number(fd.get('year')));
    e.currentTarget.reset();
  };

  return (
    <AppLayout role="accountant" title="Budget Management">
      <PageCard title="Create Budget">
        <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-4 sm:items-end">
          <div><label className="form-label">Category</label><input name="category" className="form-input" required /></div>
          <div><label className="form-label">Allocated</label><input type="number" step="0.01" name="allocated" className="form-input" required /></div>
          <div><label className="form-label">Year</label><input type="number" name="year" className="form-input" defaultValue={new Date().getFullYear()} required /></div>
          <div><button type="submit" className="btn-primary">Add Budget</button></div>
        </form>
      </PageCard>

      <PageCard title="Budget Overview">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Category</th><th>Year</th><th>Allocated</th><th>Spent</th><th>Remaining</th><th>Utilization</th><th>Update Spent</th></tr></thead>
            <tbody>
              {state.budgets.map((b) => {
                const remaining = b.allocated - b.spent;
                const pct = b.allocated > 0 ? Math.round((b.spent / b.allocated) * 100) : 0;
                return (
                  <tr key={b.id}>
                    <td>{b.category}</td>
                    <td>{b.year}</td>
                    <td>{formatMoney(b.allocated)}</td>
                    <td>{formatMoney(b.spent)}</td>
                    <td>{formatMoney(remaining)}</td>
                    <td>
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        pct > 90 ? 'bg-red-100 text-red-800' : pct > 70 ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                      }`}>{pct}%</span>
                    </td>
                    <td>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const fd = new FormData(e.currentTarget);
                          updateBudgetSpent(b.id, Number(fd.get('spent')));
                        }}
                        className="flex gap-1"
                      >
                        <input type="number" step="0.01" name="spent" defaultValue={b.spent} className="form-input w-24 py-1 text-xs" />
                        <button type="submit" className="btn-outline btn-sm">Save</button>
                      </form>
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
