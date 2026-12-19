import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import { aiou } from '../packages/default/index.mjs'
import { lintCode } from './helpers'

const packagePresence = vi.hoisted(() => ({
  next: false,
  tailwindcss: false,
}))

const originalCwd = process.cwd()

vi.mock('../packages/default/node_modules/local-pkg/dist/index.mjs', () => ({
  isPackageExists: (name: string) => Boolean(packagePresence[name as keyof typeof packagePresence]),
}))

async function configsFor(options) {
  return aiou(options).toConfigs()
}

function ruleEntry(configs, ruleId) {
  let entry
  for (const config of configs) {
    if (config.rules && ruleId in config.rules) {
      entry = config.rules[ruleId]
    }
  }
  return entry
}

function collectIgnores(configs) {
  return configs.flatMap(config => config.ignores ?? [])
}

function restrictedMessages(configs, code, filename) {
  return lintCode(configs, code, filename)
    .filter(message => message.ruleId === 'no-restricted-syntax')
}

describe('aiou()', () => {
  it('returns a composer that resolves to lintable configs', async () => {
    const composer = aiou({ ssr: false })

    expect(typeof composer.toConfigs).toBe('function')
    expect(typeof composer.then).toBe('function')

    const configs = await composer

    expect(configs.some(config => config.plugins?.progress)).toBe(true)
    expect(lintCode(configs, 'export const x: number = 1\n', 'test.ts')).toStrictEqual([])
  })

  it('lints valid JSX without errors', async () => {
    const configs = await configsFor({ ssr: false })
    const messages = lintCode(configs, 'export const Foo = () => <div />\n', 'test.tsx')

    expect(messages).toStrictEqual([])
  })
})

describe('ignore options', () => {
  it('keeps the shared default ignores', async () => {
    const configs = await configsFor({ ssr: false })
    const ignores = collectIgnores(configs)

    expect(ignores).toContain('**/docs')
    expect(ignores).toContain('**/.agents')
  })

  it('merges user ignores after the shared defaults', async () => {
    const configs = await configsFor({
      ssr: false,
      ignores: ['custom/**'],
    })
    const ignores = collectIgnores(configs)

    expect(ignores).toContain('**/docs')
    expect(ignores).toContain('custom/**')
  })

  it('lets a function transform the shared default ignores', async () => {
    let receivedIgnores
    const configs = await configsFor({
      ssr: false,
      ignores: (originals) => {
        receivedIgnores = originals
        return [...originals, 'custom/**']
      },
    })
    const ignores = collectIgnores(configs)

    expect(receivedIgnores).toContain('**/docs')
    expect(receivedIgnores).toContain('**/.agents')
    expect(ignores).toContain('**/docs')
    expect(ignores).toContain('custom/**')
  })
})

describe('style rules', () => {
  it('keeps formatting rules on, delegated to antfu', async () => {
    const configs = await configsFor({ ssr: false })

    expect(ruleEntry(configs, 'style/semi')).toStrictEqual(['error', 'never'])
    expect(ruleEntry(configs, 'style/quotes')?.[1]).toBe('single')
    expect(ruleEntry(configs, 'style/brace-style')).toStrictEqual([
      'error',
      '1tbs',
      { allowSingleLine: true },
    ])
  })

  it('removes style rules when stylistic is disabled', async () => {
    const configs = await configsFor({
      ssr: false,
      stylistic: false,
    })

    expect(ruleEntry(configs, 'style/brace-style')).toBeUndefined()
    expect(ruleEntry(configs, 'style/semi')).toBeUndefined()
  })

  it('keeps import sorting on', async () => {
    const configs = await configsFor({ ssr: false })

    expect(ruleEntry(configs, 'perfectionist/sort-imports')).toBeDefined()
  })
})

describe('plugins this package adds', () => {
  it('includes storybook', async () => {
    const configs = await configsFor({ ssr: false })

    expect(configs.some(config => config.plugins?.storybook)).toBe(true)
  })

  it('includes progress', async () => {
    const configs = await configsFor({ ssr: false })

    expect(configs.some(config => config.plugins?.progress)).toBe(true)
  })

  it('includes react-hooks', async () => {
    const configs = await configsFor({ ssr: false })

    expect(ruleEntry(configs, 'react-hooks/rules-of-hooks')).toBeDefined()
  })
})

describe('ssr option', () => {
  const windowCode = 'export const width = window.innerWidth\n'
  const enumCode = 'export enum Mode { A }\n'

  it('forbids direct browser globals in TSX files by default', async () => {
    const configs = await configsFor({})

    expect(restrictedMessages(configs, windowCode, 'test.tsx')).not.toStrictEqual([])
  })

  it('allows direct browser globals in TS files by default', async () => {
    const configs = await configsFor({})

    expect(restrictedMessages(configs, windowCode, 'test.ts')).toStrictEqual([])
  })

  it('forbids enums in config and TSX files by default', async () => {
    const configs = await configsFor({})

    expect(restrictedMessages(configs, enumCode, 'vite.config.ts')).not.toStrictEqual([])
    expect(restrictedMessages(configs, enumCode, 'test.tsx')).not.toStrictEqual([])
  })

  it('allows browser globals and enums when ssr is false', async () => {
    const configs = await configsFor({ ssr: false })

    expect(restrictedMessages(configs, windowCode, 'test.tsx')).toStrictEqual([])
    expect(restrictedMessages(configs, enumCode, 'vite.config.ts')).toStrictEqual([])
    expect(restrictedMessages(configs, enumCode, 'test.tsx')).toStrictEqual([])
  })
})

describe('regexp option', () => {
  it('enables regexp rules by default', async () => {
    const configs = await configsFor({ ssr: false })

    expect(ruleEntry(configs, 'regexp/no-super-linear-backtracking')).toBeDefined()
  })

  it('drops regexp rules when disabled', async () => {
    const configs = await configsFor({
      ssr: false,
      regexp: false,
    })

    expect(ruleEntry(configs, 'regexp/no-super-linear-backtracking')).toBeUndefined()
  })
})

describe('tailwindcss option', () => {
  afterEach(() => {
    packagePresence.tailwindcss = false
    process.chdir(originalCwd)
  })

  it('skips tailwindcss when the default css entry is missing', async () => {
    packagePresence.tailwindcss = true
    const configs = await configsFor({ ssr: false })

    expect(configs.some(config => config.plugins?.tailwindcss)).toBe(false)
  })

  it('enables tailwindcss with a configured css entry', async () => {
    packagePresence.tailwindcss = true
    const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
    const cssConfigPath = resolve(root, 'packages/default/node_modules/tailwindcss/index.css')
    process.chdir(resolve(root, 'packages/default'))

    try {
      const configs = await configsFor({
        ssr: false,
        tailwindcss: { cssConfigPath },
      })

      expect(configs.some(config => config.plugins?.tailwindcss)).toBe(true)
      expect(configs.some(config => config.settings?.tailwindcss?.cssConfigPath === cssConfigPath)).toBe(true)
      expect(() => lintCode(configs, 'export const Foo = () => <div className="p-4 m-2" />\n', 'test.tsx')).not.toThrow()
      expect(() => lintCode(configs, 'const cls = classnames(\'p-4\', \'m-2\')\n', 'test.mjs')).not.toThrow()
    } finally {
      process.chdir(originalCwd)
    }
  })
})
