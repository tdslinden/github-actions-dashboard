---
type: object
cluster: runtime
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: frontend/src/hooks/useWorkflowData.ts
---

# Browser cache

The last non-empty workflows response, kept in `localStorage` under `workflow_cache_v2`.

## Why this shape
Shows data immediately on reload, and keeps it on screen if the backend is unreachable.

## Shape
- 24 h lifetime, 30 s polling (paused when the tab is hidden): `frontend/src/hooks/useWorkflowData.ts`
- Cached data keeps its fetch time for the header; empty lists are not saved.
- Runners are not cached: `frontend/src/hooks/useRunnerData.ts`
- The theme choice is stored separately under `theme`: `frontend/src/hooks/useTheme.ts`, `frontend/index.html`

## Connected to
- **stores:** [WorkflowSummary](../data/workflow-summary.md)

## If you change this
- **Hits:** first paint and offline behaviour. Bump the key if the stored shape changes.
- **Does not hit:** the backend, which stores no workflow data.

## See
- Source: `frontend/src/hooks/useWorkflowData.ts`
