import { formatDistanceToNow } from 'date-fns';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  lastUpdated: Date | null;
}

export function Header({ lastUpdated }: HeaderProps) {
  return (
    <div className="mb-4">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-3xl font-bold mb-2">GitHub Actions Dashboard</h1>
        <ThemeToggle />
      </div>
      <p className="text-ink-muted">
        Last updated: {lastUpdated && formatDistanceToNow(lastUpdated, { addSuffix: true })}
      </p>
    </div>
  );
}
