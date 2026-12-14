# Project instructions

## Language

- Everything must be in English: code, identifiers, comments, UI copy, commit messages, and docs.

## Components

- UI components must use UI SDK (`@ui-sdk/react`). Do not build primitives from scratch when UI SDK provides them.

Before using UI SDK, follow the `ui-sdk` skill if installed and read `node_modules/@ui-sdk/react/docs/llms.txt`.

When building a new UI SDK component, also search the headings in `node_modules/@ui-sdk/react/docs/core.md` for the relevant sections and read `node_modules/@ui-sdk/react/docs/rendering.md`.

## Imports

- Use `@/` for imports that cross directories within `src/`. Keep `./` imports for files in the same directory.

## Data fetching

- All queries and mutations must use React Query (`@tanstack/react-query`). Do not call `fetch` or the API client directly from components.
- Prefer the generated hooks in `src/api/generated/queries` over hand-written ones.

## API specs

- API clients and React Query hooks are generated with `orqc` (`@7nohe/openapi-react-query-codegen`) from `src/api/openapi.json`.
- Never edit files in `src/api/generated/` by hand. Update `openapi.json` and run `npm run codegen`.
