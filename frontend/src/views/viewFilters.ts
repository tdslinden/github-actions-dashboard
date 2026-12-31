// Filter state lives in App, so each view keeps its selections while the other is shown
export interface ViewFilters<Status extends string> {
  status: Status;
  onStatusChange: (status: Status) => void;
  scope: string | null;
  onScopeChange: (scope: string | null) => void;
  search: string;
  onSearchChange: (search: string) => void;
}
