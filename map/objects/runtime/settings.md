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
- `MOCK_MODE` (false) serves made-up runs from `backend/app/mock_client.py` and never calls GitHub.
- Required when it is false: `GITHUB_TOKEN`, `GITHUB_ORG`, `REPOS` (comma-separated).
  Optional: `RETENTION_DAYS` (7). `backend/app/config.py`
- `.env` is resolved from the working directory, so run the backend from `backend/`.
- Repo list parsing: `get_repos_list` in `backend/app/config.py` (mock mode uses `MOCK_RUNS` instead)

## Connected to
- **read by:** `GitHubClient`, `WorkflowService`

## If you change this
- **Hits:** your local `.env`, `GitHubClient`, `WorkflowService`.
- **Does not hit:** the frontend, which has no env config.

## See
- Source: `backend/app/config.py`
