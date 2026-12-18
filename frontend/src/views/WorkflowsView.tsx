import { FolderGit2 } from 'lucide-react';
import { useMemo } from 'react';
import { ErrorCard } from '@/components/ErrorCard';
import { FilterPills } from '@/components/FilterPills';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ScopeDropdown } from '@/components/ScopeDropdown';
import { SearchBar } from '@/components/SearchBar';
import { WorkflowGrid } from '@/components/WorkflowGrid';
import { GRID_CLASS } from '@/config/layout';
import { STATUS_GROUPS, matchesStatusFilter, type StatusFilter } from '@/config/statusGroups';
import type { useWorkflowData } from '@/hooks/useWorkflowData';
import type { ViewFilters } from './viewFilters';

interface WorkflowsViewProps extends ViewFilters<StatusFilter> {
  data: ReturnType<typeof useWorkflowData>;
}

export function WorkflowsView({
  data: { workflows, loading, error },
  status,
  onStatusChange,
  scope,
  onScopeChange,
  search,
  onSearchChange,
}: WorkflowsViewProps) {
  const projects = useMemo(
    () => [...new Set(workflows.map((wf) => wf.repo_name))].sort(),
    [workflows]
  );

  // Project and search apply first, so the status counts match what a click will show
  const scoped = useMemo(() => {
    const query = search.toLowerCase();
    return workflows.filter(
      (wf) =>
        (scope === null || wf.repo_name === scope) &&
        [wf.display_title, wf.workflow_name, wf.repo_name, wf.branch, wf.triggered_by].some(
          (text) => text.toLowerCase().includes(query)
        )
    );
  }, [workflows, scope, search]);

  const visible = useMemo(
    () =>
      scoped
        .filter((wf) => matchesStatusFilter(wf.status, status))
        // Newest first
        .sort((a, b) => Date.parse(b.last_run_time) - Date.parse(a.last_run_time)),
    [scoped, status]
  );

  if (loading)
    return (
      <div className={GRID_CLASS} aria-busy="true" aria-label="Loading workflows">
        {Array.from({ length: 6 }).map((_, i) => (
          <LoadingSkeleton key={i} />
        ))}
      </div>
    );

  // With nothing to show, the error card stands alone instead of claiming there are no workflows
  const hasData = workflows.length > 0;

  return (
    <>
      {error && <ErrorCard message={error} />}
      {(hasData || !error) && (
        <>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <FilterPills
              options={STATUS_GROUPS.map((group) => ({
                ...group,
                count: scoped.filter((wf) => matchesStatusFilter(wf.status, group.id)).length,
              }))}
              value={status}
              onChange={onStatusChange}
            />
            <ScopeDropdown
              icon={FolderGit2}
              allLabel="All projects"
              options={projects}
              value={scope}
              onChange={onScopeChange}
            />
            <SearchBar value={search} onChange={onSearchChange} placeholder="Search workflows..." />
          </div>
          <WorkflowGrid
            workflows={visible}
            emptyMessage={hasData ? 'No workflows match these filters.' : 'No workflows found.'}
          />
        </>
      )}
    </>
  );
}
