import { formatDistanceToNow } from 'date-fns';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  lastUpdated: Date | null;
  hasError?: boolean;
}

export function Header({ lastUpdated, hasError }: HeaderProps) {
  return (
    <header className="mb-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-display text-3xl font-black text-balance">GitHub Actions Dashboard</h1>
        <ThemeToggle />
      </div>
      <p className="mt-1 flex items-center gap-2 font-mono text-xs text-ink-muted">
        <span
          aria-hidden="true"
          className={`size-2 rounded-full ${hasError ? 'bg-failed' : 'bg-succeeded'}`}
        />
        {lastUpdated
          ? `Last updated ${formatDistanceToNow(lastUpdated, { addSuffix: true })}`
          : 'Waiting for data'}
      </p>
    </header>
  );
}
