import { Circle, type LucideIcon } from 'lucide-react';
import type { WorkflowStatus, WorkflowSummary } from '@/types/workflow';
import { getStatusConfig } from '@/config/statusStyles';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';

interface SummaryBarProps {
  workflows: WorkflowSummary[];
  activeFilter: WorkflowStatus | 'all';
  onFilterChange: (status: WorkflowStatus | 'all') => void;
}

const statuses: WorkflowStatus[] = [
  'succeeded',
  'failed',
  'cancelled',
  'running',
  'waiting',
  'queued',
  'skipped',
  'unknown',
];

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
  const counts = workflows.reduce(
    (acc, workflow) => {
      acc[workflow.status] = (acc[workflow.status] || 0) + 1;
      return acc;
    },
    {} as Record<WorkflowStatus, number>
  );

  return (
    <div role="group" aria-label="Filter by status" className="flex flex-wrap items-center gap-2">
      <FilterPill
        icon={Circle}
        iconClass="text-ink"
        label="All"
        count={workflows.length}
        isActive={activeFilter === 'all'}
        onClick={() => onFilterChange('all')}
      />
      {statuses.map((status) => {
        const config = getStatusConfig(status);
        return (
          <FilterPill
            key={status}
            icon={config.icon}
            iconClass={config.text}
            label={config.label}
            count={counts[status] ?? 0}
            isActive={activeFilter === status}
            onClick={() => onFilterChange(status)}
          />
        );
      })}
    </div>
  );
}
