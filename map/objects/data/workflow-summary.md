---
type: object
cluster: data
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: backend/app/models.py
---

# WorkflowSummary

The API contract: the latest run of one workflow file on one branch.

## Why this shape
Flat and small, so the UI needs no GitHub knowledge. `display_title` is the run's commit or PR title.

## Shape
- Backend: `WorkflowSummary` in `backend/app/models.py`
- Frontend copy, kept in step by hand: `frontend/src/types/workflow.ts`
- Built in `_create_summary`, grouped by `path::branch`: `backend/app/services.py`
- `last_run_url` and `html_url` hold the same value; the card links `html_url`.

## Connected to
- **built from:** [WorkflowRun](workflow-run.md)
- **carries:** [status](status.md)
- **stored by:** [browser cache](../runtime/browser-cache.md)

## If you change this
- **Hits:** both type definitions, `_create_summary`, `WorkflowCard`, search in `WorkflowsView`, and the cache key (old entries keep the old shape).
- **Does not hit:** GitHub fetching.

## See
- Source: `backend/app/models.py`
