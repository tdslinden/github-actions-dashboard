import { useWorkflowData } from '@/hooks/useWorkflowData';
import { WorkflowGrid } from '@/components/WorkflowGrid';
import { SummaryBar } from '@/components/SummaryBar';
import { SearchBar } from '@/components/SearchBar';
import { ScopeDropdown } from '@/components/ScopeDropdown';
import { FolderGit2 } from 'lucide-react';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorCard } from '@/components/ErrorCard';
import { GRID_CLASS } from '@/config/layout';
import { matchesStatusFilter, type StatusFilter } from '@/config/statusGroups';
import { useMemo, useState } from 'react';
import { Header } from './components/Header';

function App() {
  const { workflows, loading, error, lastUpdated } = useWorkflowData();
  const [activeFilter, setActiveFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [project, setProject] = useState<string | null>(null);

  const projects = useMemo(
    () => [...new Set(workflows.map((wf) => wf.repo_name))].sort(),
    [workflows]
  );

  // Project and search apply first, so the status counts match what a click will show
  const scopedWorkflows = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return workflows.filter((wf) => {
      const matchesProject = project === null || wf.repo_name === project;
      const matchesSearch = [
        wf.display_title,
        wf.workflow_name,
        wf.repo_name,
        wf.branch,
        wf.triggered_by,
      ].some((text) => text.toLowerCase().includes(query));
      return matchesProject && matchesSearch;
    });
  }, [workflows, project, searchQuery]);

  const filteredWorkflows = useMemo(
    () =>
      scopedWorkflows
        .filter((wf) => matchesStatusFilter(wf.status, activeFilter))
        // Newest first
        .sort((a, b) => Date.parse(b.last_run_time) - Date.parse(a.last_run_time)),
    [scopedWorkflows, activeFilter]
  );

  if (loading)
    return (
      <div className="p-8">
        <Header lastUpdated={lastUpdated} />
        <div className={GRID_CLASS} aria-busy="true" aria-label="Loading workflows">
          {Array.from({ length: 6 }).map((_, i) => (
            <LoadingSkeleton key={i} />
          ))}
        </div>
      </div>
    );

  // With nothing to show, the error card stands alone instead of claiming there are no workflows
  const hasData = workflows.length > 0;

  return (
    <div className="p-8">
      <Header lastUpdated={lastUpdated} hasError={error !== null} />
      {error && <ErrorCard message={error} />}
      {(hasData || !error) && (
        <>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <SummaryBar
              workflows={scopedWorkflows}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
            <ScopeDropdown
              icon={FolderGit2}
              allLabel="All projects"
              options={projects}
              value={project}
              onChange={setProject}
            />
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search workflows..."
            />
          </div>
          <WorkflowGrid
            workflows={filteredWorkflows}
            emptyMessage={hasData ? 'No workflows match these filters.' : 'No workflows found.'}
          />
        </>
      )}
    </div>
  );
}

export default App;
