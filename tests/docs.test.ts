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
const bannedPatterns = [
  {
    label: '.eslintrc',
    pattern: /\.eslintrc/,
  },
  {
    label: 'ignorePatterns:',
    pattern: /ignorePatterns:/,
  },
  {
    label: '@aiou/progress',
    pattern: /@aiou\/progress/,
  },
  {
    label: 'require(@aiou/eslint-ignore)',
    pattern: /require\(\s*['"]@aiou\/eslint-ignore['"]\s*\)/,
  },
]

function isPathToken(token: string) {
  if (/^(?:packages|tests|docs|\.github)\//.test(token)) {
    return true
  }
  return /^[\w.-]+\.(?:cjs|cts|js|json|md|mjs|mts|ts|tsx|yaml|yml)$/.test(token)
}

describe('documentation', () => {
  it('uses flat config examples in package READMEs', () => {
    for (const file of packageReadmes) {
      const content = readFileSync(resolve(root, file), 'utf8')

      for (const { label, pattern } of bannedPatterns) {
        expect(content, `${file} contains ${label}`).not.toMatch(pattern)
      }
    }
  })

  it('documents the thenable composer and merged ignores', () => {
    const content = readFileSync(resolve(root, 'packages/default/README.md'), 'utf8')

    expect(content).toContain('FlatConfigComposer')
    expect(content).toContain('await aiou()')
    expect(content).toContain('@aiou/eslint-ignore')
    expect(content).toContain('appends')
    expect(content).not.toMatch(/ignores: \['\*\*\/generated\/\*\*'\],\s*rules:/)
  })

  it('runs the local check in CI for every pull request', () => {
    const ciPath = resolve(root, '.github/workflows/ci.yml')
    const content = readFileSync(ciPath, 'utf8')
    const trigger = content.split(/\njobs:/)[0]

    expect(existsSync(ciPath)).toBe(true)
    expect(trigger).toContain('pull_request:')
    expect(trigger).not.toContain('branches:')
    expect(content).toMatch(/\bpnpm check\b/)
  })

  it('keeps vendored agent skills out of the repository', () => {
    expect(existsSync(resolve(root, '.agents/skills'))).toBe(false)
    expect(existsSync(resolve(root, 'skills-lock.json'))).toBe(false)
  })

  it('publishes npm packages with OIDC trusted publishing in one workflow', () => {
    const workflowPath = resolve(root, '.github/workflows/release.yml')
    const content = readFileSync(workflowPath, 'utf8')
    const rootManifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'))

    expect(existsSync(resolve(root, '.github/workflows/snapshot-release.yml'))).toBe(false)
    expect(content).toContain('workflow_dispatch:')
    expect(content).toContain('if: github.event_name == \'push\'')
    expect(content).toContain('if: github.event_name == \'workflow_dispatch\'')
    expect(content).toContain('id-token: write')
    expect(content).toContain('registry-url: \'https://registry.npmjs.org\'')
    expect(content).toContain('pnpm ci:snapshot')
    expect(content).toContain('pnpm ci:prerelease')
    expect(content).not.toContain('_authToken')
    expect(content).not.toContain('Creating .npmrc')
    expect(rootManifest.scripts['ci:prerelease']).toContain('--tag snapshot')
  })

  it('points every package repository at the GitHub repository', () => {
    for (const dir of ['default', 'ignore', 'plugin-progress']) {
      const manifest = JSON.parse(readFileSync(resolve(root, 'packages', dir, 'package.json'), 'utf8'))

      expect(manifest.repository.url, `${dir} repository url`).toBe('git+https://github.com/JiangWeixian/eslint-config.git')
    }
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
      if (isPathToken(token)) {
        pathTokens.push(token)
      }
    }

    expect(pathTokens.length).toBeGreaterThan(0)
    for (const token of pathTokens) {
      expect(existsSync(resolve(root, token)), `AGENTS.md path ${token} exists`).toBe(true)
    }
  })
})
