# @aiou/eslint-config

## 4.0.0

### Major Changes

- 3817cea: Replace the hand-maintained rule set with a thin wrapper around `@antfu/eslint-config`.

  Formatting, import sorting, and plugin upgrades now come from antfu. This package keeps only the SSR rules, `eslint-plugin-react-hooks`, storybook, tailwind, the progress reporter, and the shared ignore list.

  The `all` export is gone. `aiou()` now accepts every `@antfu/eslint-config` option alongside `ssr`, `regexp`, and `tailwindcss`.

### Patch Changes

- 8560a52: Apply `tailwindcss.cssConfigPath` to the global Tailwind plugin config so non-JSX file extensions use it, and install TypeScript 6 into the wrapper's toolchain so `@antfu/eslint-config`'s TypeScript and Vitest plugins resolve a compatible peer without consumer overrides.
- Updated dependencies [c5a857b]
- Updated dependencies [c5a857b]
  - @aiou/eslint-ignore@0.6.4
  - @aiou/eslint-plugin-progress@0.4.1

## 3.3.0

### Minor Changes

- 16ab781: Upgrade `eslint-plugin-tailwindcss` to `4.0.0-alpha.6` and `tailwindcss` to v4.
  - `tailwindcss` is now an optional peer dependency requiring `^4.0.0`
  - Config adapted to alpha.6 API (`configs.recommended` replaces `configs['flat/recommended']`)
  - Removed deprecated `migration-from-tailwind-2` rule from typegen
  - Added `vendor`, `coverage`, `storybook-static`, `test-results`, `docs`, `samples` to default ignore patterns

### Patch Changes

- Updated dependencies [16ab781]
  - @aiou/eslint-ignore@0.6.3

## 3.2.0

### Minor Changes

- fcd446b: Upgrade `eslint-plugin-tailwindcss` from v3 to v4.0.0-alpha.5 (beta channel).

### Patch Changes

- 4897a44: Allow `vitest.setup.*` files to import dev dependencies without lint errors.
- 4897a44: Disable `unicorn/prevent-abbreviations` and `unicorn/no-null` rules to reduce noisy lint warnings.
- Updated dependencies [4897a44]
  - @aiou/eslint-ignore@0.6.2

## 3.1.2

### Patch Changes

- 524ec86: Replace `eslint-plugin-simple-import-sort` and `eslint-plugin-import-newlines` with `eslint-plugin-perfectionist` for import sorting. Fix React config duplicate spreads, correct `react-dom` rule prefix, and switch filename rules from `react-naming-convention/filename` to `unicorn/filename-case`. Remove deprecated TypeScript rules (`camelcase`, `ban-ts-ignore`, `ban-types`, `no-var-requires`, `no-parameter-properties`, `no-empty-interface`, `prefer-ts-expect-error`, `sort-type-constituents`) and use built-in `no-loss-of-precision`.

## 3.1.1

### Patch Changes

- 7660e4b: upgrade `@eslint-react/eslint-plugin` to `v5.7.1`

  Upgrade `@eslint-react/eslint-plugin` from `4.2.3` to `5.7.1`, which includes updates to all related plugins:

  - `eslint-plugin-react-x`: 4.2.3 → 5.7.1
  - `eslint-plugin-react-dom`: 4.2.3 → 5.7.1
  - `eslint-plugin-react-jsx`: 4.2.3 → 5.7.1
  - `eslint-plugin-react-naming-convention`: 4.2.3 → 5.7.1
  - `eslint-plugin-react-rsc`: 4.2.3 → 5.7.1
  - `eslint-plugin-react-web-api`: 4.2.3 → 5.7.1

- Updated dependencies [1f2e12b]
  - @aiou/eslint-ignore@0.6.1

## 3.1.0

### Minor Changes

- 6ba4011: - Allow common uppercase filenames (README.md, FUNDING.yml, Dockerfile, dotfiles) in `unicorn/filename-case`
  - Remove unused `packages/analyze` and `packages/plugin-modular`
  - Remove unused `eslint-plugin-ssr-friendly` type shim

### Patch Changes

- 6ba4011: Add `**/superpowers` to default ignore patterns

## 3.0.2

### Patch Changes

- c945a31: fix: drop CJS build to fix `ERR_PACKAGE_PATH_NOT_EXPORTED` with ESM-only `@eslint-react/eslint-plugin`

  `@eslint-react/eslint-plugin` v4 is ESM-only. Shipping a CJS build caused Node to fail when trying to `require()` it from the CJS bundle. This removes the CJS output and makes the package ESM-only.

## 3.0.1

### Patch Changes

- 133d0dd: **`@aiou/eslint-plugin-progress`**

  - refactor: convert to ESM with kebab-case filenames
  - fix: update `eslint` peer dependency to support `>=10.0.0`

  **`@aiou/eslint-config`**

  - fix: remove duplicate `peerDependencies` declaration in `package.json`
  - fix: update `eslint` peer dependency from `>=9` to `>=10`

- Updated dependencies [133d0dd]
  - @aiou/eslint-plugin-progress@0.4.0

## 3.0.0

### Major Changes

- 4081c83: Upgrade ESLint to v10 and all plugins to latest versions, add Vitest test system

  **Breaking changes:**

  - Requires ESLint v10+ and Node.js >=20.19
  - `@eslint-react/eslint-plugin` upgraded from v1 to v4 — consolidated plugin API, all sub-plugins merged under single `@eslint-react` key, updated settings key from `react` to `react-x`
  - `eslint-plugin-react-hooks` upgraded from v5 to v7 — new flat config API (`configs.flat.recommended`), 15 new recommended rules
  - `@stylistic/eslint-plugin` upgraded from v1 to v5 — `customize()` no longer needs `flat: true`
  - `eslint-plugin-jsonc` upgraded from v2 to v3 — configs now include parser/language setup, manual parser registration removed
  - `eslint-plugin-yml` upgraded from v1 to v3 — configs now include parser/language setup, manual parser registration removed
  - `eslint-plugin-regexp` upgraded from v2 to v3 — use `configs.recommended` instead of `configs['flat/recommended']`
  - `eslint-plugin-toml` upgraded from v0.12 to v1 — use `configs.recommended` instead of `configs['flat/recommended']`
  - `eslint-plugin-unicorn` upgraded from v60 to v64 — new rules, some removed (`no-instanceof-array`, `no-length-as-slice-end`, `no-array-push-push`)
  - `eslint-plugin-react-hooks` removed rule `no-prop-types` (no longer exists in `@eslint-react` v4)
  - `eslint-plugin-react` rules `avoid-shorthand-boolean` and `no-prop-types` removed (no longer exist in v4)

  **Removed dependencies:**

  - `eslint-plugin-node` (deprecated, superseded by `eslint-plugin-n`)
  - `eslint-config-standard` (unused)

  **New features:**

  - Added Vitest test system with 24 tests covering all config modules and integration

### Minor Changes

- e7963af: format toml

## 2.2.0

### Minor Changes

- 1428ce4: allow console.debug warn error

## 2.1.0

### Minor Changes

- b8f6534: add more ts rules

### Patch Changes

- b8f6534: fix \_ prefix not working for ignore catch errors
- b8f6534: disable setstate in effect rules
- b8f6534: mutiple line ternary

## 2.0.3

### Patch Changes

- 72973e3: add more promise rules
- 72973e3: fix comments rules namespace & remove ssr frienly due to unmaintained
- 72973e3: adjust react/no-nested-component-definitions to warn

## 2.0.2

### Patch Changes

- 479e4fa: add react recommends
- 479e4fa: recommend react rules
- Updated dependencies [479e4fa]
  - @aiou/eslint-ignore@0.6.0

## 2.0.1

### Patch Changes

- b81bdf6: recommend react rules

## 2.0.0

### Major Changes

- 17df8f1: eslint@9

## 1.5.1

### Patch Changes

- 5e92535: sort exports.types to first

## 1.5.0

### Minor Changes

- 411c152: add no-require-imports rule prevent use require in mjs

## 1.4.0

### Minor Changes

- 67cdb48: add webpackChunkname check

## 1.3.0

### Minor Changes

- 4d2d987: took virtual-\* as virtual module
- 4d2d987: allow default export in route and page

## 1.2.3

### Patch Changes

- 9f8a9ba: use ignore files instead of negative

## 1.2.2

### Patch Changes

- 2157d52: allow ignore export static in page files

## 1.2.1

### Patch Changes

- e43ebe0: ignore ssr rules on client entry files

## 1.2.0

### Minor Changes

- 20fd256: enable regexp option

### Patch Changes

- 20fd256: ignore export default on test dir
- 20fd256: update react-refresh rules pattern
- Updated dependencies [20fd256]
  - @aiou/eslint-ignore@0.5.2

## 1.1.0

### Minor Changes

- 6034b7f: mirgate to @stylistic/eslint-plugin
- 05ee4d0: support options.ssr config ssr related rules

### Patch Changes

- 6034b7f: upgrade eslint-define-config

## 1.0.6

### Patch Changes

- 07c8e28: off no-def rule on ts files
- 07c8e28: update import/no-export-default files pattern
- Updated dependencies [07c8e28]
  - @aiou/eslint-ignore@0.5.1

## 1.0.5

### Patch Changes

- 8f4df0c: use no-restricted-syntax as etc/no-enum replacement
- 8f4df0c: add devDeps to import/no-extra rule

## 1.0.4

### Patch Changes

- c74c0db: dynamic load eslint-plugin-tailwindcss
- c74c0db: enable import/no-extra and import/default rule on index

## 1.0.3

### Patch Changes

- 2d67269: ignore import devDeps on scripts files

## 1.0.2

### Patch Changes

- 1f429a7: off etc/no-misused-generics

## 1.0.1

### Patch Changes

- 41ab223: off reduce type-check
- Updated dependencies [41ab223]
  - @aiou/eslint-ignore@0.5.0

## 1.0.0

### Major Changes

- 68f03af: flat eslint config
- 68f03af: upgrade deps major versions

### Minor Changes

- 68f03af: replace eslint-pluin-imports with eslint-plugin-i
- 68f03af: add plugin-etc limit enum usage
- 68f03af: off yml/no-empty-mapping-value on workflow yaml files
- 68f03af: add eslint-plugin-regexp
- 68f03af: update tsconfig.json sort rules

### Patch Changes

- 68f03af: off spaced-comment rules in yaml
- 68f03af: update markdown codeblock ext
- 68f03af: bundle eslint-plugin-standard
- Updated dependencies [68f03af]
- Updated dependencies [68f03af]
  - @aiou/eslint-ignore@0.4.0

## 0.11.2

### Patch Changes

- ab0f0fd: off ssr-friendly and react-refresh rules for test files
- ab0f0fd: add react-refresh
- Updated dependencies [5ec66b6]
- Updated dependencies [ab0f0fd]
- Updated dependencies [ab0f0fd]
  - @aiou/eslint-config-react@0.6.17

## 0.11.1

### Patch Changes

- Updated dependencies [2a3ec88]
  - @aiou/eslint-ignore@0.3.3
  - @aiou/eslint-config-react@0.6.16

## 0.11.0

### Minor Changes

- f974a38: lint markdown

### Patch Changes

- @aiou/eslint-config-react@0.6.15

## 0.10.0

### Minor Changes

- 520a18d: add newlines inside named imports; group imports

### Patch Changes

- @aiou/eslint-config-react@0.6.14

## 0.9.1

### Patch Changes

- b0ed654: pkg json key order
- Updated dependencies [b0ed654]
  - @aiou/eslint-config-react@0.6.13

## 0.9.0

### Minor Changes

- e0409f7: add unused-import override default no-used-vars

### Patch Changes

- @aiou/eslint-config-react@0.6.12

## 0.8.3

### Patch Changes

- 948df24: use func-call-spacing related no-spaced-func deprecated
- Updated dependencies [948df24]
- Updated dependencies [948df24]
  - @aiou/eslint-config-react@0.6.11

## 0.8.2

### Patch Changes

- ffea08d: update react jsx & props indent rules
- Updated dependencies [ffea08d]
  - @aiou/eslint-config-react@0.6.10

## 0.8.1

### Patch Changes

- 53da1bf: warn anonymous function exports which failed react refresh
- Updated dependencies [53da1bf]
- Updated dependencies [53da1bf]
- Updated dependencies [53da1bf]
  - @aiou/eslint-config-react@0.6.9

## 0.8.0

### Minor Changes

- 6c218f1: bump with breaking change version

### Patch Changes

- @aiou/eslint-config-react@0.6.8

## 0.7.8

### Patch Changes

- @aiou/eslint-config-react@0.6.7

## 0.7.7

### Patch Changes

- @aiou/eslint-config-react@0.6.6

## 0.7.6

### Patch Changes

- @aiou/eslint-config-react@0.6.5

## 0.7.5

### Patch Changes

- @aiou/eslint-config-react@0.6.4

## 0.7.4

### Patch Changes

- @aiou/eslint-config-react@0.6.3

## 0.7.3

### Patch Changes

- @aiou/eslint-config-react@0.6.2

## 0.7.2

### Patch Changes

- Updated dependencies [9593680]
  - @aiou/eslint-config-react@0.6.1

## 0.7.1

### Patch Changes

- bda7400: remove prettier in peerdepencies

## 0.7.0

### Minor Changes

- fdf5c62: deprecated prettier

### Patch Changes

- fdf5c62: lint fix
- Updated dependencies [fdf5c62]
- Updated dependencies [fdf5c62]
  - @aiou/eslint-ignore@0.3.2
  - @aiou/eslint-plugin-progress@0.3.1
  - @aiou/eslint-config-react@0.6.0

## 0.6.1

### Patch Changes

- Updated dependencies [ff5fe73]
  - @aiou/eslint-ignore@0.3.1

## 0.6.0

### Minor Changes

- ddaeb01: upgrade deps

### Patch Changes

- Updated dependencies [da297bf]
- Updated dependencies [ddaeb01]
  - @aiou/eslint-ignore@0.3.0
  - @aiou/eslint-plugin-progress@0.3.0
  - @aiou/eslint-config-react@0.5.0

## 0.5.1

### Patch Changes

- 3085c94: update import/no-extraneous-dependencies ignore cjs and mjs configs files
- Updated dependencies [3085c94]
  - @aiou/eslint-config-react@0.4.1

## 0.5.0

### Minor Changes

- 9dee4cf: upgrade standard

### Patch Changes

- Updated dependencies [9dee4cf]
  - @aiou/eslint-config-react@0.4.0

## 0.4.0

### Minor Changes

- aa13b9a: upgrade eslint and deps latest

### Patch Changes

- Updated dependencies [aa13b9a]
  - @aiou/eslint-ignore@0.2.0
  - @aiou/eslint-plugin-progress@0.2.0
  - @aiou/eslint-config-react@0.3.0

## 0.3.2

### Patch Changes

- bb70483: off import named
- Updated dependencies [bb70483]
  - @aiou/eslint-config-react@0.2.2

## 0.3.1

### Patch Changes

- ef2d92f: update plugin-import ignore patterns
- Updated dependencies [ef2d92f]
  - @aiou/eslint-config-react@0.2.1

## 0.3.0

### Minor Changes

- b771401: enable no-extraneous-dependencies https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/no-extraneous-dependencies.md

### Patch Changes

- Updated dependencies [b771401]
  - @aiou/eslint-config-react@0.2.0

## 0.2.4

### Patch Changes

- 2f02c7c: reduce progress pkg size
- Updated dependencies [2f02c7c]
  - @aiou/eslint-plugin-progress@0.1.7

## 0.2.3

### Patch Changes

- d757b20: upgrade eslint-ignore

## 0.2.2

### Patch Changes

- e4376f5: off react/no-unescaped-entities
- Updated dependencies [e4376f5]
- Updated dependencies [f59e4d2]
  - @aiou/eslint-config-react@0.1.3

## 0.2.1

### Patch Changes

- fix require ignore

## 0.2.0

### Minor Changes

- use eslint-ignore

## 0.1.5

### Patch Changes

- a8e98ff: upgrade deps
- Updated dependencies [a8e98ff]
  - @aiou/eslint-plugin-progress@0.1.6
  - @aiou/eslint-config-react@0.1.2

## 0.1.4

### Patch Changes

- upgrade
- Updated dependencies [undefined]
  - @aiou/eslint-plugin-progress@0.1.5
  - @aiou/eslint-config-react@0.1.1

## 0.1.3

### Patch Changes

- upgrade progress
- Updated dependencies [undefined]
  - @aiou/eslint-plugin-progress@0.1.3

## 0.1.2

### Patch Changes

- add eslint plugin progress

## 0.1.1

### Patch Changes

- - format progress output
  - add progress into default
- Updated dependencies [undefined]
  - @aiou/eslint-plugin-progress@0.1.2

## 0.1.0

### Minor Changes

- - add ignorepatterns

### Patch Changes

- Updated dependencies [undefined]
  - @aiou/eslint-config-react@0.1.0

## 0.0.28

### Patch Changes

- a30cd6a: tada
- Updated dependencies [a30cd6a]
  - @aiou/eslint-config-react@0.0.19
