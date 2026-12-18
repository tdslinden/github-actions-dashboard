import { useWorkflowData } from '@/hooks/useWorkflowData';
import { WorkflowGrid } from '@/components/WorkflowGrid';
import { SummaryBar } from '@/components/SummaryBar';
import { SearchBar } from '@/components/SearchBar';
import { ScopeDropdown } from '@/components/ScopeDropdown';
import { FolderGit2 } from 'lucide-react';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import type { WorkflowStatus } from './types/workflow';
import { useMemo, useState } from 'react';
import { Header } from './components/Header';

function App() {
  const { workflows, loading, error, lastUpdated } = useWorkflowData();
  const [activeFilter, setActiveFilter] = useState<'all' | WorkflowStatus>('all');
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
      activeFilter === 'all'
        ? scopedWorkflows
        : scopedWorkflows.filter((wf) => wf.status === activeFilter),
    [scopedWorkflows, activeFilter]
  );

  if (loading)
    return (
      <div className="p-8">
        <Header lastUpdated={lastUpdated} />
        <div className="flex items-center gap-6 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <LoadingSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  if (error) return <div className="p-8 text-failed">Error: {error}</div>;

  return (
    <div className="p-8">
      <Header lastUpdated={lastUpdated} />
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
      <div>
        <WorkflowGrid workflows={filteredWorkflows} />
      </div>
    </div>
  );
}

export default App;
