import { Boxes } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RUNNER_STATUS } from '@/config/runnerStatus';
import { cn } from '@/lib/utils';
import type { Runner } from '@/types/runner';

const tagClass =
  'max-w-full truncate rounded border px-1.5 py-0.5 font-mono text-xs text-ink-muted';

export function RunnerCard({ runner }: { runner: Runner }) {
  const status = RUNNER_STATUS[runner.status];
  const StatusIcon = status.icon;

  return (
    <Card className={cn('flex min-w-0 flex-col p-6 shadow-none', status.stripe)}>
      <div className="mb-3 flex items-center gap-2">
        <StatusIcon className={cn('size-[18px]', status.text)} />
        <Badge
          variant="outline"
          className={cn('border-transparent text-sm', status.soft, status.text)}
        >
          {status.label}
        </Badge>
        <span className={cn(tagClass, 'text-[10px]')}>{runner.scope}</span>
      </div>

      <h2
        className="line-clamp-2 min-h-14 font-mono text-lg font-bold break-all"
        title={runner.name}
      >
        {runner.name}
      </h2>

      <ul className="my-4 flex flex-wrap gap-1.5">
        {runner.labels.map((label) => (
          <li key={label} className={tagClass} title={label}>
            {label}
          </li>
        ))}
      </ul>
      <p className={cn(tagClass, 'mb-4 flex w-fit items-center gap-1')}>
        <Boxes className="size-3 shrink-0" />
        {runner.group}
      </p>

      <div className="mt-auto flex items-center justify-between gap-4 border-t pt-3">
        <span className={cn('text-sm', status.text)}>{status.activity}</span>
        <span className="font-mono text-xs text-ink-muted">
          {runner.os} &#x2022; #{runner.id}
        </span>
      </div>
    </Card>
  );
}
