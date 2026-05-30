import type { LucideIcon } from 'lucide-react';

const colors: Record<string, string> = {
  primary: 'bg-gradient-to-br from-orange-100 to-amber-100 text-coop',
  success: 'bg-gradient-to-br from-orange-200 to-yellow-100 text-coop-dark',
  warning: 'bg-gradient-to-br from-amber-100 to-orange-200 text-orange-800',
  danger: 'bg-gradient-to-br from-red-100 to-orange-100 text-red-700',
  info: 'bg-gradient-to-br from-orange-50 to-amber-100 text-coop-light',
  accent: 'bg-candy-gradient text-white',
};

export function StatCard({
  label,
  value,
  icon: Icon,
  color = 'primary',
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color?: keyof typeof colors;
}) {
  return (
    <div className="card flex min-w-0 items-center gap-3 p-4 transition hover:-translate-y-1 hover:shadow-candy-lg sm:gap-4 sm:p-5">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm sm:h-12 sm:w-12 ${colors[color]}`}>
        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[10px] font-bold uppercase tracking-wide text-orange-600/70 sm:text-xs">{label}</p>
        <p className="truncate bg-gradient-to-r from-coop-dark to-coop bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">{value}</p>
      </div>
    </div>
  );
}

export function StatsGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 grid min-w-0 grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:mb-6 sm:gap-4 xl:grid-cols-3 2xl:grid-cols-4">
      {children}
    </div>
  );
}
