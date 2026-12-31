import { formatDistanceToNow } from 'date-fns';
import { ExternalLinkIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { getStatusConfig } from '@/config/statusStyles';
import { cn } from '@/lib/utils';
import type { WorkflowSummary } from '@/types/workflow';

interface WorkflowCardProps {
  workflow: WorkflowSummary;
}

export function WorkflowCard({ workflow }: WorkflowCardProps) {
  const status = getStatusConfig(workflow.status);
  const StatusIcon = status.icon;
  const lastRunTime = formatDistanceToNow(new Date(workflow.last_run_time), { addSuffix: true });
  const context = `${workflow.repo_name} · ${workflow.workflow_name}`;

  return (
    <a
      className="rounded-xl outline-none transition-transform duration-200 hover:scale-[1.02] focus-visible:ring-2 focus-visible:ring-focus motion-reduce:hover:scale-100"
      href={workflow.html_url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Card className={cn('flex h-full min-w-0 flex-col p-6 shadow-none', status.stripe)}>
        <div className="mb-3 flex items-center gap-2">
          <StatusIcon
            className={cn(
              'size-[18px]',
              status.text,
              workflow.status === 'running' && 'animate-spin motion-reduce:animate-none'
            )}
          />
          <Badge
            variant="outline"
            className={cn('border-transparent text-sm', status.soft, status.text)}
          >
            {status.label}
          </Badge>
          <ExternalLinkIcon className="ml-auto size-4 text-ink-muted" />
        </div>

        <h2
          className="line-clamp-2 min-h-14 text-xl font-bold break-words"
          title={workflow.display_title}
        >
          {workflow.display_title}
        </h2>

        <div className="my-4 flex min-w-0 flex-col items-start gap-1.5">
          <p className="max-w-full truncate text-sm text-ink-muted" title={context}>
            {context}
          </p>
          <span
            className="max-w-full truncate rounded border px-1.5 py-0.5 font-mono text-xs text-ink-muted"
            title={workflow.branch}
          >
            {workflow.branch}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar className="size-6" aria-hidden="true">
              <AvatarFallback className="bg-interactive text-[10px]">
                {workflow.triggered_by.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span className="truncate text-sm text-ink-muted">{workflow.triggered_by}</span>
          </div>
          <span className="shrink-0 font-mono text-xs text-ink-muted">
            {lastRunTime} &#x2022; #{workflow.run_number}
          </span>
        </div>
      </Card>
    </a>
  );
}
