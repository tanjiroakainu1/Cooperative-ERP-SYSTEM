import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

interface PublicHomeLinkProps {
  className?: string;
  variant?: 'light' | 'dark' | 'outline';
}

export function PublicHomeLink({ className = '', variant = 'outline' }: PublicHomeLinkProps) {
  const styles = {
    outline: 'border-2 border-coop/25 bg-white/90 text-coop hover:border-coop hover:bg-coop hover:text-white shadow-sm',
    light: 'border border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur',
    dark: 'border-2 border-coop bg-coop text-white hover:bg-coop-light shadow-candy',
  };

  return (
    <Link
      to="/"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition touch-manipulation ${styles[variant]} ${className}`}
    >
      <Home className="h-4 w-4 shrink-0" />
      Home
    </Link>
  );
}
