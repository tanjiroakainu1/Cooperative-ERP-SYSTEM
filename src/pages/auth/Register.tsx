import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '@/components/AuthLayout';
import { useData } from '@/context/DataContext';

export default function Register() {
  const { register } = useData();
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const result = register({
      username: String(fd.get('username')),
      email: String(fd.get('email')),
      password: String(fd.get('password')),
      fullName: String(fd.get('fullName')),
      phone: String(fd.get('phone') || ''),
      address: String(fd.get('address') || ''),
      dateOfBirth: String(fd.get('dateOfBirth') || '') || null,
      occupation: String(fd.get('occupation') || ''),
    });
    setMessage(result.message);
    setSuccess(result.ok);
  };

  return (
    <AuthLayout title="Register">
      <h2 className="mb-1 text-2xl font-bold text-coop-dark">Join the Cooperative</h2>
      <p className="mb-6 text-slate-500">Register as a new member</p>
      {message && (
        <div className={`mb-4 rounded-lg border-l-4 p-3 text-sm ${success ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-red-500 bg-red-50 text-red-700'}`}>
          {message}
        </div>
      )}
      {!success ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Full Name</label><input name="fullName" className="form-input" required /></div>
            <div><label className="form-label">Username</label><input name="username" className="form-input" required /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Email</label><input name="email" type="email" className="form-input" required /></div>
            <div><label className="form-label">Phone</label><input name="phone" className="form-input" /></div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="form-label">Date of Birth</label><input name="dateOfBirth" type="date" className="form-input" /></div>
            <div><label className="form-label">Occupation</label><input name="occupation" className="form-input" /></div>
          </div>
          <div><label className="form-label">Address</label><input name="address" className="form-input" /></div>
          <div><label className="form-label">Password</label><input name="password" type="password" className="form-input" required minLength={6} /></div>
          <button type="submit" className="btn-primary w-full">Submit Application</button>
        </form>
      ) : (
        <Link to="/login" className="btn-primary block w-full text-center">Go to Login</Link>
      )}
    </AuthLayout>
  );
}
