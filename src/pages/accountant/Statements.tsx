import { ArrowDown, ArrowUp, TrendingUp } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

const INCOME_TYPES = ['deposit', 'share_capital', 'loan_payment', 'fee'];
const EXPENSE_TYPES = ['withdrawal', 'loan_disbursement'];

export default function Statements() {
  const { state } = useData();

  const completed = state.transactions.filter((t) => t.status === 'completed');
  const income = completed.filter((t) => INCOME_TYPES.includes(t.type)).reduce((s, t) => s + t.amount, 0);
  const expenses = completed.filter((t) => EXPENSE_TYPES.includes(t.type)).reduce((s, t) => s + t.amount, 0);
  const net = income - expenses;

  const monthlyMap = new Map<string, { income: number; expense: number }>();
  completed.forEach((t) => {
    const month = t.createdAt.slice(0, 7);
    const cur = monthlyMap.get(month) ?? { income: 0, expense: 0 };
    if (INCOME_TYPES.includes(t.type)) cur.income += t.amount;
    if (EXPENSE_TYPES.includes(t.type)) cur.expense += t.amount;
    monthlyMap.set(month, cur);
  });
  const monthly = [...monthlyMap.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 6)
    .map(([month, data]) => ({ month, ...data }));

  return (
    <AppLayout role="accountant" title="Financial Statements">
      <StatsGrid>
        <StatCard label="Total Income" value={formatMoney(income)} icon={ArrowDown} color="success" />
        <StatCard label="Total Expenses" value={formatMoney(expenses)} icon={ArrowUp} color="danger" />
        <StatCard label="Net Position" value={formatMoney(net)} icon={TrendingUp} color={net >= 0 ? 'primary' : 'warning'} />
      </StatsGrid>

      <PageCard title="Monthly Statement Summary">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Month</th><th>Income</th><th>Expenses</th><th>Net</th></tr></thead>
            <tbody>
              {monthly.map((m) => (
                <tr key={m.month}>
                  <td>{m.month}</td>
                  <td>{formatMoney(m.income)}</td>
                  <td>{formatMoney(m.expense)}</td>
                  <td><strong>{formatMoney(m.income - m.expense)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
