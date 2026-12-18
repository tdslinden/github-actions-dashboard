# Findings - bugs and risks seen on the first walk

At a658165, 2026-12-18. From reading the source; the app was not run.

1. **An unmapped status can drop a whole repo** (partly fixed: `startup_failure` now maps to failed).
   `_map_status` in `services.py` can still return `unknown`, for example for status `pending`, which
   `WorkflowSummary` rejects, so `get_all_workflows` skips the repo.
2. **API failures look like "no workflows".** 403, 404, 429 and network errors return `[]` (`github_client.py:92-110`), so the API answers 200. A 403 may be rate limiting but is logged as an auth error.
3. **The API is open to the local network.** `main.py:53` binds `0.0.0.0` with no authentication, so others on the network could read run data from private repos. CORS does not stop direct requests.
4. **One failed poll replaces the page with an error**, even with data already loaded (`App.tsx:35`).
5. **Busy repos can hide quiet workflows.** Only the newest 50 runs are fetched (`github_client.py:65`).
6. **A `.env` at the repo root would not be ignored by git.** Only `backend/.gitignore` lists it.
7. **Gaps:** no tests, root README, `.env.example` or CI; `frontend/.gitignore` ignores the lockfile.

Paths are under `backend/app/`, `backend/` or `frontend/src/`.
