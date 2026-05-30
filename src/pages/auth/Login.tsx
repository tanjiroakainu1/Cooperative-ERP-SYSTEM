import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthLayout } from '@/components/AuthLayout';
import { RoleQuickAccess } from '@/components/RoleQuickAccess';
import { useData } from '@/context/DataContext';
import { DEMO_PASSWORD, ROLE_DASHBOARDS } from '@/lib/constants';

export default function Login() {
  const { login } = useData();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fd = new FormData(e.target as HTMLFormElement);
    const result = login(String(fd.get('username')), String(fd.get('password')));
    if (result.ok && result.role) {
      navigate(ROLE_DASHBOARDS[result.role]);
    } else {
      setError(result.message || 'Login failed');
    }
  };

  return (
    <AuthLayout title="Login" wide>
      <h2 className="mb-1 text-2xl font-bold text-coop-dark">Welcome Back</h2>
      <p className="mb-6 text-slate-500">Sign in to your cooperative account</p>
      {error && <div className="mb-4 rounded-lg border-l-4 border-red-500 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="form-label">Username or Email</label>
          <input name="username" className="form-input" required placeholder="Enter username or email" />
        </div>
        <div>
          <label className="form-label">Password</label>
          <input name="password" type="password" className="form-input" required placeholder={`Enter password (${DEMO_PASSWORD})`} defaultValue="" />
        </div>
        <button type="submit" className="btn-primary w-full">Sign In</button>
      </form>
      <RoleQuickAccess variant="login" />
    </AuthLayout>
  );
}
