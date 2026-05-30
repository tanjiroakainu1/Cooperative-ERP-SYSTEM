const map: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-900 ring-1 ring-amber-200',
  under_review: 'bg-orange-100 text-orange-900 ring-1 ring-orange-200',
  approved: 'bg-gradient-to-r from-orange-100 to-amber-100 text-coop-dark ring-1 ring-orange-200',
  rejected: 'bg-red-100 text-red-800 ring-1 ring-red-200',
  active: 'bg-gradient-to-r from-orange-200 to-yellow-100 text-coop-dark ring-1 ring-orange-300',
  inactive: 'bg-orange-50 text-orange-400 ring-1 ring-orange-100',
  disbursed: 'bg-orange-100 text-coop ring-1 ring-orange-200',
  completed: 'bg-gradient-to-r from-candy-orange to-candy-tangerine text-white',
  recommended: 'bg-amber-100 text-amber-900 ring-1 ring-amber-200',
  paid: 'bg-coop/15 text-coop-dark ring-1 ring-coop/30',
  planned: 'bg-sky-100 text-sky-900 ring-1 ring-sky-200',
  ongoing: 'bg-gradient-to-r from-coop-light to-candy-orange text-white',
  cancelled: 'bg-red-100 text-red-700 ring-1 ring-red-200',
};

export function StatusBadge({ status }: { status: string }) {
  const cls = map[status] ?? 'bg-orange-50 text-orange-600 ring-1 ring-orange-100';
  const label = status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${cls}`}>{label}</span>;
}
