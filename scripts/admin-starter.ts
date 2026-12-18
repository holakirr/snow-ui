import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = (path: string) => readFileSync(new URL(path, root), 'utf8')
const output = new URL('storybook-static/', root)
mkdirSync(output, { recursive: true })
const license = read('LICENSE')
for (const [slug, component, title] of [
  ['admin', 'AdminStarter', 'Admin'],
  ['crm', 'CrmStarter', 'CRM'],
  ['saas', 'SaasStarter', 'SaaS'],
] as const) {
  const files = ['tsx', 'css'].map((ext) => {
    const path = `${component}.${ext}`
    return {
      path,
      type: 'registry:file',
      target: `@components/snow-${slug}/${path}`,
      content: `/*\n${license}\n*/\n${read(`docs/${path}`)}`,
    }
  })
  writeFileSync(
    new URL(`${slug}-starter.json`, output),
    JSON.stringify({
      $schema: 'https://ui.shadcn.com/schema/registry-item.json',
      name: `${slug}-starter`,
      type: 'registry:block',
      title: `Snow UI ${title} Starter`,
      dependencies: ['@holakirr/snow-ui@^5.3.8'],
      files,
    }),
  )
}
