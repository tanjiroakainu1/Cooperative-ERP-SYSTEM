import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useSessionUser } from '@/context/DataContext';
import type { UserRole } from '@/types';
import { ROLE_DASHBOARDS } from '@/lib/constants';

export function ProtectedRoute({ roles, children }: { roles: UserRole[]; children: ReactNode }) {
  const user = useSessionUser();
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={ROLE_DASHBOARDS[user.role]} replace />;
  return <>{children}</>;
}

export function GuestRoute({ children }: { children: ReactNode }) {
  const user = useSessionUser();
  if (user) return <Navigate to={ROLE_DASHBOARDS[user.role]} replace />;
  return <>{children}</>;
}
