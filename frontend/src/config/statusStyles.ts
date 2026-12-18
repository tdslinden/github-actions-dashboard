import {
  CheckCircle2,
  XCircle,
  Loader2,
  Clock,
  AlertCircle,
  SkipForward,
  HelpCircle,
} from 'lucide-react';
import type { WorkflowStatus } from '@/types/workflow';

export const STATUS_CONFIG = {
  succeeded: {
    label: 'Succeeded',
    icon: CheckCircle2,
    text: 'text-succeeded',
    soft: 'bg-succeeded/15',
    solid: 'bg-succeeded',
    stripe: '',
  },
  failed: {
    label: 'Failed',
    icon: XCircle,
    text: 'text-failed',
    soft: 'bg-failed/15',
    solid: 'bg-failed',
    stripe: 'border-l-4 border-l-failed',
  },
  running: {
    label: 'Running',
    icon: Loader2,
    text: 'text-running',
    soft: 'bg-running/15',
    solid: 'bg-running',
    stripe: 'border-l-4 border-l-running',
  },
  queued: {
    label: 'Queued',
    icon: Clock,
    text: 'text-queued',
    soft: 'bg-queued/15',
    solid: 'bg-queued',
    stripe: 'border-l-4 border-l-queued',
  },
  cancelled: {
    label: 'Cancelled',
    icon: AlertCircle,
    text: 'text-cancelled',
    soft: 'bg-cancelled/15',
    solid: 'bg-cancelled',
    stripe: '',
  },
  skipped: {
    label: 'Skipped',
    icon: SkipForward,
    text: 'text-skipped',
    soft: 'bg-skipped/15',
    solid: 'bg-skipped',
    stripe: '',
  },
  waiting: {
    label: 'Waiting',
    icon: Clock,
    text: 'text-waiting',
    soft: 'bg-waiting/15',
    solid: 'bg-waiting',
    stripe: 'border-l-4 border-l-waiting',
  },
  unknown: {
    label: 'Unknown',
    icon: HelpCircle,
    text: 'text-unknown',
    soft: 'bg-unknown/15',
    solid: 'bg-unknown',
    stripe: 'border-l-4 border-l-unknown',
  },
} as const;

export function getStatusConfig(status: WorkflowStatus) {
  return STATUS_CONFIG[status] || STATUS_CONFIG.unknown;
}
