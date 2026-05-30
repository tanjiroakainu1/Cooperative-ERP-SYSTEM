import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

const INCOME_TYPES = ['deposit', 'share_capital', 'loan_payment', 'fee'];

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function IncomeExpenses() {
  const { state } = useData();

  const byTypeMap = new Map<string, number>();
  state.transactions
    .filter((t) => t.status === 'completed')
    .forEach((t) => {
      byTypeMap.set(t.type, (byTypeMap.get(t.type) ?? 0) + t.amount);
    });
  const byType = [...byTypeMap.entries()]
    .map(([type, total]) => ({ type, total }))
    .sort((a, b) => b.total - a.total);

  return (
    <AppLayout role="accountant" title="Income & Expenses">
      <PageCard title="Income & Expense Breakdown">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Category</th><th>Type</th><th>Total</th></tr></thead>
            <tbody>
              {byType.map((t) => (
                <tr key={t.type}>
                  <td>{INCOME_TYPES.includes(t.type) ? 'Income' : 'Expense'}</td>
                  <td>{typeLabel(t.type)}</td>
                  <td>{formatMoney(t.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
