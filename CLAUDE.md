# CLAUDE.md

## Language

- Everything must be in English: code, identifiers, comments, UI copy, commit messages, and docs.

## Components

- UI components must use UI SDK (`@ui-sdk/react`). Do not build primitives from scratch when UI SDK provides them.

## Imports

- Use `@/` for imports that cross directories within `src/`. Keep `./` imports for files in the same directory.

## Data fetching

- All queries and mutations must use React Query (`@tanstack/react-query`). Do not call `fetch` or the API client directly from components.
- Prefer the generated hooks in `src/api/generated/queries` over hand-written ones.

## API specs

- API clients and React Query hooks are generated with `orqc` (`@7nohe/openapi-react-query-codegen`) from `src/api/openapi.json`.
- Never edit files in `src/api/generated/` by hand. Update `openapi.json` and run `npm run codegen`.
