---
type: object
cluster: data
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: backend/app/services.py
---

# Status

One display state derived from GitHub's `status` + `conclusion`.

## Why this shape
The UI filters, counts and colours on a single value.

## Shape
- Mapping: `_map_status` in `backend/app/services.py`; unmapped values become `unknown`.
- Allowed values (8): `WorkflowSummary.status` in `backend/app/models.py`
- Frontend union (8): `frontend/src/types/workflow.ts`
- Filter groups (All, Failed, In progress, Succeeded, Other): `frontend/src/config/statusGroups.ts`
- Label, icon, colour classes and stripe: `frontend/src/config/statusStyles.ts`
- Colour tokens: `frontend/src/index.css` maps each status to a Primer variable

## Connected to
- **field of:** [WorkflowSummary](workflow-summary.md)

## If you change this
- **Hits:** all six places above, and the table in `.interface-design/system.md`.
- **Does not hit:** grouping by path and branch, retention, or runner status.

## See
- Source: `backend/app/services.py`
