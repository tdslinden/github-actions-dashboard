export type RunnerStatus = 'active' | 'idle' | 'offline';

export interface Runner {
  id: number;
  name: string;
  status: RunnerStatus;
  os: string;
  scope: string;
  group: string;
  labels: string[];
}
