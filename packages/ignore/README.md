# @aiou/eslint-ignore

Collection of common ESLint ignore patterns derived from gitignore templates and common tooling output.

[![npm](https://img.shields.io/npm/v/@aiou/eslint-ignore)](https://www.npmjs.com/package/@aiou/eslint-ignore) [![GitHub](https://img.shields.io/npm/l/@aiou/eslint-ignore)](https://github.com/JiangWeixian/eslint-config/tree/master/packages/ignore)

The list is generated from [Node's gitignore template](https://github.com/github/gitignore/blob/master/Node.gitignore) plus common ESLint ignore patterns.

## Install

```console
npm install @aiou/eslint-ignore --save-dev
```

## Usage

```js
// eslint.config.mjs
import ignorePatterns from '@aiou/eslint-ignore'

export default [
  {
    ignores: [...ignorePatterns],
  },
]
```

`@aiou/eslint-config` uses this package as its shared default ignore list. Options passed to `aiou({ ignores })` append to these defaults rather than replacing them.
