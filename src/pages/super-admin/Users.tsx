import { FormEvent } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { ROLES } from '@/lib/constants';
import type { UserRole, UserStatus } from '@/types';

const STAFF_ROLES = (Object.keys(ROLES) as UserRole[]).filter((r) => r !== 'member');

export default function Users() {
  const { state, createUser, updateUserStatus } = useData();
  const sessionUser = useSessionUser();

  const handleCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    createUser({
      username: String(fd.get('username')),
      email: String(fd.get('email')),
      password: String(fd.get('password')),
      fullName: String(fd.get('fullName')),
      phone: String(fd.get('phone')),
      role: fd.get('role') as UserRole,
      branchId: fd.get('branchId') ? Number(fd.get('branchId')) : null,
      status: fd.get('status') as 'active' | 'inactive',
    });
    e.currentTarget.reset();
  };

  const branchName = (branchId: number | null) =>
    branchId ? state.branches.find((b) => b.id === branchId)?.name ?? '—' : '—';

  const roleCounts = (Object.keys(ROLES) as UserRole[]).map((role) => ({
    role,
    count: state.users.filter((u) => u.role === role).length,
  }));

  return (
    <AppLayout role="super_admin" title="Users & Roles">
      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Create Staff User">
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="form-label">Full Name</label><input name="fullName" className="form-input" required /></div>
              <div><label className="form-label">Username</label><input name="username" className="form-input" required /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="form-label">Email</label><input type="email" name="email" className="form-input" required /></div>
              <div><label className="form-label">Phone</label><input name="phone" className="form-input" /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label">Role</label>
                <select name="role" className="form-input" required>
                  {STAFF_ROLES.map((r) => <option key={r} value={r}>{ROLES[r].label}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Branch</label>
                <select name="branchId" className="form-input">
                  <option value="">— None —</option>
                  {state.branches.filter((b) => b.status === 'active').map((b) => (
                    <option key={b.id} value={b.id}>{b.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="form-label">Password</label><input type="password" name="password" className="form-input" required /></div>
              <div>
                <label className="form-label">Status</label>
                <select name="status" className="form-input">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn-primary">Create User</button>
          </form>
        </PageCard>

        <PageCard title="Role Directory">
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Role</th><th>Users</th></tr></thead>
              <tbody>
                {roleCounts.map(({ role, count }) => (
                  <tr key={role}><td>{ROLES[role].label}</td><td><strong>{count}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageCard>
      </div>

      <PageCard title="All Users">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Name</th><th>Username</th><th>Role</th><th>Branch</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {state.users.map((u) => (
                <tr key={u.id}>
                  <td>{u.fullName}</td>
                  <td>{u.username}</td>
                  <td>{ROLES[u.role].label}</td>
                  <td>{branchName(u.branchId)}</td>
                  <td><StatusBadge status={u.status} /></td>
                  <td>
                    {u.id !== sessionUser?.id && (
                      <select
                        className="form-input inline-block w-auto py-1 text-xs"
                        defaultValue=""
                        onChange={(e) => {
                          if (e.target.value) updateUserStatus(u.id, e.target.value as UserStatus);
                          e.target.value = '';
                        }}
                      >
                        <option value="">Change...</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageCard>
    </AppLayout>
  );
}
