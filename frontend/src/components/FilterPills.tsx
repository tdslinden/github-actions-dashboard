import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export interface FilterOption<Id extends string> {
  id: Id;
  label: string;
  icon: LucideIcon;
  iconClass: string;
  count: number;
}

interface FilterPillsProps<Id extends string> {
  options: FilterOption<Id>[];
  value: Id;
  onChange: (id: Id) => void;
}

export function FilterPills<Id extends string>({ options, value, onChange }: FilterPillsProps<Id>) {
  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap items-center gap-2">
      {options.map(({ id, label, icon: Icon, iconClass, count }) => {
        const isActive = value === id;
        return (
          <Button
            key={id}
            variant="outline"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            // An empty filter stays clickable while selected, so it never looks stuck
            disabled={count === 0 && !isActive}
            className={cn(
              'cursor-pointer rounded-full bg-surface px-3 text-ink-muted shadow-none duration-150',
              isActive && 'bg-interactive text-ink'
            )}
          >
            <Icon className={iconClass} />
            {label}
            <span className="text-xs tabular-nums">{count}</span>
          </Button>
        );
      })}
    </div>
  );
}
