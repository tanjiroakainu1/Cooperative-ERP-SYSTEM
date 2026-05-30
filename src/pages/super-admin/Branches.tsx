import { FormEvent } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';

export default function Branches() {
  const { state, createBranch, toggleBranch } = useData();

  const handleCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    createBranch(String(fd.get('name')), String(fd.get('address')), String(fd.get('phone')));
    e.currentTarget.reset();
  };

  return (
    <AppLayout role="super_admin" title="Branches">
      <PageCard title="Add Branch">
        <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-4 sm:items-end">
          <div><label className="form-label">Name</label><input name="name" className="form-input" required /></div>
          <div><label className="form-label">Address</label><input name="address" className="form-input" /></div>
          <div><label className="form-label">Phone</label><input name="phone" className="form-input" /></div>
          <div><button type="submit" className="btn-primary">Add Branch</button></div>
        </form>
      </PageCard>

      <PageCard title="All Branches">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Address</th><th>Phone</th><th>Staff</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {state.branches.map((b) => (
                <tr key={b.id}>
                  <td><strong>{b.name}</strong></td>
                  <td>{b.address}</td>
                  <td>{b.phone}</td>
                  <td>{state.users.filter((u) => u.branchId === b.id).length}</td>
                  <td><StatusBadge status={b.status} /></td>
                  <td><button type="button" onClick={() => toggleBranch(b.id)} className="btn-outline btn-sm">Toggle Status</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
