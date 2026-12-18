import type { LucideIcon } from 'lucide-react';
import type { WorkflowSummary } from '@/types/workflow';
import { STATUS_GROUPS, matchesStatusFilter, type StatusFilter } from '@/config/statusGroups';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

interface SummaryBarProps {
  workflows: WorkflowSummary[];
  activeFilter: StatusFilter;
  onFilterChange: (filter: StatusFilter) => void;
}

interface FilterPillProps {
  icon: LucideIcon;
  iconClass: string;
  label: string;
  count: number;
  isActive: boolean;
  onClick: () => void;
}

function FilterPill({ icon: Icon, iconClass, label, count, isActive, onClick }: FilterPillProps) {
  return (
    <Button
      variant="outline"
      onClick={onClick}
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
}

export function SummaryBar({ workflows, activeFilter, onFilterChange }: SummaryBarProps) {
  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap items-center gap-2">
      {STATUS_GROUPS.map((group) => (
        <FilterPill
          key={group.id}
          icon={group.icon}
          iconClass={group.iconClass}
          label={group.label}
          count={workflows.filter((wf) => matchesStatusFilter(wf.status, group.id)).length}
          isActive={activeFilter === group.id}
          onClick={() => onFilterChange(group.id)}
        />
      ))}
    </div>
  );
}
