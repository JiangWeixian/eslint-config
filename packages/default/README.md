# @aiou/eslint-config

[![npm](https://img.shields.io/npm/v/@aiou/eslint-config)](https://www.npmjs.com/package/@aiou/eslint-config) [![GitHub](https://img.shields.io/npm/l/@aiou/eslint-config)](https://github.com/JiangWeixian/eslint-config/tree/master/packages/default)

A thin wrapper around [`@antfu/eslint-config`](https://github.com/antfu/eslint-config), plus the few things I want on top of it.

The rule set, formatting, and plugin upgrades are owned by antfu. This package only adds:

- SSR-safe linting for JSX and TSX files — forbids direct access to `window`, `document`, `navigator`, `location`, `history`, `localStorage` without `typeof` guards, and forbids enums in JSX/TSX, config, and test files
- `eslint-plugin-react-hooks`
- `eslint-plugin-storybook`
- `eslint-plugin-tailwindcss` (auto-detected when `tailwindcss` and its CSS entry are present)
- `@aiou/eslint-plugin-progress`
- my ignore list, via `@aiou/eslint-ignore`

<div align='center'>

<img src="https://user-images.githubusercontent.com/6839576/148364688-6a9fa8ac-94a3-4897-89fc-a3b64606e93c.png" width="400px" alt="ESLint progress reporter" />

*▲ @aiou/eslint-plugin-progress*

</div>

## Install

```console
npm install @aiou/eslint-config --save-dev
```

Requires **Node.js >= 20.19** and **ESLint >= 10**.

The package installs its own TypeScript 6 toolchain so `@antfu/eslint-config`'s TypeScript and Vitest plugins have a compatible peer without overriding your project's TypeScript version. A fresh install does not require `pnpm.peerDependencyRules` or `allowedVersions` for ESLint 10.

When upgrading a project that previously depended on `eslint-config-next`, remove both `pnpm-lock.yaml` and `node_modules` before reinstalling. pnpm can otherwise reuse its virtual-store lock at `node_modules/.pnpm/lock.yaml` and keep the stale optional `eslint-plugin-jsx-a11y` peer from the old graph.

## Usage

In `eslint.config.mjs`:

```js
import { aiou } from '@aiou/eslint-config'

export default await aiou()
```

### With Options

```js
import { aiou } from '@aiou/eslint-config'

export default await aiou({
  ssr: true,
  regexp: true,
})
```

Every other option is passed through to `@antfu/eslint-config`. For example, to turn formatting off:

```js
export default await aiou({ stylistic: false })
```

### With Custom Overrides

```js
import { aiou } from '@aiou/eslint-config'

export default await aiou(
  { ssr: false },
  {
    ignores: ['**/generated/**'],
  },
  {
    rules: {
      'no-console': 'off',
    },
  },
)
```

In flat config, an `ignores` key in a config object that also sets other keys only scopes that config; keep global ignores in their own object without other keys.

`aiou()` returns a thenable `FlatConfigComposer`, so you can chain `.append()`, `.override()`, etc. `await aiou()` resolves to the flat config array used in the examples above.

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `ssr` | `boolean` | `true` | Enable SSR-safe rules |
| `regexp` | `boolean` | `true` | Enable `eslint-plugin-regexp` recommended rules |
| `tailwindcss` | `boolean` or `{ cssConfigPath?: string }` | `true` | Enable `eslint-plugin-tailwindcss` when `tailwindcss` is installed and the CSS entry exists |
| `ignores` | `string[]` or function | shared `@aiou/eslint-ignore` list | Extra patterns appended to the shared ignore list, or a function called with the shared list that returns the patterns to use |

Passing an array in `ignores` keeps the shared `@aiou/eslint-ignore` patterns and appends your extra patterns after them. Passing a function calls it with the shared list so you can transform it before antfu builds the config:

```js
export default await aiou({
  ignores: ['**/generated/**'],
})
```

All other options go to [`@antfu/eslint-config`](https://github.com/antfu/eslint-config#options).

## Auto-Detection

| Feature | Package | Plugin |
|---------|---------|--------|
| Next.js | `next` | `@next/eslint-plugin-next` |
| Tailwind CSS | `tailwindcss` | `eslint-plugin-tailwindcss` |

Tailwind CSS is enabled when `tailwindcss` is installed and `src/style.css` exists. Point at another stylesheet with `tailwindcss: { cssConfigPath: 'src/index.css' }`, or pass `tailwindcss: false` to turn it off. When the CSS entry is missing, the Tailwind plugin is skipped instead of crashing config loading.

## Style

Formatting comes from antfu's defaults: 2 spaces, single quotes, no semicolons, trailing commas in multiline. The one override is `braceStyle: '1tbs'`, to match existing code. Passing a `stylistic` options object replaces antfu's whole stylistic defaults, including this brace-style override; include `braceStyle: '1tbs'` in that object to keep it.

## Exports

- **`aiou(options?, ...userConfigs)`** — Main factory. Returns a thenable `FlatConfigComposer` that resolves to a flat config array.
