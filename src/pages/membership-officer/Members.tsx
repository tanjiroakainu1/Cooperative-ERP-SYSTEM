import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatusBadge } from '@/components/StatusBadge';
import { useData } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function Members() {
  const { state, updateMember, getUser } = useData();
  const [search, setSearch] = useState('');

  const members = state.members.filter((m) => {
    if (!search) return true;
    const u = getUser(m.userId);
    const q = search.toLowerCase();
    return u?.fullName.toLowerCase().includes(q) || m.memberNumber.toLowerCase().includes(q);
  });

  const handleUpdate = (e: FormEvent<HTMLFormElement>, memberId: number) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    updateMember(memberId, {
      address: String(fd.get('address')),
      occupation: String(fd.get('occupation')),
      dateOfBirth: String(fd.get('dateOfBirth')) || null,
    });
  };

  return (
    <AppLayout role="membership_officer" title="Member Records">
      <PageCard
        title="All Members"
        action={
          <form onSubmit={(e) => { e.preventDefault(); setSearch(String(new FormData(e.currentTarget).get('q'))); }} className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <input name="q" className="form-input w-full py-1 text-sm sm:w-48" placeholder="Search..." defaultValue={search} />
            <button type="submit" className="btn-primary btn-sm w-full sm:w-auto">Search</button>
          </form>
        }
      >
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Member #</th><th>Name</th><th>Contact</th><th>Savings</th><th>Share</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {members.map((m) => {
                const u = getUser(m.userId);
                return (
                  <tr key={m.id}>
                    <td>{m.memberNumber}</td>
                    <td>{u?.fullName}</td>
                    <td>{u?.email}<br /><small>{u?.phone}</small></td>
                    <td>{formatMoney(m.savingsBalance)}</td>
                    <td>{formatMoney(m.shareCapital)}</td>
                    <td><StatusBadge status={m.status} /></td>
                    <td>
                      <form onSubmit={(e) => handleUpdate(e, m.id)} className="flex min-w-[280px] flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                        <input name="address" defaultValue={m.address} className="form-input min-w-0 flex-1 py-1 text-xs sm:min-w-[6rem]" placeholder="Address" />
                        <input name="occupation" defaultValue={m.occupation} className="form-input min-w-0 flex-1 py-1 text-xs sm:min-w-[6rem]" placeholder="Occupation" />
                        <input type="date" name="dateOfBirth" defaultValue={m.dateOfBirth ?? ''} className="form-input min-w-0 py-1 text-xs sm:w-32" />
                        <button type="submit" className="btn-outline btn-sm w-full sm:w-auto">Update</button>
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
