import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

const require = createRequire(import.meta.url)
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const packageDirs = [
  'packages/default',
  'packages/ignore',
  'packages/plugin-progress',
]

function readJson(path: string) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') {
    return [value]
  }
  if (Array.isArray(value)) {
    return value.flatMap(collectStrings)
  }
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings)
  }
  return []
}

describe('ignore patterns', () => {
  it('exports the same unique patterns from CJS and ESM', async () => {
    const cjs = require('../packages/ignore/index.js')
    const esm = (await import('../packages/ignore/index.mjs')).default

    expect(esm).toStrictEqual(cjs)
    expect(cjs).toHaveLength(93)
    expect(new Set(cjs).size).toBe(93)
  })

  it('keeps pattern literals out of the ESM entrypoint', () => {
    const source = readFileSync(resolve(root, 'packages/ignore/index.mjs'), 'utf8')

    expect(source).not.toContain('**/')
  })

  it('declares matching ESM and CJS type entrypoints', () => {
    const manifest = readJson(resolve(root, 'packages/ignore/package.json'))
    const entry = manifest.exports['.']

    expect(entry.import).toStrictEqual({
      types: './index.d.mts',
      default: './index.mjs',
    })
    expect(entry.require).toStrictEqual({
      types: './index.d.cts',
      default: './index.js',
    })
  })
})

describe('package contracts', () => {
  it('lists existing files and export targets in every manifest', () => {
    for (const dir of packageDirs) {
      const packageDir = resolve(root, dir)
      const manifest = readJson(resolve(packageDir, 'package.json'))
      const files = manifest.files ?? []
      const targets = [
        manifest.main,
        manifest.module,
        manifest.types,
        manifest.typings,
        ...collectStrings(manifest.exports),
      ].filter(Boolean)

      expect(files.length, `${dir} files allowlist`).toBeGreaterThan(0)
      for (const file of files) {
        expect(existsSync(resolve(packageDir, file)), `${dir} files entry ${file}`).toBe(true)
      }
      for (const target of targets) {
        expect(existsSync(resolve(packageDir, target)), `${dir} export target ${target}`).toBe(true)
        if (target !== './package.json') {
          expect(files, `${dir} files includes ${target}`).toContain(target.replace(/^\.\//, ''))
        }
      }
    }
  })

  it('keeps legacy plugin entrypoints out of the published package', () => {
    const packageDir = resolve(root, 'packages/plugin-progress')
    const manifest = readJson(resolve(packageDir, 'package.json'))

    expect(manifest.files).toStrictEqual(['create-progress-reporter.js', 'index.js'])
    expect(manifest.scripts?.test).toBeUndefined()
    expect(existsSync(resolve(packageDir, '.eslintplugin.js'))).toBe(false)
    expect(existsSync(resolve(packageDir, '.npmignore'))).toBe(false)
  })

  it('keeps one lint-staged configuration source', () => {
    const rootManifest = readJson(resolve(root, 'package.json'))

    expect(rootManifest['lint-staged']).toBeDefined()
    expect(existsSync(resolve(root, '.lintstagedrc'))).toBe(false)
  })

  it('ships a TypeScript 6 toolchain for antfu peer compatibility', () => {
    const manifest = readJson(resolve(root, 'packages/default/package.json'))

    expect(manifest.dependencies.typescript).toBe('^6.0.0')
  })
})
