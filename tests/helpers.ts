import { Linter } from 'eslint'

export function lintCode(
  configs: any[],
  code: string,
  filename?: string,
): Linter.LintMessage[] {
  const linter = new Linter({ configType: 'flat' })
  return linter.verify(code, configs, filename)
}
