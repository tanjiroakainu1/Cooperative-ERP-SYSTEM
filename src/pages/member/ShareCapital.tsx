import { PieChart, AlertCircle } from 'lucide-react';
import { AppLayout, PageCard } from '@/components/AppLayout';
import { StatCard, StatsGrid } from '@/components/StatCard';
import { StatusBadge } from '@/components/StatusBadge';
import { useData, useSessionUser } from '@/context/DataContext';
import { formatMoney } from '@/lib/utils';

export default function ShareCapital() {
  const { getSetting } = useData();
  const user = useSessionUser();
  const member = user?.member;

  return (
    <AppLayout role="member" title="Share Capital">
      <StatsGrid>
        <StatCard label="Share Capital" value={formatMoney(member?.shareCapital ?? 0)} icon={PieChart} color="primary" />
        <StatCard label="Minimum Required" value={formatMoney(parseFloat(getSetting('min_share_capital', '1000')))} icon={AlertCircle} color="warning" />
      </StatsGrid>

      <PageCard title="Share Capital Information">
        <p className="mb-2 text-slate-600">Share capital represents your ownership stake in the cooperative. Visit the cashier to make share capital contributions.</p>
        <p><strong>Your Member Number:</strong> {member?.memberNumber ?? ''}</p>
        <p className="mt-2"><strong>Status:</strong> <StatusBadge status={member?.status ?? 'pending'} /></p>
      </PageCard>
    </AppLayout>
  );
}
