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
    soft: 'bg-succeeded-soft',
    solid: 'bg-succeeded',
    stripe: '',
  },
  failed: {
    label: 'Failed',
    icon: XCircle,
    text: 'text-failed',
    soft: 'bg-failed-soft',
    solid: 'bg-failed',
    stripe: 'border-l-4 border-l-failed',
  },
  running: {
    label: 'Running',
    icon: Loader2,
    text: 'text-running',
    soft: 'bg-running-soft',
    solid: 'bg-running',
    stripe: 'border-l-4 border-l-running',
  },
  queued: {
    label: 'Queued',
    icon: Clock,
    text: 'text-queued',
    soft: 'bg-queued-soft',
    solid: 'bg-queued',
    stripe: 'border-l-4 border-l-queued',
  },
  cancelled: {
    label: 'Cancelled',
    icon: AlertCircle,
    text: 'text-cancelled',
    soft: 'bg-cancelled-soft',
    solid: 'bg-cancelled',
    stripe: '',
  },
  skipped: {
    label: 'Skipped',
    icon: SkipForward,
    text: 'text-skipped',
    soft: 'bg-skipped-soft',
    solid: 'bg-skipped',
    stripe: '',
  },
  waiting: {
    label: 'Waiting',
    icon: Clock,
    text: 'text-waiting',
    soft: 'bg-waiting-soft',
    solid: 'bg-waiting',
    stripe: 'border-l-4 border-l-waiting',
  },
  unknown: {
    label: 'Unknown',
    icon: HelpCircle,
    text: 'text-unknown',
    soft: 'bg-unknown-soft',
    solid: 'bg-unknown',
    stripe: 'border-l-4 border-l-unknown',
  },
} as const;

export function getStatusConfig(status: WorkflowStatus) {
  return STATUS_CONFIG[status] || STATUS_CONFIG.unknown;
}
