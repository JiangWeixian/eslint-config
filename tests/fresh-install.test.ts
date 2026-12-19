import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pnpmVersion = '11.9.0'

function runPnpm(cwd: string, args: string[]) {
  return spawnSync('npx', ['--yes', `pnpm@${pnpmVersion}`, ...args], {
    cwd,
    encoding: 'utf8',
    env: {
      ...process.env,
      CI: 'true',
    },
    timeout: 110_000,
  })
}

describe('fresh install peer compatibility', () => {
  it('does not install jsx-a11y or report peer issues from an empty lockfile', () => {
    const fixture = mkdtempSync(join(tmpdir(), 'aiou-fresh-install-'))

    try {
      for (const pkg of ['ignore', 'plugin-progress', 'default']) {
        mkdirSync(join(fixture, 'packages', pkg), { recursive: true })
        cpSync(
          resolve(root, 'packages', pkg, 'package.json'),
          join(fixture, 'packages', pkg, 'package.json'),
        )
      }

      writeFileSync(
        join(fixture, 'pnpm-workspace.yaml'),
        'packages:\n  - packages/*\n',
      )
      writeFileSync(
        join(fixture, 'package.json'),
        JSON.stringify({
          name: 'aiou-fresh-install-fixture',
          private: true,
          packageManager: `pnpm@${pnpmVersion}`,
          devDependencies: {
            '@aiou/eslint-config': 'workspace:*',
            'eslint': '10.17.0',
            'typescript': '5.9.3',
            'vitest': '4.1.11',
          },
        }, null, 2),
      )

      const install = runPnpm(fixture, ['install', '--ignore-scripts', '--prefer-offline'])
      expect(install.status, install.stderr || install.stdout).toBe(0)
      expect(existsSync(join(fixture, 'node_modules', 'eslint-plugin-jsx-a11y'))).toBe(false)

      const peers = runPnpm(fixture, ['peers', 'check'])
      expect(peers.status, peers.stderr || peers.stdout).toBe(0)
      expect(`${peers.stdout}${peers.stderr}`).toContain('No peer dependency issues found')

      const lockfile = readFileSync(join(fixture, 'pnpm-lock.yaml'), 'utf8')
      expect(lockfile).not.toContain('eslint-plugin-jsx-a11y@6.10.2')
    } finally {
      rmSync(fixture, { recursive: true, force: true })
    }
  }, 120_000)
})
