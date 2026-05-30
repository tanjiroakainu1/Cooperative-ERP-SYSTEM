import { Users, FileText, TrendingUp, DollarSign, PieChart } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Reports() {
  const { state } = useData();

  const stats = {
    members: state.members.filter((m) => m.status === 'active').length,
    loansActive: state.loans.filter((l) => ['active', 'disbursed'].includes(l.status)).length,
    totalDisbursed: state.loans.filter((l) => ['active', 'disbursed', 'paid'].includes(l.status)).reduce((s, l) => s + l.amount, 0),
    collections: state.loanRepayments.reduce((s, r) => s + r.amount, 0),
    savings: state.members.reduce((s, m) => s + m.savingsBalance, 0),
  };

  const monthlyMap = new Map<string, { cnt: number; total: number }>();
  state.loans.forEach((l) => {
    const month = l.createdAt.slice(0, 7);
    const cur = monthlyMap.get(month) ?? { cnt: 0, total: 0 };
    monthlyMap.set(month, { cnt: cur.cnt + 1, total: cur.total + l.amount });
  });
  const monthlyLoans = [...monthlyMap.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 6)
    .map(([month, data]) => ({ month, ...data }));

  return (
    <AppLayout role="cooperative_manager" title="Manager Reports">
      <StatsGrid>
        <StatCard label="Active Members" value={stats.members} icon={Users} color="primary" />
        <StatCard label="Active Loans" value={stats.loansActive} icon={FileText} color="warning" />
        <StatCard label="Total Disbursed" value={formatMoney(stats.totalDisbursed)} icon={TrendingUp} color="info" />
        <StatCard label="Collections" value={formatMoney(stats.collections)} icon={DollarSign} color="success" />
        <StatCard label="Total Savings" value={formatMoney(stats.savings)} icon={PieChart} color="accent" />
      </StatsGrid>

      <PageCard title="Monthly Loan Activity">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Month</th><th>Applications</th><th>Total Amount</th></tr></thead>
            <tbody>
              {monthlyLoans.map((m) => (
                <tr key={m.month}>
                  <td>{m.month}</td>
                  <td>{m.cnt}</td>
                  <td>{formatMoney(m.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
