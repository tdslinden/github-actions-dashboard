---
type: object
cluster: data
universe: live
status: verified
verified: 2026-12-18 at 5028fab (read; run in mock mode)
entity: backend/app/models.py
---

# WorkflowRun

One GitHub Actions run as the backend holds it. Never sent to the browser.

## Why this shape
It isolates GitHub's field names: the transform renames them once.

## Shape
- Model: `WorkflowRun` in `backend/app/models.py`
- GitHub-to-model renames (`head_branch`, `head_sha`, `path`, `actor.login`): `_transform_run_data` in `backend/app/github_client.py`
- Up to 50 newest runs per repo, one page: `fetch_repo_runs` in `backend/app/github_client.py`

## Connected to
- **becomes:** [WorkflowSummary](workflow-summary.md)
- **looks-like-but-is-not:** a workflow. It is a single run.

## If you change this
- **Hits:** `_transform_run_data`, `_create_summary`.
- **Does not hit:** frontend types, unless the field is also added to the summary.

## See
- Source: `backend/app/models.py`
