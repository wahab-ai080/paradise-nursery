# Project memory

## Product intent & audience

- Starter/foundation app: routing + state management scaffold, no product features defined yet.
- Built to be extended with real feature slices and pages later.

## Brand personality & voice

- Not yet established; no branding, copy tone, or audience inferred so far.

## Visual design & UX direction

- No visual design decisions yet; pages are functional placeholders (Home, About, 404, shared layout).
- React Router structure implies a layout-wrapped, multi-page SPA pattern; keep future pages consistent with it.

## Decisions, constraints & rationale

- Stack: Vite + React, React Router for routing, Redux Toolkit for state.
- Store wired via typed hooks in `src/hooks.ts` only (a duplicate in the store file was removed deliberately).
- Example "counter" slice included as the pattern reference; intended to be replaced/extended by real feature slices.
- Folder structure: pages, layout wrapper, router config, and store under `src/` with `@/` alias imports.
- Build and typecheck verified passing.

## Open questions & assumptions

- Actual product features, data sources, and target users unknown.
- Tailwind styling assumed available per template defaults but no design direction given yet.
- Assumed client-side routing only; server/API layer not discussed.