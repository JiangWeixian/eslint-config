import type antfu from '@antfu/eslint-config'
import type { OptionsConfig } from '@antfu/eslint-config'

export interface TailwindcssOptions {
  /**
   * Path to the Tailwind CSS entry file.
   * Defaults to `src/style.css`.
   */
  cssConfigPath?: string
}

export interface AiouOptions extends OptionsConfig {
  /**
   * Forbid direct access to browser globals so the same code can render on the server.
   * @default true
   */
  ssr?: boolean
  /**
   * Enable `eslint-plugin-tailwindcss` when `tailwindcss` is installed and its CSS entry exists.
   * Set `cssConfigPath` to point at a different stylesheet.
   * @default true
   */
  tailwindcss?: boolean | TailwindcssOptions
}

export declare function aiou(
  options?: AiouOptions,
  ...userConfigs: any[]
): ReturnType<typeof antfu>
