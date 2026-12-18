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
    border: 'border-succeeded',
  },
  failed: {
    label: 'Failed',
    icon: XCircle,
    text: 'text-failed',
    soft: 'bg-failed/15',
    solid: 'bg-failed',
    border: 'border-failed',
  },
  running: {
    label: 'Running',
    icon: Loader2,
    text: 'text-running',
    soft: 'bg-running/15',
    solid: 'bg-running',
    border: 'border-running',
  },
  queued: {
    label: 'Queued',
    icon: Clock,
    text: 'text-queued',
    soft: 'bg-queued/15',
    solid: 'bg-queued',
    border: 'border-queued',
  },
  cancelled: {
    label: 'Cancelled',
    icon: AlertCircle,
    text: 'text-cancelled',
    soft: 'bg-cancelled/15',
    solid: 'bg-cancelled',
    border: 'border-cancelled',
  },
  skipped: {
    label: 'Skipped',
    icon: SkipForward,
    text: 'text-skipped',
    soft: 'bg-skipped/15',
    solid: 'bg-skipped',
    border: 'border-skipped',
  },
  waiting: {
    label: 'Waiting',
    icon: Clock,
    text: 'text-waiting',
    soft: 'bg-waiting/15',
    solid: 'bg-waiting',
    border: 'border-waiting',
  },
  unknown: {
    label: 'Unknown',
    icon: HelpCircle,
    text: 'text-unknown',
    soft: 'bg-unknown/15',
    solid: 'bg-unknown',
    border: 'border-unknown',
  },
} as const;

export function getStatusConfig(status: WorkflowStatus) {
  return STATUS_CONFIG[status] || STATUS_CONFIG.unknown;
}
