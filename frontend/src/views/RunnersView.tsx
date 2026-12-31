import { Boxes, Circle } from 'lucide-react';
import { useMemo } from 'react';
import { ErrorCard } from '@/components/ErrorCard';
import { FilterPills } from '@/components/FilterPills';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { RunnerCard } from '@/components/RunnerCard';
import { ScopeDropdown } from '@/components/ScopeDropdown';
import { SearchBar } from '@/components/SearchBar';
import { RUNNER_GRID_CLASS } from '@/config/layout';
import { RUNNER_STATUS } from '@/config/runnerStatus';
import type { useRunnerData } from '@/hooks/useRunnerData';
import type { RunnerStatus } from '@/types/runner';
import type { ViewFilters } from './viewFilters';

export type RunnerFilter = 'all' | RunnerStatus;

interface RunnersViewProps extends ViewFilters<RunnerFilter> {
  data: ReturnType<typeof useRunnerData>;
}

const statuses = Object.keys(RUNNER_STATUS) as RunnerStatus[];

const emptyClass =
  'flex min-h-[400px] items-center justify-center text-center text-xl text-ink-muted';

export function RunnersView({
  data: { runners, supported, loading, error },
  status,
  onStatusChange,
  scope,
  onScopeChange,
  search,
  onSearchChange,
}: RunnersViewProps) {
  const groups = useMemo(() => [...new Set(runners.map((r) => r.group))].sort(), [runners]);

  const scoped = useMemo(() => {
    const query = search.toLowerCase();
    return runners.filter(
      (r) =>
        (scope === null || r.group === scope) &&
        [r.name, r.group, r.scope, r.os, ...r.labels].some((text) =>
          text.toLowerCase().includes(query)
        )
    );
  }, [runners, scope, search]);

  const visible = useMemo(
    () =>
      scoped
        .filter((r) => status === 'all' || r.status === status)
        .sort(
          (a, b) =>
            statuses.indexOf(a.status) - statuses.indexOf(b.status) || a.name.localeCompare(b.name)
        ),
    [scoped, status]
  );

  if (loading)
    return (
      <div className={RUNNER_GRID_CLASS} aria-busy="true" aria-label="Loading runners">
        {Array.from({ length: 8 }).map((_, i) => (
          <LoadingSkeleton key={i} />
        ))}
      </div>
    );

  if (!supported) return <p className={emptyClass}>Runners are only available in mock mode.</p>;

  const hasData = runners.length > 0;

  return (
    <>
      {error && <ErrorCard message={error} />}
      {(hasData || !error) && (
        <>
          <div className="mb-8 flex flex-wrap items-center gap-4">
            <FilterPills<RunnerFilter>
              options={[
                {
                  id: 'all',
                  label: 'All',
                  icon: Circle,
                  iconClass: 'text-ink',
                  count: scoped.length,
                },
                // Filter order in the design: idle, active, offline
                ...(['idle', 'active', 'offline'] as const).map((id) => ({
                  id,
                  label: RUNNER_STATUS[id].label,
                  icon: RUNNER_STATUS[id].icon,
                  iconClass: RUNNER_STATUS[id].text,
                  count: scoped.filter((r) => r.status === id).length,
                })),
              ]}
              value={status}
              onChange={onStatusChange}
            />
            <ScopeDropdown
              icon={Boxes}
              allLabel="All groups"
              options={groups}
              value={scope}
              onChange={onScopeChange}
            />
            <SearchBar value={search} onChange={onSearchChange} placeholder="Search runners..." />
          </div>
          {visible.length === 0 ? (
            <p className={emptyClass}>
              {hasData ? 'No runners match these filters.' : 'No runners found.'}
            </p>
          ) : (
            <div className={RUNNER_GRID_CLASS}>
              {visible.map((runner) => (
                <RunnerCard key={runner.id} runner={runner} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
