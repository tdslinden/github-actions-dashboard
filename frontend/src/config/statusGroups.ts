import {
  CheckCircle2,
  Circle,
  CircleEllipsis,
  Loader2,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import type { WorkflowStatus } from '@/types/workflow';

export type StatusFilter = 'all' | 'failed' | 'in_progress' | 'succeeded' | 'other';

interface StatusGroup {
  id: StatusFilter;
  label: string;
  icon: LucideIcon;
  iconClass: string;
  // null matches every status
  statuses: WorkflowStatus[] | null;
}

// Cards still show the exact status; these only group the filter pills
export const STATUS_GROUPS: StatusGroup[] = [
  { id: 'all', label: 'All', icon: Circle, iconClass: 'text-ink', statuses: null },
  { id: 'failed', label: 'Failed', icon: XCircle, iconClass: 'text-failed', statuses: ['failed'] },
  {
    id: 'in_progress',
    label: 'In progress',
    icon: Loader2,
    iconClass: 'text-running',
    statuses: ['running', 'queued', 'waiting'],
  },
  {
    id: 'succeeded',
    label: 'Succeeded',
    icon: CheckCircle2,
    iconClass: 'text-succeeded',
    statuses: ['succeeded'],
  },
  {
    id: 'other',
    label: 'Other',
    icon: CircleEllipsis,
    iconClass: 'text-unknown',
    statuses: ['cancelled', 'skipped', 'unknown'],
  },
];

export function matchesStatusFilter(status: WorkflowStatus, filter: StatusFilter): boolean {
  const group = STATUS_GROUPS.find((g) => g.id === filter);
  return !group?.statuses || group.statuses.includes(status);
}
