import { execFileSync } from 'node:child_process'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// GitHub runs a `run:` step without an explicit shell as `bash -e {0}`: no
// pipefail, so `failing-command | tee log` passes. `shell: bash` runs
// `bash --noprofile --norc -eo pipefail {0}`. Every workflow with `run:`
// steps sets it as the default, and no step picks another shell.
const root = join(import.meta.dirname, '..')
const dir = join(root, '.github/workflows')
const workflows = readdirSync(dir)
  .filter((file) => /\.ya?ml$/.test(file))
  .map((file) => ({ file, source: readFileSync(join(dir, file), 'utf8') }))

describe('workflows', () => {
  it('selects a patched Node before running dependency tools, including inside browser images', () => {
    const engines = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
      .engines.node as string
    for (const { source } of workflows) {
      const jobs = source.split('jobs:\n')[1] ?? ''
      for (const job of jobs.split(/^ {2}[\w-]+:\n/m)) {
        if (
          !/uses: oven-sh\/setup-bun@|npm ci --prefix \.github\/bun|name: Setup (?:locked )?Bun\n/.test(
            job,
          )
        )
          continue
        const node = job.match(/node-version: (\d+\.\d+\.\d+)\n/)
        expect(
          node,
          'Bun job must select an explicit patched Node',
        ).not.toBeNull()
        expect(
          execFileSync(
            'bun',
            [
              '-e',
              'process.stdout.write(String(Bun.semver.satisfies(process.argv[1], process.argv[2])))',
              node?.[1] ?? '',
              engines,
            ],
            { encoding: 'utf8' },
          ),
        ).toBe('true')
        const install = job.search(/(?:run: bun install|npm ci --prefix)/)
        expect(install).toBeGreaterThan(-1)
        const setup = job.indexOf('uses: actions/setup-node@')
        expect(setup).toBeGreaterThan(-1)
        expect(setup).toBeLessThan(install)
      }
    }
  })

  it.each(workflows.filter(({ source }) => /^\s+run:/m.test(source)))(
    '$file runs its steps in bash with pipefail',
    ({ source }) => {
      expect(source).toMatch(/^defaults:\n {2}run:\n {4}shell: bash\n/m)
      expect(source.match(/^\s+shell: (?!bash\s*$).*$/gm) ?? []).toEqual([])
    },
  )
})

describe('production workflow secret boundary', () => {
  const release = readFileSync(join(dir, 'release.yml'), 'utf8')
  const production = readFileSync(join(dir, 'production.yml'), 'utf8')
  const caller = release.split('\n  production:\n')[1].split('\n  #')[0]
  const contract = production
    .split('  workflow_call:\n')[1]
    .split('  workflow_dispatch:')[0]
  const names = [
    'SNOWUI_SITE_AUTOMATION_SECRET',
    'SNOWUI_DEMO_AUTOMATION_SECRET',
  ]

  it('forwards exactly the required named environment secrets to the release check', () => {
    // Environment secrets are empty across workflow_call unless explicitly
    // forwarded. Validate both sides, without inheriting unrelated secrets.
    const forwarded = Array.from(
      caller.matchAll(/^ {6}(\w+): \$\{\{ secrets\.(\w+) \}\}$/gm),
      ([, name, value]) => [name, value],
    )
    expect(forwarded).toEqual(names.map((name) => [name, name]))
    expect(caller).not.toMatch(/secrets: inherit/)
    const required = Array.from(
      contract.matchAll(/^ {6}(\w+):\n {8}required: true$/gm),
      ([, name]) => name,
    )
    expect(required).toEqual(names)
  })

  it('keeps secret consumption inside the protected main-only environment', () => {
    expect(production).toContain("if: github.ref == 'refs/heads/main'")
    expect(production).toContain('environment: production-e2e')
    expect(caller).toContain("github.ref == 'refs/heads/main'")
    expect(caller).toContain("needs.gate.outputs.passed == 'true'")
    expect(caller).toContain('contents: read\n      deployments: read')
    expect(caller).not.toMatch(/(?:contents|deployments|actions): write/)
  })
})

// The Build Check jobs that run browsers run in the official Playwright
// image, which has the browsers and their system packages, instead of
// installing them (apt) on the runner: the image visual/Dockerfile pins by
// digest (`bun run visual`'s), written out once in build-check.yml with the
// `playwright-image` anchor and aliased by every other job. Its tag must be
// the version of every playwright-core in bun.lock (behind playwright and
// @playwright/test, so what `bun install --frozen-lockfile` puts in
// node_modules): another version looks for browser builds the image doesn't
// have. Dependabot bumps Playwright in package.json and bun.lock only, so
// its PR fails here until the new image is pinned in both files.
describe('Playwright image', () => {
  const pinned = readFileSync(join(root, 'visual/Dockerfile'), 'utf8').match(
    /^FROM (\S+)$/m,
  )?.[1]
  const buildCheck = workflows.find(
    ({ file }) => file === 'build-check.yml',
  )?.source

  it('visual/Dockerfile pins the image of the locked Playwright by digest', () => {
    const lock = readFileSync(join(root, 'bun.lock'), 'utf8')
    const locked = new Set(
      Array.from(lock.matchAll(/"playwright-core@([^"]+)"/g), ([, v]) => v),
    )
    const tag = pinned?.match(
      /^mcr\.microsoft\.com\/playwright:v(.+)-noble@sha256:[0-9a-f]{64}$/,
    )?.[1]
    expect(
      [...locked],
      `visual/Dockerfile pins ${pinned}: pin mcr.microsoft.com/playwright:v<locked version>-noble by digest there and in build-check.yml (CONTRIBUTING.md, Visual regression tests)`,
    ).toEqual([tag])
  })

  // Every `container:` and `image:` in build-check.yml is one of the two
  // anchors (storybook-tests' container and its image, the pinned one), an
  // alias of them, or a container mapping (visual's) with such an image.
  it('is the image of every container in build-check.yml', () => {
    const values = Array.from(
      buildCheck?.matchAll(/^ +(container|image):(.*?)(?: +#.*)?$/gm) ?? [],
      ([, key, value]) => `${key}:${value}`,
    )
    const aliases = [
      'container:',
      'container: *playwright-container',
      'image: *playwright-image',
    ]
    expect(values.filter((value) => !aliases.includes(value))).toEqual([
      'container: &playwright-container',
      `image: &playwright-image ${pinned}`,
    ])
  })

  it('production uses the same locked browser image as Build Check', () => {
    const source = workflows.find(
      ({ file }) => file === 'production.yml',
    )?.source
    expect(source?.match(/^ +image: (.+)$/m)?.[1]).toBe(pinned)
  })

  it.each(workflows)(
    "$file doesn't install Playwright's browsers",
    ({ source }) => {
      expect(source).not.toMatch(/playwright install/)
    },
  )
})

// In the Playwright image Bun comes from npm, locked with its hashes in
// .github/bun (`npm ci`): setup-bun, which the other jobs use, needs unzip.
// It must be the Bun package.json's packageManager names, setup-bun's.
describe('Bun in the Playwright image', () => {
  const json = (path: string) =>
    JSON.parse(readFileSync(join(root, path), 'utf8'))
  const lock = json('.github/bun/package-lock.json')
  const regenerate =
    'set the version in .github/bun/package.json, then run `npm install --package-lock-only` there'

  it(".github/bun locks packageManager's Bun", () => {
    const { packageManager } = json('package.json')
    const locked = [
      json('.github/bun/package.json').dependencies.bun,
      lock.packages['node_modules/bun'].version,
    ].map((version) => `bun@${version}`)
    expect(locked, regenerate).toEqual([packageManager, packageManager])
  })

  // bun's postinstall downloads a binary package missing from node_modules
  // from the registry, unverified: the runners' ones must be in the lock.
  // Bun 1.4 ships one x64 binary instead of a separate baseline package.
  // These are the two Linux architectures used by the browser jobs.
  it.each(['linux-x64', 'linux-aarch64'])(
    '.github/bun locks @oven/bun-%s with its hash',
    (platform) => {
      const { version, integrity } =
        lock.packages[`node_modules/@oven/bun-${platform}`] ?? {}
      expect({ version, integrity }, regenerate).toEqual({
        version: lock.packages['node_modules/bun'].version,
        integrity: expect.stringMatching(/^sha512-/),
      })
    },
  )
})

// A GITHUB_TOKEN-dispatched Release does not reliably emit workflow_run.
// The primary observer must be an explicit dependent reusable call.
describe('production notification release hook', () => {
  const release = readFileSync(join(dir, 'release.yml'), 'utf8')
  const hook = release.split('\n  notify-production:\n')[1].split('\n  #')[0]
  it('observes completed production including failure without changing release gates', () => {
    expect(hook).toContain('needs: [gate, released, promote, production]')
    expect(hook).toContain('always()')
    expect(hook).toContain("inputs.mode == 'release'")
    expect(hook).toContain("needs.released.outputs.released == 'true'")
    expect(hook).toContain("needs.promote.outputs.current == 'true'")
    expect(hook).toContain("needs.production.result != 'skipped'")
    expect(hook).toContain(
      'uses: ./.github/workflows/production-notifications.yml',
    )
    expect(hook).toMatch(/release-run-id: \$\{\{ github\.run_id \}\}/)
    expect(hook).not.toContain('secrets: inherit')
    expect(hook).not.toContain('SNOWUI_SITE_AUTOMATION_SECRET')
    expect(hook).not.toContain('SNOWUI_DEMO_AUTOMATION_SECRET')
  })
})

describe('one-shot event acceptance', () => {
  const release = readFileSync(join(dir, 'release.yml'), 'utf8')
  const acceptance = release
    .split('\n  accept-production-notifications:\n')[1]
    .split('\n  #')[0]
  const notifier = readFileSync(
    join(dir, 'production-notifications.yml'),
    'utf8',
  )
  it('runs only after the stable production notification hook with a durable retirement output', () => {
    expect(acceptance).toContain(
      'needs: [gate, released, promote, production, notify-production]',
    )
    expect(acceptance).toContain('always()')
    expect(acceptance).toContain("inputs.mode == 'release'")
    expect(acceptance).toContain(
      "needs.notify-production.outputs.acceptance-required != 'false'",
    )
    expect(notifier).toMatch(
      /value: \$\{\{ jobs\.notify\.outputs\.acceptance-required \}\}/,
    )
    expect(notifier).toMatch(
      /acceptance-required: \$\{\{ steps\.observe\.outputs\.acceptance-required \}\}/,
    )
    expect(acceptance).toContain('group: production-telegram-state')
    expect(acceptance).toMatch(/ref: \$\{\{ github\.workflow_sha \}\}/)
    expect(acceptance).toContain(
      'python3 -B scripts/production-release-acceptance.py',
    )
    expect(acceptance).not.toContain('secrets.')
    expect(acceptance).not.toContain('TELEGRAM_BOT_TOKEN')
    expect(acceptance).not.toContain('vercel')
  })
})
