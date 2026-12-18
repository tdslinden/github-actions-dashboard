import { LayoutGrid, Server } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

export type View = 'workflows' | 'runners';

const views = [
  { id: 'workflows', label: 'Workflows', icon: LayoutGrid },
  { id: 'runners', label: 'Runners', icon: Server },
] as const;

interface ViewSwitchProps {
  value: View;
  onChange: (view: View) => void;
}

export function ViewSwitch({ value, onChange }: ViewSwitchProps) {
  return (
    <nav aria-label="View" className="mb-8 flex w-fit gap-1 rounded-full border p-1">
      {views.map(({ id, label, icon: Icon }) => (
        <Button
          key={id}
          variant="ghost"
          onClick={() => onChange(id)}
          aria-current={value === id ? 'page' : undefined}
          className={cn(
            'cursor-pointer rounded-full px-4 text-ink-muted duration-150',
            value === id && 'bg-interactive text-ink'
          )}
        >
          <Icon />
          {label}
        </Button>
      ))}
    </nav>
  );
}
