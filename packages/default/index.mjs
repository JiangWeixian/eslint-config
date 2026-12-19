import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import process from 'node:process'

import ignoreGlobs from '@aiou/eslint-ignore'
import pluginProgress from '@aiou/eslint-plugin-progress'
import antfu from '@antfu/eslint-config'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import storybookPlugin from 'eslint-plugin-storybook'
import { isPackageExists } from 'local-pkg'

const require = createRequire(import.meta.url)

const GLOB_SCRIPT_EXT = '?([cm])[jt]s?(x)'
const GLOB_TEST_SCRIPT = '**/*.{spec,test}.?([cm])[jt]s?(x)'
const GLOB_TEST_DIRS = '**/{test,tests,e2e,__test__,__tests__}/**'
const GLOB_JSX = '**/*.?([cm])jsx'
const GLOB_TSX = '**/*.?([cm])tsx'

/**
 * Hooks rules. `@antfu/eslint-config` does not ship `eslint-plugin-react-hooks`,
 * and these two rules catch real bugs, so they stay.
 */
function reactHooks() {
  return [
    {
      files: [GLOB_JSX, GLOB_TSX],
      plugins: {
        'react-hooks': pluginReactHooks,
      },
      rules: {
        ...(pluginReactHooks.configs.flat.recommended.rules ?? {}),
      },
    },
  ]
}

/** Forbid direct access to browser globals so the same code can render on the server. */
function ssrReact() {
  return [
    {
      files: [GLOB_JSX, GLOB_TSX],
      rules: {
        'no-restricted-syntax': [
          'error',
          'DebuggerStatement',
          'LabeledStatement',
          'WithStatement',
          {
            selector: 'TSEnumDeclaration',
            message: 'Don\'t declare enums',
          },
          {
            selector: 'MemberExpression[object.name=\'window\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'window\'])',
            message: 'Use \'typeof window !== "undefined" && window.xxx\' for safe DOM access',
          },
          {
            selector: 'Identifier[name=\'window\']:not(UnaryExpression[operator=\'typeof\'] > Identifier)',
            message: 'Direct window access not allowed. Use \'typeof window !== "undefined"\' check first',
          },
          {
            selector: 'MemberExpression[object.name=\'document\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'document\'])',
            message: 'Use \'typeof document !== "undefined" && document.xxx\' for safe DOM access',
          },
          {
            selector: 'Identifier[name=\'document\']:not(UnaryExpression[operator=\'typeof\'] > Identifier)',
            message: 'Direct document access not allowed. Use \'typeof document !== "undefined"\' check first',
          },
          {
            selector: 'MemberExpression[object.name=\'navigator\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'navigator\'])',
            message: 'Use \'typeof navigator !== "undefined" && navigator.xxx\' for safe DOM access',
          },
          {
            selector: 'MemberExpression[object.name=\'location\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'location\'])',
            message: 'Use \'typeof location !== "undefined" && location.xxx\' for safe DOM access',
          },
          {
            selector: 'MemberExpression[object.name=\'history\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'history\'])',
            message: 'Use \'typeof history !== "undefined" && history.xxx\' for safe DOM access',
          },
          {
            selector: 'MemberExpression[object.name=\'localStorage\']:not(LogicalExpression[right=MemberExpression] > MemberExpression[object.name=\'localStorage\'])',
            message: 'Use \'typeof localStorage !== "undefined" && localStorage.xxx\' for safe DOM access',
          },
        ],
      },
    },
    {
      files: [
        `**/*config*.${GLOB_SCRIPT_EXT}`,
        `**/*{client-entry,entry.client}*.${GLOB_SCRIPT_EXT}`,
        GLOB_TEST_SCRIPT,
        GLOB_TEST_DIRS,
      ],
      rules: {
        'no-restricted-syntax': [
          'error',
          'DebuggerStatement',
          'LabeledStatement',
          'WithStatement',
          {
            selector: 'TSEnumDeclaration',
            message: 'Don\'t declare enums',
          },
        ],
      },
    },
  ]
}

function storybook() {
  return [
    ...storybookPlugin.configs['flat/recommended'],
  ]
}

function progress() {
  return [
    {
      plugins: {
        progress: pluginProgress,
      },
      rules: {
        'progress/activate': 1,
      },
    },
  ]
}

function tailwindcss({ cssConfigPath = 'src/style.css' } = {}) {
  const resolvedCssConfigPath = resolve(process.cwd(), cssConfigPath)
  if (!existsSync(resolvedCssConfigPath)) {
    return []
  }

  const pluginTailwindcss = require('eslint-plugin-tailwindcss')
  const recommended = pluginTailwindcss.configs.recommended
  const configs = Array.isArray(recommended)
    ? recommended
    : [recommended]
  const rules = {
    ...(configs.find(c => c.rules)?.rules),
    'tailwindcss/no-custom-classname': 'off',
  }
  return [
    ...configs.map(config => ({
      ...config,
      settings: {
        ...config.settings,
        tailwindcss: {
          ...config.settings?.tailwindcss,
          cssConfigPath: resolvedCssConfigPath,
        },
      },
    })),
    {
      plugins: { tailwindcss: pluginTailwindcss.default ?? pluginTailwindcss },
      rules,
      settings: {
        tailwindcss: {
          cssConfigPath: resolvedCssConfigPath,
        },
      },
    },
  ]
}

export function aiou(options = {}, ...userConfigs) {
  const {
    ssr = true,
    regexp = true,
    tailwindcss: enableTailwindcss = true,
    ignores = [],
    ...antfuOptions
  } = options

  const ignorePatterns = typeof ignores === 'function'
    ? ignores([...ignoreGlobs])
    : [
        ...ignoreGlobs,
        ...ignores,
      ]

  const extras = [
    ...reactHooks(),
    ...storybook(),
    ...progress(),
  ]

  if (enableTailwindcss && isPackageExists('tailwindcss')) {
    const tailwindOptions = typeof enableTailwindcss === 'object'
      ? enableTailwindcss
      : {}
    extras.push(...tailwindcss(tailwindOptions))
  }
  if (ssr) {
    extras.push(...ssrReact())
  }

  return antfu(
    {
      react: true,
      nextjs: isPackageExists('next'),
      stylistic: { braceStyle: '1tbs' },
      ignores: ignorePatterns,
      ...antfuOptions,
      regexp,
    },
    ...extras,
    ...userConfigs,
  )
}
