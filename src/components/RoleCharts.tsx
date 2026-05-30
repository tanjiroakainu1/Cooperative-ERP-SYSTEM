import { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Sparkles } from 'lucide-react';
import type { UserRole } from '@/types';
import { useData, useSessionUser } from '@/context/DataContext';
import { useChartHeight, useMediaQuery } from '@/hooks/useMediaQuery';
import { buildRoleCharts, type RoleChartConfig } from '@/lib/chartData';
import { CANDY_COLORS } from '@/lib/chartTheme';
import { formatMoney } from '@/lib/utils';

function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string; payload: { fill?: string } }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const display = val >= 1000 ? formatMoney(val) : val.toLocaleString();
  return (
    <div className="rounded-xl border border-orange-200 bg-white/95 px-3 py-2 shadow-candy backdrop-blur">
      <p className="text-xs font-bold text-coop-dark">{label ?? payload[0].name}</p>
      <p className="text-sm font-extrabold text-coop">{display}</p>
    </div>
  );
}

function RoleChart({ config, height }: { config: RoleChartConfig; height: number }) {
  const { data, type } = config;
  const isMobile = useMediaQuery('(max-width: 639px)');

  if (!data.length || data.every((d) => d.value === 0)) {
    return <div className="flex items-center justify-center text-sm text-orange-400" style={{ height }}>No chart data yet</div>;
  }

  const pieInner = isMobile ? 35 : 45;
  const pieOuter = isMobile ? 65 : 78;

  const common = (
    <>
      <CartesianGrid strokeDasharray="4 4" stroke="#fed7aa" opacity={0.6} />
      <XAxis dataKey="name" tick={{ fontSize: isMobile ? 9 : 10, fill: '#9a3412' }} axisLine={{ stroke: '#fdba74' }} interval={0} angle={isMobile ? -25 : 0} textAnchor={isMobile ? 'end' : 'middle'} height={isMobile ? 50 : 30} />
      <YAxis tick={{ fontSize: isMobile ? 9 : 10, fill: '#9a3412' }} axisLine={{ stroke: '#fdba74' }} width={isMobile ? 36 : 48} />
      <Tooltip content={<ChartTooltip />} />
    </>
  );

  return (
    <ResponsiveContainer width="100%" height={height}>
      {type === 'bar' ? (
        <BarChart data={data} margin={{ top: 8, right: 4, left: isMobile ? -8 : 0, bottom: isMobile ? 8 : 0 }}>
          {common}
          <Bar dataKey="value" radius={[10, 10, 0, 0]} animationDuration={1200}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={entry.fill ?? CANDY_COLORS[i % CANDY_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      ) : type === 'pie' ? (
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={pieInner} outerRadius={pieOuter} paddingAngle={4} animationDuration={1400}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={entry.fill ?? CANDY_COLORS[i % CANDY_COLORS.length]} stroke="#fff7ed" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
          <Legend wrapperStyle={{ fontSize: isMobile ? 9 : 10 }} layout={isMobile ? 'horizontal' : 'horizontal'} />
        </PieChart>
      ) : type === 'area' ? (
        <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`grad-${config.id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF6B35" stopOpacity={0.8} />
              <stop offset="100%" stopColor="#FFBE0B" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          {common}
          <Area type="monotone" dataKey="value" stroke="#FF6B35" strokeWidth={3} fill={`url(#grad-${config.id})`} animationDuration={1500} />
        </AreaChart>
      ) : type === 'line' ? (
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          {common}
          <Line type="monotone" dataKey="value" stroke="#FF8500" strokeWidth={3} dot={{ fill: '#FF6B35', r: 5 }} activeDot={{ r: 7, fill: '#FFBE0B' }} animationDuration={1300} />
        </LineChart>
      ) : (
        <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={data} startAngle={180} endAngle={0}>
          <RadialBar background dataKey="value" cornerRadius={12} animationDuration={1600}>
            {data.map((entry, i) => (
              <Cell key={entry.name} fill={entry.fill ?? CANDY_COLORS[i % CANDY_COLORS.length]} />
            ))}
          </RadialBar>
          <Tooltip content={<ChartTooltip />} />
          <Legend wrapperStyle={{ fontSize: 10 }} iconSize={8} />
        </RadialBarChart>
      )}
    </ResponsiveContainer>
  );
}

interface RoleChartsProps {
  role: UserRole;
}

export function RoleCharts({ role }: RoleChartsProps) {
  const { state } = useData();
  const user = useSessionUser();
  const chartHeight = useChartHeight();
  const charts = useMemo(() => buildRoleCharts(role, state, user), [role, state, user]);

  const visible = charts;

  return (
    <section className="mb-6 min-w-0 sm:mb-8">
      <div className="mb-3 flex flex-col gap-2 sm:mb-4 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-coop-candy sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0" /> Live Analytics
          </p>
          <h2 className="bg-gradient-to-r from-coop-dark via-coop to-coop-light bg-clip-text text-lg font-extrabold text-transparent sm:text-xl md:text-2xl">
            Analytics Overview
          </h2>
        </div>
        <span className="w-fit rounded-full bg-candy-gradient px-3 py-1 text-[10px] font-bold text-white shadow-candy sm:text-xs">
          {visible.length} visual insights
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 min-w-0 sm:gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {visible.map((config) => (
          <div key={config.id} className="chart-card min-w-0">
            <div className="chart-card-header">
              <h3 className="truncate text-sm font-bold text-coop-dark">{config.title}</h3>
              <p className="truncate text-xs text-orange-600/80">{config.subtitle}</p>
            </div>
            <div className="min-w-0 p-2 pt-1 sm:p-3 sm:pt-2">
              <RoleChart config={config} height={chartHeight} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
