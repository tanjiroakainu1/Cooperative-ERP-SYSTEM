import { useNavigate } from 'react-router-dom';
import { LogIn, Zap } from 'lucide-react';
import { useData, useSessionUser } from '@/context/DataContext';
import { DEMO_PASSWORD, ROLE_DASHBOARDS } from '@/lib/constants';
import { ROLE_BUTTON_COLORS, ROLE_QUICK_ACCESS } from '@/lib/seedData';
import type { UserRole } from '@/types';

interface RoleQuickAccessProps {
  variant?: 'login' | 'sidebar' | 'dashboard';
  currentRole?: UserRole;
}

export function RoleQuickAccess({ variant = 'login', currentRole }: RoleQuickAccessProps) {
  const { login } = useData();
  const sessionUser = useSessionUser();
  const navigate = useNavigate();
  const activeRole = currentRole ?? sessionUser?.role;

  const handleQuickLogin = (username: string) => {
    const result = login(username, DEMO_PASSWORD);
    if (result.ok && result.role) {
      navigate(ROLE_DASHBOARDS[result.role]);
    }
  };

  if (variant === 'sidebar') {
    return (
      <div className="mb-3 border-b border-white/10 pb-3">
        <p className="mb-2 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-white/60">
          <Zap className="h-3 w-3" /> Quick Access
        </p>
        <div className="flex max-h-40 flex-col gap-1 overflow-y-auto">
          {ROLE_QUICK_ACCESS.map((item) => (
            <button
              key={item.username}
              type="button"
              onClick={() => handleQuickLogin(item.username)}
              disabled={sessionUser?.username === item.username}
              className={`rounded-md px-2 py-1.5 text-left text-xs transition ${
                sessionUser?.username === item.username
                  ? 'bg-white/25 font-semibold text-candy-mango ring-1 ring-white/30'
                  : 'text-orange-50/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'dashboard') {
    return (
      <div className="card mb-6">
        <div className="card-header flex-col items-start gap-2 sm:flex-row sm:items-center">
          <h3 className="flex min-w-0 flex-wrap items-center gap-2 text-base font-semibold text-coop-dark sm:text-lg">
            <Zap className="h-5 w-5 shrink-0 text-coop-candy" />
            <span className="min-w-0">Quick Access — Switch Role</span>
          </h3>
          <span className="text-[10px] text-slate-500 sm:text-xs">Demo · password: {DEMO_PASSWORD}</span>
        </div>
        <div className="card-body">
          <p className="mb-4 text-sm text-slate-600">
            Instantly log in as any role to explore linked demo data across the cooperative workflow.
          </p>
          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ROLE_QUICK_ACCESS.map((item) => {
              const isActive = activeRole === item.role && sessionUser?.username === item.username;
              return (
                <button
                  key={item.username}
                  type="button"
                  onClick={() => handleQuickLogin(item.username)}
                  className={`rounded-xl border-2 p-4 text-left transition hover:shadow-md ${
                    isActive
                      ? 'border-coop bg-gradient-to-br from-orange-50 to-amber-50 ring-2 ring-coop/30'
                      : 'border-orange-200 bg-white hover:border-coop/50 hover:shadow-candy'
                  }`}
                >
                  <span className={`mb-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${ROLE_BUTTON_COLORS[item.role]}`}>
                    {item.label}
                  </span>
                  <p className="font-semibold text-slate-800">{item.fullName}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.demoData}</p>
                  {!isActive && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-coop">
                      <LogIn className="h-3 w-3" /> Switch to this role
                    </span>
                  )}
                  {isActive && <span className="mt-2 inline-block text-xs font-semibold text-coop">Currently active</span>}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // login variant
  return (
    <div className="mt-6 border-t border-slate-200 pt-6">
      <p className="mb-1 flex items-center justify-center gap-2 text-sm font-semibold text-coop-dark">
        <Zap className="h-4 w-4 text-coop-candy" />
        Quick Access — All Roles
      </p>
      <p className="mb-4 text-center text-xs text-slate-500">
        One-click login with inserted demo data · password: <strong>{DEMO_PASSWORD}</strong>
      </p>
      <div className="grid grid-cols-1 gap-2 min-[480px]:grid-cols-2">
        {ROLE_QUICK_ACCESS.map((item) => (
          <button
            key={item.username}
            type="button"
            onClick={() => handleQuickLogin(item.username)}
            className={`rounded-xl px-3 py-3 text-left transition hover:shadow-md ${ROLE_BUTTON_COLORS[item.role]}`}
          >
            <span className="block text-sm font-bold">{item.label}</span>
            <span className="block text-xs opacity-90">{item.fullName}</span>
            <span className="mt-1 block text-[10px] opacity-75">{item.demoData}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
