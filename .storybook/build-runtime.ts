import type { Plugin } from 'vite'

/** Record the runtime of the process that actually builds the static site. */
export function siteBuildRuntime(): Plugin {
  return {
    name: 'snow-ui-build-runtime',
    apply: 'build',
    generateBundle() {
      // Bun's process.version is a compatibility value, not a Node runtime.
      if (process.versions.bun) {
        throw new Error('The site build runtime must be Node.js')
      }
      const commit =
        process.env.VERCEL_GIT_COMMIT_SHA || process.env.GITHUB_SHA || ''
      this.emitFile({
        type: 'asset',
        fileName: 'build-runtime.json',
        source: `${JSON.stringify({
          node: process.version,
          sha: /^[a-f0-9]{40}$/.test(commit) ? commit : null,
        })}\n`,
      })
    },
  }
}
