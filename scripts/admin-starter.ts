import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = (path: string) => readFileSync(new URL(path, root), 'utf8')
const output = new URL('storybook-static/', root)
mkdirSync(output, { recursive: true })
const license = read('LICENSE')
const files = ['tsx', 'css'].map((ext) => {
  const path = `AdminStarter.${ext}`
  return {
    path,
    type: 'registry:file',
    target: `@components/snow-admin/${path}`,
    content: `/*\n${license}\n*/\n${read(`docs/${path}`)}`,
  }
})
writeFileSync(
  new URL('admin-starter.json', output),
  JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: 'admin-starter',
    type: 'registry:block',
    title: 'Snow UI Admin Starter',
    dependencies: ['@holakirr/snow-ui@^5.3.8'],
    files,
  }),
)
