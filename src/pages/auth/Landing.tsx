import { Link } from 'react-router-dom';
import {
  ArrowRight, BarChart3, DollarSign, Shield, Users, Sparkles,
  ClipboardList, TrendingUp, Building2, Zap,
} from 'lucide-react';
import { DeveloperCredit } from '@/components/DeveloperCredit';
import { useData } from '@/context/DataContext';
import { APP_NAME, ROLES } from '@/lib/constants';
import { formatMoney } from '@/lib/utils';

const features = [
  { icon: Users, title: 'Member Portal', desc: 'Savings, loans, share capital & statements in one place.' },
  { icon: DollarSign, title: 'Finance Hub', desc: 'Cashier, accountant & manager workflows linked end-to-end.' },
  { icon: Shield, title: 'Audit Ready', desc: 'Compliance checks, logs & transaction oversight built in.' },
  { icon: BarChart3, title: 'Live Analytics', desc: 'Role-based dashboards with real-time charts & insights.' },
];

export default function Landing() {
  const { getSetting, getSystemStats, state } = useData();
  const coopName = getSetting('cooperative_name', APP_NAME);
  const stats = getSystemStats();
  const roles = Object.values(ROLES);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-candy-sidebar text-white">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="home-orb home-orb-1" />
        <div className="home-orb home-orb-2" />
        <div className="home-orb home-orb-3" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,190,11,0.2),transparent_45%),radial-gradient(circle_at_70%_80%,rgba(255,107,53,0.25),transparent_50%)]" />
      </div>

      {/* Top nav */}
      <header className="relative z-20 flex items-center justify-between gap-3 px-4 py-4 sm:px-8 sm:py-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-candy-gradient text-lg font-black shadow-candy">C</div>
          <div className="min-w-0">
            <p className="truncate font-bold tracking-wide">CoopMS</p>
            <p className="truncate text-xs text-orange-100/70">{coopName}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/login" className="hidden rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur hover:bg-white/20 min-[480px]:inline-block">
            Sign In
          </Link>
          <Link to="/register" className="rounded-xl bg-candy-gradient px-4 py-2 text-sm font-bold text-white shadow-candy hover:brightness-110">
            Join
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-4 pb-12 pt-4 text-center sm:px-8 sm:pb-16 sm:pt-8">
        <div className="mx-auto max-w-4xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-100 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-candy-mango" />
            Cooperative ERP Platform
          </span>
          <h1 className="mb-4 bg-gradient-to-br from-white via-orange-100 to-amber-200 bg-clip-text text-3xl font-extrabold leading-tight text-transparent sm:text-5xl md:text-6xl">
            {coopName}
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-orange-100/90 sm:text-xl">
            One powerful system for membership, savings, loans, finance, audit, and reporting — built for every role in your cooperative.
          </p>

          <div className="mb-10 flex flex-col items-center justify-center gap-3 min-[480px]:flex-row min-[480px]:gap-4">
            <Link to="/login" className="inline-flex min-h-[48px] w-full min-w-[200px] items-center justify-center gap-2 rounded-2xl bg-candy-gradient px-8 py-3.5 text-base font-bold text-white shadow-candy-lg transition hover:scale-[1.02] hover:brightness-110 min-[480px]:w-auto">
              Sign In <ArrowRight className="h-5 w-5" />
            </Link>
            <Link to="/register" className="inline-flex min-h-[48px] w-full min-w-[200px] items-center justify-center gap-2 rounded-2xl border-2 border-white/30 bg-white/10 px-8 py-3.5 text-base font-semibold backdrop-blur transition hover:bg-white/20 min-[480px]:w-auto">
              Register as Member
            </Link>
          </div>

          {/* Live demo stats */}
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              { label: 'Active Members', value: stats.activeMembers, icon: Users },
              { label: 'Total Savings', value: formatMoney(stats.totalSavings), icon: DollarSign },
              { label: 'Loan Portfolio', value: formatMoney(stats.loanPortfolio), icon: TrendingUp },
              { label: 'System Users', value: state.users.length, icon: Building2 },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur-md sm:p-4">
                <Icon className="mx-auto mb-2 h-5 w-5 text-candy-mango" />
                <p className="text-lg font-extrabold sm:text-xl">{value}</p>
                <p className="text-[10px] font-medium uppercase tracking-wide text-orange-100/70 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 px-4 py-12 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-extrabold sm:text-3xl">Everything Your Co-op Needs</h2>
          <p className="mb-8 text-center text-sm text-orange-100/80 sm:text-base">Connected workflows from member signup to audit compliance</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="home-feature-card rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-candy-gradient shadow-candy">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="mb-1 font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-orange-100/75">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 roles */}
      <section className="relative z-10 px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-2 flex items-center justify-center gap-2 text-xl font-extrabold sm:text-2xl">
            <Zap className="h-5 w-5 text-candy-mango" /> 8 Connected Roles
          </h2>
          <p className="mb-6 text-sm text-orange-100/75">Demo accounts ready — sign in and explore every department</p>
          <div className="flex flex-wrap justify-center gap-2">
            {roles.map((r) => (
              <span key={r.folder} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur sm:text-sm">
                {r.label}
              </span>
            ))}
          </div>
          <Link to="/login" className="btn-primary mt-8 inline-flex gap-2 shadow-candy-lg">
            <ClipboardList className="h-4 w-4" /> Explore with Quick Access
          </Link>
        </div>
      </section>

      {/* Developer */}
      <section className="relative z-10 px-4 pb-10 pt-4 sm:px-8 sm:pb-14">
        <DeveloperCredit variant="hero" />
      </section>

      {/* Bottom bar */}
      <footer className="relative z-10 border-t border-white/10 px-4 py-4 text-center text-xs text-orange-100/60 sm:px-8">
        © {new Date().getFullYear()} {coopName} · CoopMS
      </footer>
    </div>
  );
}
