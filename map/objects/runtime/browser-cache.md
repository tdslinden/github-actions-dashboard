---
type: object
cluster: runtime
universe: live
status: verified
verified: 2026-12-18 at a658165 (read, not run)
entity: frontend/src/hooks/useWorkflowData.ts
---

# Browser cache

The last non-empty API response, kept in `localStorage` under `workflow_cache`.

## Why this shape
Shows data immediately on reload while a fresh fetch runs.

## Shape
- 24 h lifetime, 30 s polling (paused when the tab is hidden): `frontend/src/hooks/useWorkflowData.ts:5-7,78-82`
- Read `:20-35`, write `:37-53` (empty lists are not saved).

## Connected to
- **stores:** [WorkflowSummary](../data/workflow-summary.md)

## If you change this
- **Hits:** first paint and offline behaviour. Rename the key if the stored shape changes.
- **Does not hit:** the backend, which stores no workflow data.

## See
- Source: `frontend/src/hooks/useWorkflowData.ts`
