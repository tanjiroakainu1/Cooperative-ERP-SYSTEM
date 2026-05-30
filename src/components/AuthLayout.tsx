import { Link } from 'react-router-dom';
import { Users, DollarSign, Shield, BarChart3 } from 'lucide-react';
import { useData } from '@/context/DataContext';
import { DeveloperCredit } from '@/components/DeveloperCredit';
import { PublicHomeLink } from '@/components/PublicHomeLink';

export function AuthLayout({ title, children, wide = false }: { title: string; children: React.ReactNode; wide?: boolean }) {
  const { getSetting } = useData();
  const coopName = getSetting('cooperative_name', 'Cooperative Management System');

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-center bg-candy-sidebar p-12 text-white lg:flex">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-candy-gradient text-3xl font-extrabold text-white shadow-candy-lg">C</div>
        <h1 className="mb-2 text-3xl font-bold">{coopName}</h1>
        <p className="mb-10 text-white/85">Integrated Cooperative Management Platform</p>
        <div className="space-y-3">
          {[
            { icon: Users, text: 'Member Management' },
            { icon: DollarSign, text: 'Savings & Loans' },
            { icon: Shield, text: 'Audit & Compliance' },
            { icon: BarChart3, text: 'Real-time Reports' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
              <Icon className="h-5 w-5 text-candy-mango" />
              {text}
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm text-white/70">
          Use Quick Access on the login page to jump into any role with pre-loaded demo data.
        </p>
        <div className="mt-8">
          <DeveloperCredit variant="sidebar" />
        </div>
      </div>
      <div className="flex min-h-screen flex-col items-center justify-center bg-candy-page p-4 sm:p-6 lg:p-8">
        <div className={`w-full min-w-0 flex-1 flex flex-col justify-center ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
          <h2 className="mb-1 bg-gradient-to-r from-coop-dark to-coop bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl lg:hidden">{coopName}</h2>
          <div className="rounded-2xl bg-white/90 p-5 shadow-candy-lg ring-1 ring-orange-200/60 backdrop-blur sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <PublicHomeLink />
              <p className="text-xs font-medium text-orange-600/70 lg:hidden">{title}</p>
            </div>
            <div className="mb-6 flex gap-2">
              <Link to="/login" className={`flex-1 rounded-xl py-2 text-center text-sm font-semibold transition ${title === 'Login' ? 'bg-candy-gradient text-white shadow-candy' : 'bg-orange-50 text-orange-700'}`}>Login</Link>
              <Link to="/register" className={`flex-1 rounded-xl py-2 text-center text-sm font-semibold transition ${title === 'Register' ? 'bg-candy-gradient text-white shadow-candy' : 'bg-orange-50 text-orange-700'}`}>Register</Link>
            </div>
            {children}
          </div>
          <DeveloperCredit variant="badge" />
        </div>
      </div>
    </div>
  );
}
