import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const packageReadmes = [
  'packages/default/README.md',
  'packages/ignore/README.md',
  'packages/plugin-progress/README.md',
]
const bannedTokens = [
  '.eslintrc',
  'ignorePatterns:',
  '@aiou/progress',
  'require(\'@aiou/eslint-ignore\')',
]

describe('documentation', () => {
  it('uses flat config examples in package READMEs', () => {
    for (const file of packageReadmes) {
      const content = readFileSync(resolve(root, file), 'utf8')

      for (const token of bannedTokens) {
        expect(content, `${file} contains ${token}`).not.toContain(token)
      }
    }
  })

  it('documents the thenable composer and merged ignores', () => {
    const content = readFileSync(resolve(root, 'packages/default/README.md'), 'utf8')

    expect(content).toContain('FlatConfigComposer')
    expect(content).toContain('await aiou()')
    expect(content).toContain('@aiou/eslint-ignore')
    expect(content).toContain('appends')
  })
})

describe('agent instructions', () => {
  it('names every package, existing paths, and existing scripts', () => {
    const agentsPath = resolve(root, 'AGENTS.md')
    const rootManifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

    expect(existsSync(agentsPath)).toBe(true)
    const content = readFileSync(agentsPath, 'utf8')

    for (const dir of [
      'packages/default',
      'packages/ignore',
      'packages/plugin-progress',
      'tests/',
    ]) {
      expect(content, `AGENTS.md names ${dir}`).toContain(dir)
      expect(existsSync(resolve(root, dir)), `${dir} exists`).toBe(true)
    }

    for (const match of content.matchAll(/\bpnpm (?:run )?([\w:-]+)/g)) {
      expect(rootManifest.scripts?.[match[1]], `pnpm ${match[1]} exists`).toBeDefined()
    }

    const pathTokens = []
    for (const match of content.matchAll(/`([^`\n]+)`/g)) {
      const token = match[1]
      if (/^(?:packages|tests|\.github)\//.test(token)) {
        pathTokens.push(token)
      }
    }

    expect(pathTokens.length).toBeGreaterThan(0)
    for (const token of pathTokens) {
      expect(existsSync(resolve(root, token)), `AGENTS.md path ${token} exists`).toBe(true)
    }
  })
})
