import { Code2, Heart, Sparkles, Star } from 'lucide-react';
import { DEVELOPER } from '@/lib/constants';

type DeveloperCreditVariant = 'footer' | 'sidebar' | 'badge' | 'hero';

interface DeveloperCreditProps {
  variant?: DeveloperCreditVariant;
  className?: string;
}

export function DeveloperCredit({ variant = 'footer', className = '' }: DeveloperCreditProps) {
  const isPublicVariant = variant === 'hero' || variant === 'badge' || variant === 'sidebar';
  if (isPublicVariant && !DEVELOPER.showOnPublicPages) return null;
  if (!isPublicVariant && !DEVELOPER.showInUI) return null;

  if (variant === 'hero') {
    return (
      <div className={`developer-credit-hero ${className}`}>
        <div className="developer-credit-glow mx-auto max-w-lg rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-md sm:p-6">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4 text-candy-mango animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-100/90 sm:text-xs">
              System Developer
            </span>
            <Sparkles className="h-4 w-4 text-candy-mango animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <div className="developer-avatar flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-candy-gradient text-xl font-black text-white shadow-candy-lg ring-2 ring-white/30">
              {DEVELOPER.initials}
            </div>
            <div className="text-center sm:text-left">
              <p className="developer-name-shimmer text-2xl font-extrabold sm:text-3xl">{DEVELOPER.name}</p>
              <p className="mt-1 flex flex-wrap items-center justify-center gap-1.5 text-sm font-semibold text-orange-100 sm:justify-start">
                <Code2 className="h-4 w-4 text-candy-mango" />
                {DEVELOPER.title}
              </p>
              <p className="mt-1 text-xs text-orange-100/80">{DEVELOPER.role} · CoopMS {DEVELOPER.year}</p>
            </div>
          </div>
          <p className="mt-4 text-center text-sm leading-relaxed text-orange-100/80">{DEVELOPER.tagline}</p>
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`developer-credit-sidebar rounded-xl bg-white/10 p-3 ring-1 ring-white/15 ${className}`}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-candy-gradient text-xs font-black text-white shadow-sm">
            {DEVELOPER.initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-bold uppercase tracking-wider text-orange-100/70">Developer</p>
            <p className="truncate text-sm font-bold text-white">{DEVELOPER.name}</p>
          </div>
          <Star className="ml-auto h-3.5 w-3.5 shrink-0 text-candy-mango" fill="currentColor" />
        </div>
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div className={`developer-credit-badge mt-6 text-center ${className}`}>
        <div className="inline-flex flex-col items-center gap-2 rounded-2xl border border-orange-200/80 bg-gradient-to-br from-orange-50 via-white to-amber-50 px-4 py-3 shadow-sm sm:flex-row sm:gap-3 sm:px-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-candy-gradient text-sm font-black text-white shadow-candy">
            {DEVELOPER.initials}
          </div>
          <div className="text-center sm:text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest text-coop/70">Developed by</p>
            <p className="developer-name-shimmer-dark text-base font-extrabold">{DEVELOPER.name}</p>
            <p className="text-xs font-medium text-orange-600/80">{DEVELOPER.role} · CoopMS {DEVELOPER.year}</p>
          </div>
          <Heart className="hidden h-4 w-4 text-coop-candy sm:block" fill="currentColor" />
        </div>
      </div>
    );
  }

  // footer — all authenticated role pages
  return (
    <footer className={`developer-credit-footer mt-8 border-t border-orange-200/60 pt-6 sm:mt-10 ${className}`}>
      <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-orange-50 via-white to-amber-50 p-4 ring-1 ring-orange-200/50 shadow-sm sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="developer-avatar flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-candy-gradient text-sm font-black text-white shadow-candy ring-2 ring-orange-200/50">
              {DEVELOPER.initials}
            </div>
            <div>
              <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-coop/60">
                <Sparkles className="h-3 w-3 text-coop-candy" />
                System Developer
              </p>
              <p className="developer-name-shimmer-dark text-lg font-extrabold leading-tight sm:text-xl">{DEVELOPER.name}</p>
              <p className="text-xs font-medium text-orange-600/75">{DEVELOPER.title}</p>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <p className="max-w-xs text-xs leading-relaxed text-orange-700/70 sm:text-right">{DEVELOPER.tagline}</p>
            <p className="flex items-center gap-1 text-[10px] font-semibold text-orange-500/80 sm:justify-end">
              <Heart className="h-3 w-3 text-coop-candy" fill="currentColor" />
              CoopMS © {DEVELOPER.year} · Built by {DEVELOPER.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
