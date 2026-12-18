---
type: object
cluster: data
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: backend/app/models.py
---

# Runner

A self-hosted runner. Mock data only: nothing reads GitHub's runners API yet.

## Why this shape
It carries what the card shows, so the Runners view needed no GitHub permissions.

## Shape
- Backend: `Runner` in `backend/app/models.py`; data: `MOCK_RUNNERS` in `backend/app/mock_client.py`
- Endpoint `GET /api/runners` (501 outside mock mode): `backend/main.py`
- Frontend copy: `frontend/src/types/runner.ts`
- Labels, icons, stripe and activity text: `frontend/src/config/runnerStatus.ts`

## Connected to
- **shown by:** [dashboard UI](../runtime/dashboard-ui.md)
- **looks-like-but-is-not:** [status](status.md). Runner status is active, idle or offline.

## If you change this
- **Hits:** both type definitions, `MOCK_RUNNERS`, `RunnerCard`, search in `RunnersView`.
- **Does not hit:** workflow data or the browser cache.

## See
- Source: `backend/app/models.py`
