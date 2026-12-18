import { Search, X } from 'lucide-react';
import { Input } from './ui/input';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}

export function SearchBar({ value, onChange, placeholder }: SearchBarProps) {
  return (
    <div className="relative ml-auto w-full max-w-sm">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink-muted" />
      <Input
        className="rounded-full bg-surface px-10 text-ink shadow-none"
        type="text"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-ink-muted outline-none focus-visible:ring-2 focus-visible:ring-focus"
          aria-label="Clear search"
          onClick={() => onChange('')}
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
