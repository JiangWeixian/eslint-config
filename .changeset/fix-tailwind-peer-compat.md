---
"@aiou/eslint-config": patch
---

Apply `tailwindcss.cssConfigPath` to the global Tailwind plugin config so non-JSX file extensions use it, and install TypeScript 6 into the wrapper's toolchain so `@antfu/eslint-config`'s TypeScript and Vitest plugins resolve a compatible peer without consumer overrides.
