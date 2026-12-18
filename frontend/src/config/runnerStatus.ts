import { Activity, CircleDot, CircleOff } from 'lucide-react';

// Listed in the order runners are sorted
export const RUNNER_STATUS = {
  active: {
    label: 'Active',
    activity: 'running a job',
    icon: Activity,
    text: 'text-succeeded',
    soft: 'bg-succeeded/15',
    stripe: 'border-l-4 border-l-succeeded',
  },
  idle: {
    label: 'Idle',
    activity: 'ready',
    icon: CircleDot,
    text: 'text-running',
    soft: 'bg-running/15',
    stripe: '',
  },
  offline: {
    label: 'Offline',
    activity: 'offline',
    icon: CircleOff,
    text: 'text-unknown',
    soft: 'bg-unknown/15',
    stripe: 'border-l-4 border-l-unknown',
  },
} as const;
