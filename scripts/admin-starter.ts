import { copyFileSync } from 'node:fs'

// Keep the original guide URLs byte-identical to the named registry items.
const output = new URL('../storybook-static/', import.meta.url)
for (const slug of ['admin', 'crm', 'saas']) {
  const file = `${slug}-starter.json`
  copyFileSync(new URL(`r/${file}`, output), new URL(file, output))
}
