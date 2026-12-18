---
type: object
cluster: data
universe: live
status: verified
verified: 2026-12-18 at a658165 (read, not run)
entity: backend/app/services.py
---

# Status

One display state derived from GitHub's `status` + `conclusion`.

## Why this shape
The UI filters, counts and colours on a single value.

## Shape
- Mapping: `_map_status` in `backend/app/services.py`
- Allowed values, backend (8, including `unknown`): `backend/app/models.py:37-39`
- Union, frontend (7): `frontend/src/types/workflow.ts:1-8`
- Button order: `frontend/src/components/SummaryBar.tsx:12-20`
- Colours and icons (7 plus `unknown`): `frontend/src/config/statusStyles.ts:12-121`
- Unmapped GitHub values become `unknown`. The frontend union does not list it yet.

## Connected to
- **field of:** [WorkflowSummary](workflow-summary.md)

## If you change this
- **Hits:** all five places above.
- **Does not hit:** grouping or retention.

## See
- Source: `backend/app/services.py`
