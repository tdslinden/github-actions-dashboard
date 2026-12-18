import { useState } from 'react';
import { Header } from '@/components/Header';
import { ViewSwitch, type View } from '@/components/ViewSwitch';
import type { StatusFilter } from '@/config/statusGroups';
import { useRunnerData } from '@/hooks/useRunnerData';
import { useWorkflowData } from '@/hooks/useWorkflowData';
import { RunnersView, type RunnerFilter } from '@/views/RunnersView';
import { WorkflowsView } from '@/views/WorkflowsView';

function App() {
  const workflowData = useWorkflowData();
  const runnerData = useRunnerData();

  const [view, setView] = useState<View>('workflows');
  // Search is shared between views; status and scope are kept per view
  const [search, setSearch] = useState('');
  const [workflowStatus, setWorkflowStatus] = useState<StatusFilter>('all');
  const [project, setProject] = useState<string | null>(null);
  const [runnerStatus, setRunnerStatus] = useState<RunnerFilter>('all');
  const [group, setGroup] = useState<string | null>(null);

  const { lastUpdated, error } = view === 'workflows' ? workflowData : runnerData;

  return (
    <div className="p-8">
      <Header lastUpdated={lastUpdated} hasError={error !== null} />
      <ViewSwitch value={view} onChange={setView} />
      {view === 'workflows' ? (
        <WorkflowsView
          data={workflowData}
          status={workflowStatus}
          onStatusChange={setWorkflowStatus}
          scope={project}
          onScopeChange={setProject}
          search={search}
          onSearchChange={setSearch}
        />
      ) : (
        <RunnersView
          data={runnerData}
          status={runnerStatus}
          onStatusChange={setRunnerStatus}
          scope={group}
          onScopeChange={setGroup}
          search={search}
          onSearchChange={setSearch}
        />
      )}
    </div>
  );
}

export default App;
