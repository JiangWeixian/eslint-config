import {
  describe,
  expect,
  it,
} from 'vitest'

import { aiou } from '../packages/default/index.mjs'
import { lintCode } from './helpers'

async function configsFor(options) {
  return aiou(options).toConfigs()
}

function ruleEntry(configs, ruleId) {
  for (const config of configs) {
    if (config.rules && ruleId in config.rules) {
      return config.rules[ruleId]
    }
  }
  return undefined
}

describe('aiou()', () => {
  it('returns a composer that produces lintable configs', async () => {
    const configs = await configsFor({ ssr: false })
    expect(Array.isArray(configs)).toBe(true)
    expect(Array.isArray(lintCode(configs, 'const x: number = 1', 'test.ts'))).toBe(true)
  })

  it('lints JSX without crashing', async () => {
    const configs = await configsFor({ ssr: false })
    const messages = lintCode(configs, 'export const Foo = () => <div />', 'test.tsx')
    expect(Array.isArray(messages)).toBe(true)
  })
})

describe('style rules', () => {
  it('keeps formatting rules on, delegated to antfu', async () => {
    const configs = await configsFor({ ssr: false })
    expect(ruleEntry(configs, 'style/semi')).toStrictEqual(['error', 'never'])
    expect(ruleEntry(configs, 'style/quotes')?.[1]).toBe('single')
  })

  it('keeps import sorting on', async () => {
    const configs = await configsFor({ ssr: false })
    expect(ruleEntry(configs, 'perfectionist/sort-imports')).toBeDefined()
  })
})

describe('plugins this package adds', () => {
  it('includes storybook', async () => {
    const configs = await configsFor({ ssr: false })
    expect(configs.some(c => c.plugins?.storybook)).toBe(true)
  })

  it('includes progress', async () => {
    const configs = await configsFor({ ssr: false })
    expect(configs.some(c => c.plugins?.progress)).toBe(true)
  })

  it('includes react-hooks', async () => {
    const configs = await configsFor({ ssr: false })
    expect(ruleEntry(configs, 'react-hooks/rules-of-hooks')).toBeDefined()
  })
})

describe('ssr option', () => {
  const code = 'export const width = window.innerWidth'

  it('forbids direct browser globals by default', async () => {
    const configs = await configsFor({})
    const messages = lintCode(configs, code, 'test.tsx')
    expect(messages.some(m => m.ruleId === 'no-restricted-syntax')).toBe(true)
  })

  it('allows browser globals when ssr is false', async () => {
    const configs = await configsFor({ ssr: false })
    const messages = lintCode(configs, code, 'test.tsx')
    expect(messages.some(m => m.ruleId === 'no-restricted-syntax')).toBe(false)
  })
})

describe('regexp option', () => {
  it('enables regexp rules by default', async () => {
    const configs = await configsFor({ ssr: false })
    expect(ruleEntry(configs, 'regexp/no-super-linear-backtracking')).toBeDefined()
  })

  it('drops regexp rules when disabled', async () => {
    const configs = await configsFor({ ssr: false, regexp: false })
    expect(ruleEntry(configs, 'regexp/no-super-linear-backtracking')).toBeUndefined()
  })
})
