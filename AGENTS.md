# AGENTS.md

This repository is a thin wrapper around `@antfu/eslint-config` plus three published workspace packages.

## Commands

Run commands from the repository root:

- `pnpm check` runs lint and tests.
- `pnpm lint` runs ESLint over the repository.
- `pnpm lint:fix` runs ESLint with fixes.
- `pnpm test` runs Vitest once.
- `pnpm test:watch` runs Vitest in watch mode.

## Ownership

| Path | Owner |
| --- | --- |
| `packages/default/index.mjs` | Wrapper defaults and extras for `aiou()`. |
| `packages/default/index.d.ts` | Public option and return types. |
| `packages/default/README.md` | Public wrapper documentation. |
| `packages/ignore/index.js` | Canonical ignore pattern list. |
| `packages/ignore/index.mjs` | ESM re-export of the canonical list. |
| `packages/ignore/package.json` | Exports and published file allowlist for ignores. |
| `packages/plugin-progress/index.js` | Progress plugin entrypoint. |
| `packages/plugin-progress/create-progress-reporter.js` | Reporter implementation. |
| `packages/plugin-progress/package.json` | Exports and published file allowlist for progress. |
| `tests/integration.test.ts` | Wrapper behavior tests through `Linter.verify`. |
| `tests/packages.test.ts` | Package manifest and ignore contract tests. |
| `tests/docs.test.ts` | README and agent instruction contract tests. |
| `eslint.config.mjs` | Repository lint configuration. |
| `.github/workflows/ci.yml` | CI trigger and check command. |

## Tests

Tests live in `tests/`. Add wrapper option coverage in `tests/integration.test.ts`, manifest or ignore coverage in `tests/packages.test.ts`, and documentation checks in `tests/docs.test.ts`.

## Vendored tooling

Do not commit vendored agent skills or a skills lock file. Keep project-specific instructions in this file and use tool-local skills outside the repository.

## Ignored folders

The shared `@aiou/eslint-ignore` list ignores documentation directories named `docs`, agent tool folders, build output, and the other patterns in `packages/ignore/index.js`. Keep ignores in `packages/ignore/index.js`; do not add a second pattern list.

## Rule table

| Rule | Check |
| --- | --- |
| One ignore pattern source | `tests/packages.test.ts` |
| Every publishable file is intentional and importable | `tests/packages.test.ts` |
| Docs examples match flat config and real exports | `tests/docs.test.ts` |
| Wrapper defaults survive user options | `tests/integration.test.ts` |
| Tests assert observable lint behavior | `tests/integration.test.ts` |
| CI runs lint and tests on every pull request | `.github/workflows/ci.yml` |
| Agent instructions match current commands and ownership | `tests/docs.test.ts` |
