---
"@aiou/eslint-config": major
---

Replace the hand-maintained rule set with a thin wrapper around `@antfu/eslint-config`.

Formatting, import sorting, and plugin upgrades now come from antfu. This package keeps only the SSR rules, `eslint-plugin-react-hooks`, storybook, tailwind, the progress reporter, and the shared ignore list.

The `all` export is gone. `aiou()` now accepts every `@antfu/eslint-config` option alongside `ssr`, `regexp`, and `tailwindcss`.
