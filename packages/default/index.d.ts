import type antfu from '@antfu/eslint-config'
import type { OptionsConfig } from '@antfu/eslint-config'

export interface AiouOptions extends OptionsConfig {
  /**
   * Forbid direct access to browser globals so the same code can render on the server.
   * @default true
   */
  ssr?: boolean
  /**
   * Enable `eslint-plugin-tailwindcss` when `tailwindcss` is installed.
   * @default true
   */
  tailwindcss?: boolean
}

export declare function aiou(
  options?: AiouOptions,
  ...userConfigs: any[]
): ReturnType<typeof antfu>
