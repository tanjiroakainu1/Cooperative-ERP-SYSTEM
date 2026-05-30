import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

function typeLabel(type: string) {
  return type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function Reports() {
  const { state } = useData();

  const byTypeMap = new Map<string, { cnt: number; total: number }>();
  state.transactions.forEach((t) => {
    const cur = byTypeMap.get(t.type) ?? { cnt: 0, total: 0 };
    byTypeMap.set(t.type, { cnt: cur.cnt + 1, total: cur.total + t.amount });
  });
  const byType = [...byTypeMap.entries()].map(([type, data]) => ({ type, ...data }));

  const byStatusMap = new Map<string, number>();
  state.transactions.forEach((t) => {
    byStatusMap.set(t.status, (byStatusMap.get(t.status) ?? 0) + 1);
  });
  const byStatus = [...byStatusMap.entries()].map(([status, cnt]) => ({ status, cnt }));

  return (
    <AppLayout role="cashier" title="Financial Reports">
      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="By Transaction Type">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Type</th><th>Count</th><th>Total</th></tr></thead>
              <tbody>
                {byType.map((t) => (
                  <tr key={t.type}>
                    <td>{typeLabel(t.type)}</td>
                    <td>{t.cnt}</td>
                    <td>{formatMoney(t.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageCard>
        <PageCard title="By Status">
          <div className="table-wrap">
            <table className="data-table">
              <tbody>
                {byStatus.map((s) => (
                  <tr key={s.status}>
                    <td><StatusBadge status={s.status} /></td>
                    <td><strong>{s.cnt}</strong></td>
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
