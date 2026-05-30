import { useEffect, useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Home, Users, Map, Settings, BarChart3, Database, ClipboardList, TrendingUp,
  Repeat, Calendar, UserPlus, FileText, CreditCard, PieChart, DollarSign,
  ArrowDown, ArrowUp, Receipt, List, Shield, Bell, Download, User,
  LogOut, Menu, X,
} from 'lucide-react';
import type { UserRole } from '@/types';
import { ROLES, ROLE_MENUS } from '@/lib/constants';
import { useData, useSessionUser } from '@/context/DataContext';
import { RoleQuickAccess } from '@/components/RoleQuickAccess';
import { RoleCharts } from '@/components/RoleCharts';
import { DeveloperCredit } from '@/components/DeveloperCredit';

const icons: Record<string, LucideIcon> = {
  dashboard: Home, users: Users, branches: Map, settings: Settings, reports: BarChart3,
  backup: Database, applications: ClipboardList, 'loans-savings': TrendingUp,
  transactions: Repeat, activities: Calendar, 'register-member': UserPlus,
  members: Users, repayments: CreditCard, balances: PieChart, payments: DollarSign,
  deposits: ArrowDown, withdrawals: ArrowUp, receipts: Receipt, collections: List,
  finances: DollarSign, statements: FileText, 'income-expenses': TrendingUp, budgets: PieChart,
  'audit-records': FileText, compliance: Shield, logs: List, profile: User,
  'apply-loan': FileText, savings: DollarSign, 'share-capital': PieChart,
  announcements: Bell, download: Download,
};

type LucideIcon = typeof Home;

export function AppLayout({ role, title, children }: { role: UserRole; title: string; children: React.ReactNode }) {
  const user = useSessionUser();
  const { logout } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const info = ROLES[role];
  const base = `/${info.folder}`;
  const isDashboard = location.pathname.endsWith('/dashboard');
  const isProfile = location.pathname.endsWith('/profile');

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  const handleLogout = () => {
    setSidebarOpen(false);
    logout();
    navigate('/login');
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen min-w-0 bg-candy-page">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-40 bg-coop-dark/50 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(100vw-1.5rem,18rem)] max-w-[85vw] flex-col bg-candy-sidebar text-white shadow-candy-lg transition-transform duration-300 ease-out lg:w-64 lg:max-w-none lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/15 px-4 py-4 sm:px-5 sm:py-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-candy-gradient text-lg font-extrabold text-white shadow-candy">C</div>
            <div className="min-w-0">
              <p className="truncate font-bold tracking-wide">CoopMS</p>
              <p className="truncate text-xs text-orange-100/80">{info.label}</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeSidebar}
            className="rounded-lg p-2 text-white/90 hover:bg-white/10 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto overscroll-contain p-3">
          {ROLE_MENUS[role].map((item) => {
            const Icon = icons[item.path] ?? Home;
            return (
              <NavLink
                key={item.path}
                to={`${base}/${item.path}`}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition touch-manipulation ${
                    isActive
                      ? 'bg-white/20 font-semibold shadow-candy ring-1 ring-white/20 border-l-2 border-candy-mango'
                      : 'text-orange-50/85 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden max-h-[38vh] shrink-0 flex-col overflow-hidden border-t border-white/10 p-4 lg:flex">
          <RoleQuickAccess variant="sidebar" currentRole={role} />
        </div>

        <div className="hidden shrink-0 border-t border-white/10 p-4 lg:block">
          <DeveloperCredit variant="sidebar" />
        </div>

        <div className="shrink-0 border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-candy-gradient text-sm font-bold text-white shadow-sm">
              {user?.fullName.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user?.fullName}</p>
              <p className="truncate text-xs text-white/60">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2 text-sm touch-manipulation hover:bg-red-500/30"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </aside>

      <main className="flex min-h-screen min-w-0 flex-1 flex-col lg:ml-64">
        <header className="sticky top-0 z-30 flex items-start justify-between gap-3 border-b border-orange-200/60 bg-white/85 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4 lg:px-8 lg:py-5">
          <div className="min-w-0 flex-1">
            <h1 className="truncate bg-gradient-to-r from-coop-dark to-coop bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">
              {title}
            </h1>
            <p className="truncate text-xs font-medium text-orange-600/70 sm:text-sm">{info.label}</p>
          </div>
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen(true)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-candy-gradient text-white shadow-candy touch-manipulation lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </header>

        <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {isDashboard && <RoleQuickAccess variant="dashboard" currentRole={role} />}
          {!isProfile && <RoleCharts role={role} />}
          {children}
          <DeveloperCredit variant="footer" />
        </div>
      </main>
    </div>
  );
}

export function PageCard({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="card mb-4 sm:mb-6">
      <div className="card-header">
        <h3 className="min-w-0 text-base font-semibold text-coop-dark sm:text-lg">{title}</h3>
        {action && <div className="w-full shrink-0 sm:w-auto">{action}</div>}
      </div>
      <div className="card-body">{children}</div>
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <p className="py-8 text-center text-sm text-slate-400 sm:py-12">{message}</p>;
}

export function WorkflowSteps({ steps, activeIndex }: { steps: string[]; activeIndex: number }) {
  return (
    <div className="mb-4 grid grid-cols-1 gap-2 overflow-hidden rounded-2xl bg-white/90 shadow-candy ring-1 ring-orange-200/60 min-[480px]:grid-cols-2 sm:mb-6 md:grid-cols-3 lg:grid-cols-5 lg:gap-0">
      {steps.map((step, i) => (
        <div
          key={step}
          className={`rounded-xl p-3 text-center lg:rounded-none lg:border-r lg:border-orange-100 lg:p-4 lg:last:border-r-0 ${
            i < activeIndex ? 'bg-gradient-to-b from-orange-100 to-amber-50' : i === activeIndex ? 'bg-gradient-to-b from-orange-50 to-white' : 'bg-white'
          }`}
        >
          <div
            className={`mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
              i < activeIndex ? 'bg-candy-gradient text-white' : i === activeIndex ? 'bg-coop text-white shadow-candy' : 'bg-orange-100 text-orange-400'
            }`}
          >
            {i + 1}
          </div>
          <small className="text-[10px] leading-tight text-slate-500 sm:text-xs">{step}</small>
        </div>
      ))}
    </div>
  );
}
