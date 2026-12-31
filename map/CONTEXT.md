# How to walk the map

Start at [effects/CONTEXT.md](effects/CONTEXT.md) for a change, or a cluster index for a question.
Load one or two cards, then the source they cite.

## Names that collide

- "Workflow" in the UI is one `WorkflowSummary`: one workflow file **on one branch**, not one workflow.
- `WorkflowRun` is backend-only; `WorkflowSummary` is what the frontend receives.
- `scope` means the dropdown choice in the UI, but a runner's `scope` is `org` or a repo name.
- `status` means two things: GitHub's raw `status` + `conclusion`, and our single mapped `status`.
- "Cache" means the browser's `localStorage`, except the backend's 60-second rate-limit cache.

## Universes

- **live:** in force.
- **leftover:** present but not wired: `recharts`, `tailwind.config.js`, `frontend/README.md` (Vite template text).
- **ghost:** named but not built: rate-limit backoff (`../backend/app/github_client.py:39` TODO).

Upkeep: after editing cards, run `python3 -I map/_tools/index.py objects/data objects/runtime`
and `python3 -I map/_tools/links.py` from the repo root.
