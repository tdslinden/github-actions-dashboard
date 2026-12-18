---
type: object
cluster: runtime
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: frontend/src/App.tsx
---

# Dashboard UI

One page with two views, Workflows and Runners, in light or dark.

## Why this shape
`App` owns the data hooks and filter state, so each view keeps its selections while the other is shown.

## Shape
- State and view switch: `frontend/src/App.tsx`
- Filtering, search, sorting and page states: `frontend/src/views/`
- Cards: `WorkflowCard.tsx`, `RunnerCard.tsx`; shared toolbar: `FilterPills`, `ScopeDropdown`, `SearchBar` in `frontend/src/components/`
- Colour tokens: `frontend/src/index.css`. Design rules: `.interface-design/system.md`
- Styling is Tailwind v4 through the Vite plugin; `@` means `frontend/src`.

## Connected to
- **reads:** [WorkflowSummary](../data/workflow-summary.md), [status](../data/status.md), [Runner](../data/runner.md)

## If you change this
- **Hits:** both views if the change is in a shared component.
- **Does not hit:** `tailwind.config.js`; editing it does nothing today.

## See
- Source: `frontend/src/App.tsx`
