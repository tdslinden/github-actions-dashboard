---
type: process
status: verified
verified: 2026-12-18 at a658165 (read, not run)
consumes: [../objects/runtime/settings.md, ../objects/data/workflow-run.md]
produces: [../objects/data/workflow-summary.md]
---

# refresh-dashboard

GitHub runs become cards on screen, on load and every 30 seconds.

## Input → Movement → Output
The browser asks the backend. The backend fetches each repo's runs, keeps the newest per workflow and branch, and maps status. The browser caches, filters and draws them.

## Why this shape
The token stays on the server; the browser only ever calls the local API.

## Steps
1. Poll: `frontend/src/hooks/useWorkflowData.ts:69-85`
2. `GET http://localhost:8000/api/workflows` (URL hardcoded): `frontend/src/api/workflows.ts:3-15`
3. Route: `backend/main.py:33-41`; CORS allows only port 5173: `backend/main.py:16-22`
4. Loop repos one at a time: `backend/app/services.py:20-28`
5. Rate-limit check (at most once a minute), then fetch: `backend/app/github_client.py:74-110`
6. Group, drop anything older than the retention window, summarise: `backend/app/services.py:45-70`
7. Cache, filter, render: [dashboard UI](../objects/runtime/dashboard-ui.md)

## If you change this
- **Hits:** latency and GitHub rate use (one request per repo per poll, per open tab).
- **Does not hit:** data shapes.

## Surfaces
| Surface | Role |
|---|---|
| Browser | reads |
| GitHub REST API | source, read-only calls |
