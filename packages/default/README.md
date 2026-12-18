# @aiou/eslint-config

[![npm](https://img.shields.io/npm/v/@aiou/eslint-config)](https://www.npmjs.com/package/@aiou/eslint-config) [![GitHub](https://img.shields.io/npm/l/@aiou/eslint-config)](https://github.com/JiangWeixian/eslint-config/tree/master/packages/default)

A thin wrapper around [`@antfu/eslint-config`](https://github.com/antfu/eslint-config), plus the few things I want on top of it.

The rule set, formatting, and plugin upgrades are owned by antfu. This package only adds:

- SSR-safe linting — forbids direct access to `window`, `document`, `navigator`, `location`, `history`, `localStorage` without `typeof` guards
- `eslint-plugin-react-hooks`
- `eslint-plugin-storybook`
- `eslint-plugin-tailwindcss` (auto-detected)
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
    rules: {
      'no-console': 'off',
    },
  },
)
```

`aiou()` returns a thenable `FlatConfigComposer`, so you can chain `.append()`, `.override()`, etc. `await aiou()` resolves to the flat config array used in the examples above.

## Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `ssr` | `boolean` | `true` | Enable SSR-safe rules |
| `regexp` | `boolean` | `true` | Enable `eslint-plugin-regexp` recommended rules |
| `tailwindcss` | `boolean` | `true` | Enable `eslint-plugin-tailwindcss` when `tailwindcss` is installed |
| `ignores` | `string[]` | shared `@aiou/eslint-ignore` list | Extra patterns appended to the shared ignore list |

Passing `ignores` in options keeps the shared `@aiou/eslint-ignore` patterns and appends your extra patterns after them:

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

## Style

Formatting comes from antfu's defaults: 2 spaces, single quotes, no semicolons, trailing commas in multiline. The one override is `braceStyle: '1tbs'`, to match existing code.

## Exports

- **`aiou(options?, ...userConfigs)`** — Main factory. Returns a thenable `FlatConfigComposer` that resolves to a flat config array.
