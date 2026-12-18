---
type: object
cluster: runtime
universe: live
status: verified
verified: 2026-12-18 at a658165 (read, not run)
entity: backend/app/config.py
---

# Settings

Environment configuration, read once at import.

## Why this shape
pydantic-settings fails at startup if a required value is missing.

## Shape
- Required: `GITHUB_TOKEN`, `GITHUB_ORG`, `REPOS` (comma-separated). Optional: `RETENTION_DAYS` (7).
  `backend/app/config.py:4-11`
- `.env` is resolved from the working directory, so run the backend from `backend/`.
- Repo list parsing: `backend/app/config.py:17-19`

## Connected to
- **read by:** `GitHubClient`, `WorkflowService`

## If you change this
- **Hits:** your local `.env`, `github_client.py:13-14`, `services.py:17,58`.
- **Does not hit:** the frontend, which has no env config.

## See
- Source: `backend/app/config.py`
