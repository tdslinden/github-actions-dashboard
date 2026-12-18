import { WorkflowCard } from '@/components/WorkflowCard';
import { GRID_CLASS } from '@/config/layout';
import type { WorkflowSummary } from '@/types/workflow';

interface WorkflowGridProps {
  workflows: WorkflowSummary[];
  emptyMessage: string;
}

export function WorkflowGrid({ workflows, emptyMessage }: WorkflowGridProps) {
  if (workflows.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-center text-xl text-ink-muted">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={GRID_CLASS}>
      {workflows.map((workflow) => (
        <WorkflowCard key={`${workflow.repo_name}-${workflow.last_run_id}`} workflow={workflow} />
      ))}
    </div>
  );
}
