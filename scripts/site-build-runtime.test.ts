import { build } from 'vite'
import { afterEach, expect, it, vi } from 'vitest'
import { siteBuildRuntime } from '../.storybook/build-runtime'

afterEach(() => vi.unstubAllEnvs())

async function buildInfo() {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    plugins: [
      {
        name: 'runtime-test-entry',
        resolveId: (id) => (id === 'entry' ? '\0entry' : undefined),
        load: (id) => (id === '\0entry' ? 'export default 1' : undefined),
      },
      siteBuildRuntime(),
    ],
    build: { write: false, rollupOptions: { input: 'entry' } },
  })
  const outputs = Array.isArray(result) ? result : [result]
  const asset = outputs
    .flatMap((output) => ('output' in output ? output.output : []))
    .find((output) => output.fileName === 'build-runtime.json')
  if (asset?.type !== 'asset') throw new Error('Missing build runtime')
  return JSON.parse(String(asset.source))
}

it('records the actual builder Node and only the public Vercel SHA', async () => {
  vi.stubEnv('VERCEL_GIT_COMMIT_SHA', 'a'.repeat(40))
  vi.stubEnv('GITHUB_SHA', 'b'.repeat(40))
  vi.stubEnv('SNOWUI_TEST_SECRET', 'must-not-appear')
  expect(await buildInfo()).toEqual({
    node: process.version,
    sha: 'a'.repeat(40),
  })
})

it('uses the CI SHA when Vercel metadata is absent', async () => {
  vi.stubEnv('VERCEL_GIT_COMMIT_SHA', '')
  vi.stubEnv('GITHUB_SHA', 'b'.repeat(40))
  expect(await buildInfo()).toEqual({
    node: process.version,
    sha: 'b'.repeat(40),
  })
})

it('does not publish malformed commit metadata', async () => {
  vi.stubEnv('VERCEL_GIT_COMMIT_SHA', 'not-a-commit')
  vi.stubEnv('GITHUB_SHA', '')
  expect(await buildInfo()).toEqual({ node: process.version, sha: null })
})
