import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';
import { formatDateTime } from '@/lib/utils';
import { ROLES } from '@/lib/constants';

export default function Logs() {
  const { state, getUser } = useData();
  const [filter, setFilter] = useState('');

  const logs = state.auditLogs
    .filter((l) => !filter || l.action.toLowerCase().includes(filter.toLowerCase()))
    .slice(0, 100);

  const handleFilter = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFilter(String(new FormData(e.currentTarget).get('action')));
  };

  return (
    <AppLayout role="auditor" title="System Logs">
      <PageCard
        title="Audit Logs"
        action={
          <form onSubmit={handleFilter} className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <input name="action" className="form-input w-full py-1 text-sm sm:w-48" placeholder="Filter by action..." defaultValue={filter} />
            <button type="submit" className="btn-primary btn-sm w-full sm:w-auto">Filter</button>
          </form>
        }
      >
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Time</th><th>User</th><th>Role</th><th>Action</th><th>Details</th></tr></thead>
            <tbody>
              {logs.map((l) => {
                const user = l.userId ? getUser(l.userId) : undefined;
                return (
                  <tr key={l.id}>
                    <td>{formatDateTime(l.createdAt)}</td>
                    <td>{user?.fullName ?? 'System'}</td>
                    <td>{user ? ROLES[user.role].label : '—'}</td>
                    <td><strong>{l.action}</strong></td>
                    <td>{l.details}</td>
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
