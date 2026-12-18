# Findings - bugs and risks seen on the first walk

At a658165, 2026-12-18. From reading the source; the app was not run.

1. **Fixed:** an unmapped status no longer drops a whole repo; it shows as `unknown`.
2. **API failures look like "no workflows".** 403, 404, 429 and network errors return `[]` (`fetch_repo_runs` in `github_client.py`), so the API answers 200. A 403 may be rate limiting but is logged as an auth error.
3. **The API is open to the local network.** `main.py` (run as `python main.py`) binds `0.0.0.0` with no authentication, so others on the network could read run data from private repos. CORS does not stop direct requests.
4. **Fixed:** a failed poll now shows an error card above the existing data.
5. **Busy repos can hide quiet workflows.** Only the newest 50 runs are fetched (`fetch_repo_runs`).
6. **A `.env` at the repo root would not be ignored by git.** Only `backend/.gitignore` lists it.
7. **`npm run lint` fails** with 3 errors and 1 warning, in `components/ui/` and `useWorkflowData.ts`.
8. **Gaps:** no tests, root README, `.env.example` or CI; `frontend/.gitignore` ignores the lockfile.

Paths are under `backend/app/`, `backend/` or `frontend/src/`.
