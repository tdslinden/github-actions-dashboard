# Map - where everything in this repo is

A dashboard of the latest GitHub Actions run per workflow and branch, plus runners (mock only).
FastAPI in `../backend/` (port 8000), React + Vite in `../frontend/` (port 5173).
The source is the truth; these cards cite it.

| Question | Open |
|---|---|
| How do I walk this map, what do the names mean | [CONTEXT.md](CONTEXT.md) |
| What is X (data) | [objects/data/_index.md](objects/data/_index.md) |
| What is X (config, cache, UI) | [objects/runtime/_index.md](objects/runtime/_index.md) |
| How data gets to the screen | [processes/refresh-dashboard.md](processes/refresh-dashboard.md) |
| What else moves if I change X | [effects/CONTEXT.md](effects/CONTEXT.md) |
| Known bugs and risks | [findings.md](findings.md) |
