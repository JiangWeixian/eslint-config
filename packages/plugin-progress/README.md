# @aiou/eslint-plugin-progress

ESLint fix reporter inspired by [pretty-quick](https://github.com/azz/pretty-quick).

## Features

Prints friendly eslint fix progress messages.

```console
$ eslint . --fix
```

<div align='center'>

<img src="https://user-images.githubusercontent.com/6839576/148364688-6a9fa8ac-94a3-4897-89fc-a3b64606e93c.png" width="400px" alt="ESLint progress reporter" />

*▲ @aiou/eslint-plugin-progress*

</div>

## Usage

```console
pnpm add -D @aiou/eslint-plugin-progress
```

```js
// eslint.config.mjs
import pluginProgress from '@aiou/eslint-plugin-progress'

export default [
  {
    plugins: {
      progress: pluginProgress,
    },
    rules: {
      'progress/activate': 1,
    },
  },
]
```

`@aiou/eslint-config` already registers this plugin and enables `progress/activate` as a warning.

## Known issues

It doesn't keep the stats of the last file processed.
