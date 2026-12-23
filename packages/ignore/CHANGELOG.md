# @aiou/eslint-ignore

## 0.6.4

### Patch Changes

- c5a857b: Make the CJS entrypoint the single ignore pattern source, remove duplicate patterns, and publish NodeNext ESM/CJS type declarations.

## 0.6.3

### Patch Changes

- 16ab781: Upgrade `eslint-plugin-tailwindcss` to `4.0.0-alpha.6` and `tailwindcss` to v4.
  - `tailwindcss` is now an optional peer dependency requiring `^4.0.0`
  - Config adapted to alpha.6 API (`configs.recommended` replaces `configs['flat/recommended']`)
  - Removed deprecated `migration-from-tailwind-2` rule from typegen
  - Added `vendor`, `coverage`, `storybook-static`, `test-results`, `docs`, `samples` to default ignore patterns

## 0.6.2

### Patch Changes

- 4897a44: Add `.planning` directory to default ignore patterns.

## 0.6.1

### Patch Changes

- 1f2e12b: ignore .opencode

## 0.6.0

### Minor Changes

- 479e4fa: support esm

## 0.5.2

### Patch Changes

- 20fd256: add .vitepress

## 0.5.1

### Patch Changes

- 07c8e28: ignore all files under dts fold

## 0.5.0

### Minor Changes

- 41ab223: add rust ignore

## 0.4.0

### Minor Changes

- 68f03af: add root glob star

### Patch Changes

- 68f03af: add duplicate glob star

## 0.3.3

### Patch Changes

- 2a3ec88: update exports field order, default should be last one

## 0.3.2

### Patch Changes

- fdf5c62: lint fix

## 0.3.1

### Patch Changes

- ff5fe73: ignore dts

## 0.3.0

### Minor Changes

- da297bf: ignore \*.d.ts
- ddaeb01: upgrade deps

## 0.2.0

### Minor Changes

- aa13b9a: upgrade eslint and deps latest

## 0.1.2

### Patch Changes

- efee7f6: fix export types

## 0.1.1

### Patch Changes

- update readme

## 0.1.0

### Minor Changes

- ignore files gitignore and self patters
