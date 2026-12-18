---
type: object
cluster: runtime
universe: live
status: verified
verified: 2026-12-18 at a658165 (read, not run)
entity: frontend/src/App.tsx
---

# Dashboard UI

One page: header, status filter buttons, search box, card grid.

## Why this shape
`App` owns filter and search state; components below it are presentational.

## Shape
- Filtering (status, then workflow name only): `frontend/src/App.tsx:15-22`
- Loading and error screens: `frontend/src/App.tsx:24-35`
- Components: `frontend/src/components/`; primitives in `components/ui/`.
- Styling is Tailwind v4 through the Vite plugin; `@` means `frontend/src`.

## Connected to
- **reads:** [WorkflowSummary](../data/workflow-summary.md), [status](../data/status.md)

## If you change this
- **Hits:** the components named in `App.tsx`.
- **Does not hit:** `tailwind.config.js`; editing it does nothing today.

## See
- Source: `frontend/src/App.tsx`
