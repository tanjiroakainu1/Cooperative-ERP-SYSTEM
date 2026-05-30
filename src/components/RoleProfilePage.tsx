import { FormEvent, useState } from 'react';
import { Building2, Mail, Phone, Shield, User } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData, useSessionUser } from '@/context/DataContext';
import { ROLES } from '@/lib/constants';
import { formatDate, formatDateTime, formatMoney, statusLabel } from '@/lib/utils';
import type { UserRole } from '@/types';

interface RoleProfilePageProps {
  role: UserRole;
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-sm font-medium text-slate-800">{value}</span>
    </div>
  );
}

export function RoleProfilePage({ role }: RoleProfilePageProps) {
  const { updateProfile } = useData();
  const user = useSessionUser();
  const [saved, setSaved] = useState(false);
  const member = user?.member;
  const roleInfo = ROLES[role];
  const isMember = role === 'member';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    const fd = new FormData(e.currentTarget);
    updateProfile(user.id, {
      fullName: String(fd.get('fullName')),
      phone: String(fd.get('phone')),
      address: isMember ? String(fd.get('address')) : undefined,
      occupation: isMember ? String(fd.get('occupation')) : undefined,
      dateOfBirth: isMember ? String(fd.get('dateOfBirth')) || null : undefined,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!user) return null;

  return (
    <AppLayout role={role} title="My Profile">
      <div className="mb-6 flex flex-col gap-4 rounded-2xl bg-candy-gradient p-4 text-white shadow-candy-lg sm:p-6 md:flex-row md:items-center">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl font-bold text-white backdrop-blur">
          {user.fullName.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-2xl font-bold">{user.fullName}</h2>
          <p className="text-white/80">@{user.username}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Shield className="h-3 w-3" /> {roleInfo.label}
            </span>
            <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold capitalize">
              {statusLabel(user.status)}
            </span>
          </div>
        </div>
        <div className="space-y-1 text-sm text-white/85 sm:shrink-0">
          <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-candy-mango" /> {user.email}</p>
          <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-candy-mango" /> {user.phone}</p>
          {user.branchName && (
            <p className="flex items-center gap-2"><Building2 className="h-4 w-4 text-candy-mango" /> {user.branchName}</p>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <PageCard title="Account Information">
          <InfoRow label="Username" value={user.username} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Role" value={roleInfo.label} />
          <InfoRow label="Branch" value={user.branchName ?? '—'} />
          <InfoRow label="Account Status" value={<span className="capitalize">{statusLabel(user.status)}</span>} />
          <InfoRow label="Account Created" value={formatDateTime(user.createdAt)} />
          {isMember && member && (
            <>
              <InfoRow label="Member Number" value={member.memberNumber} />
              <InfoRow label="Membership Status" value={<span className="capitalize">{statusLabel(member.status)}</span>} />
              <InfoRow label="Date Joined" value={formatDate(member.joinedAt)} />
            </>
          )}
        </PageCard>

        {isMember && member ? (
          <PageCard title="Membership Summary">
            <InfoRow label="Share Capital" value={formatMoney(member.shareCapital)} />
            <InfoRow label="Savings Balance" value={formatMoney(member.savingsBalance)} />
            <InfoRow label="Occupation" value={member.occupation || '—'} />
            <InfoRow label="Date of Birth" value={formatDate(member.dateOfBirth)} />
            <InfoRow label="Address" value={member.address || '—'} />
          </PageCard>
        ) : (
          <PageCard title="Work Information">
            <InfoRow label="Department" value={roleInfo.label} />
            <InfoRow label="Assigned Branch" value={user.branchName ?? 'Head Office'} />
            <InfoRow label="Employee Since" value={formatDate(user.createdAt)} />
            <InfoRow label="Contact Phone" value={user.phone} />
            <InfoRow label="System Access" value={<span className="capitalize">{statusLabel(user.status)}</span>} />
          </PageCard>
        )}
      </div>

      <PageCard title="Update Profile">
        {saved && (
          <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-800">
            Profile updated successfully.
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="form-label">Full Name</label>
              <input name="fullName" className="form-input" defaultValue={user.fullName} required />
            </div>
            <div>
              <label className="form-label">Phone</label>
              <input name="phone" className="form-input" defaultValue={user.phone} required />
            </div>
          </div>

          {isMember && member && (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="form-label">Date of Birth</label>
                  <input type="date" name="dateOfBirth" className="form-input" defaultValue={member.dateOfBirth ?? ''} />
                </div>
                <div>
                  <label className="form-label">Occupation</label>
                  <input name="occupation" className="form-input" defaultValue={member.occupation ?? ''} />
                </div>
              </div>
              <div>
                <label className="form-label">Address</label>
                <input name="address" className="form-input" defaultValue={member.address ?? ''} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="form-label">Member Number</label>
                  <input className="form-input bg-slate-50" value={member.memberNumber} disabled />
                </div>
                <div>
                  <label className="form-label">Membership Status</label>
                  <input className="form-input bg-slate-50 capitalize" value={member.status} disabled />
                </div>
              </div>
            </>
          )}

          {!isMember && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label">Username</label>
                <input className="form-input bg-slate-50" value={user.username} disabled />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input className="form-input bg-slate-50" value={user.email} disabled />
              </div>
            </div>
          )}

          <button type="submit" className="btn-primary inline-flex items-center gap-2">
            <User className="h-4 w-4" /> Save Changes
          </button>
        </form>
      </PageCard>
    </AppLayout>
  );
}
