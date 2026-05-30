import { FormEvent, useState } from 'react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { useData } from '@/context/DataContext';

export default function RegisterMember() {
  const { register } = useData();
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const result = register({
      username: String(fd.get('username')),
      email: String(fd.get('email')),
      password: String(fd.get('password')),
      fullName: String(fd.get('fullName')),
      phone: String(fd.get('phone')),
      address: String(fd.get('address')),
      dateOfBirth: String(fd.get('dateOfBirth')) || null,
      occupation: String(fd.get('occupation')),
    });
    if (result.ok) {
      setMessage(result.message);
      setError('');
      e.currentTarget.reset();
    } else {
      setError(result.message);
      setMessage('');
    }
  };

  return (
    <AppLayout role="membership_officer" title="Register Member">
      {message && <div className="mb-4 rounded-lg border-l-4 border-emerald-500 bg-emerald-50 p-3 text-sm text-emerald-700">{message}</div>}
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}

      <PageCard title="New Member Registration">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Full Name</label><input name="fullName" className="form-input" required /></div>
            <div><label className="form-label">Username</label><input name="username" className="form-input" required /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Email</label><input type="email" name="email" className="form-input" required /></div>
            <div><label className="form-label">Phone</label><input name="phone" className="form-input" /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Date of Birth</label><input type="date" name="dateOfBirth" className="form-input" /></div>
            <div><label className="form-label">Occupation</label><input name="occupation" className="form-input" /></div>
          </div>
          <div><label className="form-label">Address</label><input name="address" className="form-input" /></div>
          <div><label className="form-label">Password</label><input type="password" name="password" className="form-input" required minLength={6} /></div>
          <button type="submit" className="btn-primary">Register Member</button>
        </form>
      </PageCard>
    </AppLayout>
  );
}
